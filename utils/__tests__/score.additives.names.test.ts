import { getAdditives, looksLikeIngredientList, stripAdditives } from "../score";

// 7Days Double Coconut Max (7622201392017): baza de date avea lista in romana,
// cu aditivii scrisi DOAR cu numele, cu „ş" cu sedila si fara diacritice.
// Aplicatia gasea 3 din 10 si utilizatorul vedea aproape nimic.
// 7Days Double Coconut Max (7622201392017): the database had the Romanian list,
// with the additives written ONLY by name, with cedilla "ş" and without
// diacritics. The app found 3 out of 10 and the user saw almost nothing.
const SEVEN_DAYS_RO =
  "Ingrediente: făină de GRAU, ulei de palmier, zahăr, nucă de cocos 4%, drojdie, sirop de glucoză-fructoza, " +
  "LAPTE praf degresat, emulsifianți (mono-şi digliceride ale acizilor grași, esteri poliglicerici ai acizilor grași), " +
  "gluten din GRAU, sare iodată, arome,conservanti (propionat de calciu sorbat de potasiu), " +
  "corectori de aciditate (acid fosforic, difosfati), stabilizator (gumă de celuloză), " +
  "agent gelatinizant (alginat de sodiu), agenţi de tratare a faini (L-cisteină, acid ascorbic), lactoză (din LAPTE).";

describe("aditivi recunoscuti dupa nume", () => {
  it("gaseste toti cei 10 aditivi din lista 7Days", () => {
    const codes = getAdditives({ ingredients_text: SEVEN_DAYS_RO }, "ro").map((a) => a.code).sort();
    expect(codes).toEqual(
      ["E202", "E282", "E300", "E338", "E401", "E450", "E466", "E471", "E475", "E920"].sort()
    );
  });

  it("aditivii noi din dictionar au fisa completa (nume, rol, nivel, descriere)", () => {
    const e282 = getAdditives({ ingredients_text: "făină, propionat de calciu, sare" }, "ro")[0];
    expect(e282.code).toBe("E282");
    expect(e282.name).toBe("Propionat de calciu");
    expect(e282.use).toBe("conservant");
    expect(e282.level).toBe("safe");
    expect(e282.desc).toMatch(/UE/);
  });

  it("recunoaste aditivi noi dupa nume, in mai multe limbi", () => {
    const codes = (t: string, l: string) => getAdditives({ ingredients_text: t }, l).map((a) => a.code).sort();
    expect(codes("zahăr, amidon modificat, fosfat de diamidon acetilat, dioxid de siliciu", "ro")).toEqual(["E1414", "E551"]);
    expect(codes("sugar, sodium stearoyl-2-lactylate, propylene glycol", "en")).toEqual(["E1520", "E481"]);
    expect(codes("Zucker, Gellan, Kaliumchlorid", "de")).toEqual(["E418", "E508"]);
    // „amidon modificat" singur e generic; E1442 se recunoaste dupa numele specific
    expect(codes("apă, fosfat de diamidon hidroxipropilat, sare", "ro")).toEqual(["E1442"]);
  });

  it("nu confunda textul nutritional cu aditivi", () => {
    expect(getAdditives({ ingredients_text: "acizi grași saturați 3 g, zaharuri 20 g" }, "ro")).toEqual([]);
  });

  it("numele cu paranteza din dictionar se potrivesc si fara paranteza", () => {
    const codes = getAdditives({ ingredients_text: "apă, zahăr, acid ascorbic" }, "ro").map((a) => a.code);
    expect(codes).toEqual(["E300"]);
  });

  it("scoate din lista afisata aditivii recunoscuti dupa nume", () => {
    expect(stripAdditives("făină de grâu, zahăr, acid ascorbic, propionat de calciu, sare", "ro")).toBe(
      "făină de grâu, zahăr, sare"
    );
  });
});

describe("textul de la ingrediente arata a lista?", () => {
  it("o lista cu virgule da", () => {
    expect(looksLikeIngredientList(SEVEN_DAYS_RO)).toBe(true);
  });
  it("pretul sau tabelul nutritional pus la ingrediente nu", () => {
    expect(looksLikeIngredientList("price 1.50")).toBe(false);
    expect(
      looksLikeIngredientList("5 201360 531936 warość utrition wartos thusza vanilla flavour bialkon sor/ salt")
    ).toBe(false);
    expect(looksLikeIngredientList("")).toBe(false);
  });
});
