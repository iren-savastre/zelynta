import AsyncStorage from "@react-native-async-storage/async-storage";
import { ingredientsLangFromLabel } from "../ocr";

// Modul „ingrediente": produsul exista in Open Food Facts, dar fara lista de
// ingrediente (ex. conserva Granoro 8007290000286). Trimitem doar poza listei
// si textul citit, niciodata nume, marca sau categorii.
// "Ingredients" mode: the product exists in Open Food Facts but has no
// ingredients list (e.g. the Granoro can 8007290000286). We only send the list's
// photo and the read text, never a name, brand or categories.
function loadModule() {
  let mod: typeof import("../offContribute");
  jest.isolateModules(() => {
    process.env.EXPO_PUBLIC_CONTRIB_URL = "https://exemplu.test/contrib";
    mod = require("../offContribute");
  });
  return mod!;
}

function res(status: number, body: any) {
  return { ok: status >= 200 && status < 300, status, json: () => Promise.resolve(body) } as unknown as Response;
}

const base = { barcode: "8007290000286", productName: "", lang: "it", mode: "ingredients" as const };
const ingrPhoto = { kind: "ingredients" as const, base64: "/9j/INGR" };
const frontPhoto = { kind: "front" as const, base64: "/9j/FRONT" };

beforeEach(async () => {
  jest.restoreAllMocks();
  await AsyncStorage.clear();
});

afterAll(() => {
  delete process.env.EXPO_PUBLIC_CONTRIB_URL;
});

describe("trimiterea ingredientelor pentru un produs existent", () => {
  it("trimite doar poza listei si textul, fara nume, marca, categorii sau poza din fata", async () => {
    const mod = loadModule();
    global.fetch = jest.fn(() => Promise.resolve(res(200, { ok: true, photos: 1 }))) as any;

    const r = await mod.contributeProduct({
      ...base,
      productName: "Nume care nu trebuie trimis",
      brands: "Granoro",
      categories: "Conserve",
      ingredientsText: "pomodori, succo di pomodoro",
      photos: [frontPhoto, ingrPhoto],
    });

    expect(r).toEqual({ ok: true });
    const body = JSON.parse((global.fetch as jest.Mock).mock.calls[0][1].body);
    expect(body.mode).toBe("ingredients");
    expect(body.lang).toBe("it");
    expect(body.ingredients_text_it).toBe("pomodori, succo di pomodoro");
    expect(body.images).toEqual([{ field: "ingredients", data: "/9j/INGR" }]);
    expect(body.product_name_it).toBeUndefined();
    expect(body.brands).toBeUndefined();
    expect(body.categories).toBeUndefined();
  });

  it("merge si doar cu poza, fara text si fara nume", async () => {
    const mod = loadModule();
    global.fetch = jest.fn(() => Promise.resolve(res(200, { ok: true, photos: 1 }))) as any;

    expect(await mod.contributeProduct({ ...base, photos: [ingrPhoto] })).toEqual({ ok: true });
    const body = JSON.parse((global.fetch as jest.Mock).mock.calls[0][1].body);
    expect(body.ingredients_text_it).toBeUndefined();
  });

  it("fara poza si fara text -> INVALID_INPUT, fara cerere de retea", async () => {
    const mod = loadModule();
    global.fetch = jest.fn() as any;

    // poza din fata nu conteaza in acest mod / the front photo doesn't count in this mode
    expect(await mod.contributeProduct({ ...base, photos: [frontPhoto] })).toEqual({
      ok: false,
      kind: "INVALID_INPUT",
    });
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it("serverul refuza (produsul are deja ingrediente) -> REJECTED", async () => {
    const mod = loadModule();
    global.fetch = jest.fn(() => Promise.resolve(res(422, { ok: false, error: "has ingredients" }))) as any;

    expect(await mod.contributeProduct({ ...base, photos: [ingrPhoto] })).toEqual({
      ok: false,
      kind: "REJECTED",
    });
  });

  it("modul obisnuit nu trimite campul mode", async () => {
    const mod = loadModule();
    global.fetch = jest.fn(() => Promise.resolve(res(200, { status: 1 }))) as any;

    await mod.contributeProduct({ barcode: "3017620422003", productName: "Ciocolata", lang: "ro" });
    const body = JSON.parse((global.fetch as jest.Mock).mock.calls[0][1].body);
    expect(body.mode).toBeUndefined();
    expect(body.product_name_ro).toBe("Ciocolata");
  });
});

describe("limba listei de ingrediente, citita de pe eticheta", () => {
  it("recunoaste limba dupa cuvantul care anunta lista", () => {
    expect(ingredientsLangFromLabel("Ingredienti: pomodori, sale.", "ro")).toBe("it");
    expect(ingredientsLangFromLabel("Zutaten: Tomaten, Salz.", "ro")).toBe("de");
  });

  it("nu ghiceste limba cand eticheta nu are cuvantul", () => {
    expect(ingredientsLangFromLabel("pomodori pelati 400 g", "ro")).toBeNull();
  });
});
