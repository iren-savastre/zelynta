import AsyncStorage from "@react-native-async-storage/async-storage";
import { extractIngredientsSegment, ingredientsLangFromLabel } from "../ocr";
import { translateAuto } from "../translate";

// Ciocolata Tutku (Turcia), dec. 2026: lista citita de pe poza ramanea
// netradusa, pentru ca aplicatia nu stia in ce limba e textul.
// Tutku chocolate (Turkey), Dec 2026: the list read from the photo stayed
// untranslated, because the app didn't know what language the text was in.

function res(body: any) {
  return { ok: true, status: 200, json: () => Promise.resolve(body) } as unknown as Response;
}

beforeEach(async () => {
  jest.restoreAllMocks();
  await AsyncStorage.clear();
});

describe("etichete in limbi in care aplicatia nu e tradusa", () => {
  it("turca: gaseste lista dupa „İçindekiler:”, si cu majuscule turcesti", () => {
    const eticheta = "TUTKU 100 g İÇİNDEKİLER: şeker, buğday unu, bitkisel yağ, kakao tozu. Eser miktarda fındık içerebilir.";
    const r = extractIngredientsSegment(eticheta, "ro");
    expect(r.srcLang).toBe("tr");
    expect(r.segment).toContain("şeker");
    expect(r.segment).not.toContain("Eser miktarda");
    expect(ingredientsLangFromLabel(eticheta, "ro")).toBe("tr");
  });

  it("maghiara, ceha, slovaca, croata", () => {
    expect(ingredientsLangFromLabel("Összetevők: cukor, kakaóvaj.", "ro")).toBe("hu");
    expect(ingredientsLangFromLabel("Složení: cukr, kakaové máslo.", "ro")).toBe("cs");
    expect(ingredientsLangFromLabel("Zloženie: cukor, kakaové maslo.", "ro")).toBe("sk");
    expect(ingredientsLangFromLabel("Sastav: šećer, kakao maslac.", "ro")).toBe("hr");
  });

  it("limbile vechi raman recunoscute la fel", () => {
    expect(ingredientsLangFromLabel("Ingrediente: zahăr, unt de cacao.", "ro")).toBe("ro");
    expect(ingredientsLangFromLabel("Zutaten: Zucker, Kakaobutter.", "ro")).toBe("de");
  });
});

describe("traducerea cand limba nu e cunoscuta", () => {
  it("afla limba (turca) si traduce din ea", async () => {
    const calls: string[] = [];
    global.fetch = jest.fn((url: string) => {
      calls.push(decodeURIComponent(url));
      if (url.includes("Autodetect")) {
        return Promise.resolve(res({ responseStatus: 200, responseData: { translatedText: "x", detectedLanguage: "tr" } }));
      }
      return Promise.resolve(res({ responseStatus: 200, responseData: { translatedText: "zahăr, făină de grâu" } }));
    }) as any;

    const r = await translateAuto("şeker, buğday unu", "ro");

    expect(r).toEqual({ text: "zahăr, făină de grâu", from: "tr" });
    expect(calls[0]).toContain("langpair=Autodetect|ro");
    expect(calls[1]).toContain("langpair=tr|ro");
  });

  it("textul deja in limba aleasa nu se mai traduce", async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve(res({ responseStatus: 200, responseData: { translatedText: "x", detectedLanguage: "ro" } }))
    ) as any;

    expect(await translateAuto("zahăr, unt de cacao", "ro")).toEqual({ text: "zahăr, unt de cacao", from: "ro" });
    expect(global.fetch).toHaveBeenCalledTimes(1);
  });

  it("fara internet: intoarce originalul, fara exceptie", async () => {
    global.fetch = jest.fn(() => Promise.reject(new TypeError("offline"))) as any;
    expect(await translateAuto("şeker", "ro")).toEqual({ text: "şeker", from: null });
  });
});
