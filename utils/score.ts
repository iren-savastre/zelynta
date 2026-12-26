import { additivesInfo } from "../i18n/additives";
import { cosmeticsInfo } from "../i18n/cosmetics";

export type ScoreReason =
  | { kind: "nutrient"; key: string; delta: number }
  | { kind: "ingredient"; name: string; level: string | null; delta: number };

export type AnalyzedAdditive = {
  code: string;
  name: string;
  use: string;
  level: string | null;
  desc: string;
};

export type Analysis = {
  score: number;
  reasons: ScoreReason[];
  additives: AnalyzedAdditive[];
  cosmetics: AnalyzedAdditive[];
};

function pickField(field: any, lang: string) {
  return field ? field[lang] ?? field.en ?? field.ro ?? "" : "";
}

// ---- Adnotare ingrediente: adaugă codul E lângă denumirea aditivului ----
// Ex: "acidifiant: acid fosforic" -> "acidifiant: acid fosforic (E338)".
// ---- Ingredient annotation: adds the E code next to the additive's name ----
// E.g.: "acidifiant: acid fosforic" -> "acidifiant: acid fosforic (E338)".
type AnnIndex = { re: RegExp; byName: Map<string, string> };
const annCache: Record<string, AnnIndex> = {};

function escapeRe(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Pliaza textul pentru potrivire: fara diacritice (ş/ș, ţ/ț, é...), litere mici.
// Etichetele scriu des „difosfati", „mono-şi digliceride" (ş cu sedila), iar
// dictionarul „Difosfați", „Mono- și digliceride" — trebuie sa se potriveasca.
// Folds text for matching: no diacritics (ş/ș, ţ/ț, é...), lowercase.
// Labels often write "difosfati", "mono-şi digliceride" (cedilla ş), while the
// dictionary has "Difosfați", "Mono- și digliceride" — they must match.
export function foldText(s: string): string {
  return String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}
// Cheia unui nume: pliat si fara spatii („mono- si" = „mono-si").
// A name's key: folded and without spaces ("mono- si" = "mono-si").
const nameKey = (s: string) => foldText(s).replace(/\s+/g, "");

// Alte denumiri de pe etichete pentru aditivi care AU fisa in dictionar.
// Other label names for additives that DO have an entry in the dictionary.
const ADDITIVE_LABEL_ALIASES: Record<string, string[]> = {
  e471: ["mono- și digliceride ale acizilor grași", "mono- and diglycerides of fatty acids", "mono- et diglycérides d'acides gras", "Mono- und Diglyceride von Speisefettsäuren", "моно- и диглицериди на мастни киселини", "mono- i digliceridi masnih kiselina", "mono- in digliceridi maščobnih kislin"],
  e466: ["gumă de celuloză", "cellulose gum", "gomme de cellulose", "целулозна гума", "celulozna guma", "celulozni gumi"],
};

const GENERIC_BEFORE_PAREN = new Set(["E1442"]);

function buildAnnIndex(lang: string): AnnIndex {
  if (annCache[lang]) return annCache[lang];
  // cheie pliata (fara diacritice si spatii) -> cod E
  // folded key (no diacritics or spaces) -> E code
  const byName = new Map<string, string>();
  const patterns = new Map<string, string>(); // cheie -> nume pliat, pentru regex // key -> folded name, for the regex
  const addName = (nm: string, ecode: string) => {
    const variants = [nm.trim()];
    // „Acid ascorbic (vit. C)" -> si „Acid ascorbic": pe eticheta nu apare paranteza.
    // "Ascorbic acid (vit. C)" -> also "Ascorbic acid": labels don't show the parenthesis.
    // Exceptie: la E1442 „Amidon modificat" e termenul generic (orice amidon
    // modificat), iar numele specific e in paranteza -> se foloseste paranteza.
    // Exception: for E1442 "Modified starch" is the generic term (any modified
    // starch) and the specific name is in the parenthesis -> use the parenthesis.
    const inner = GENERIC_BEFORE_PAREN.has(ecode) ? nm.match(/\(([^)]*)\)\s*$/)?.[1] : undefined;
    const bare = inner ?? nm.replace(/\s*\([^)]*\)\s*$/, "");
    if (bare.trim() && bare.trim() !== variants[0]) variants.push(bare.trim());
    for (const v of variants) {
      // doar nume specifice (evită cuvinte scurte comune); primul cod câștigă
      // only specific names (avoids common short words); the first code wins
      if (v.length < 6) continue;
      const key = nameKey(v);
      if (byName.has(key)) continue;
      byName.set(key, ecode);
      patterns.set(key, foldText(v));
    }
  };
  for (const code in additivesInfo) {
    const info: any = (additivesInfo as any)[code];
    const ecode = code.toUpperCase(); // ex. "E338" // e.g. "E338"
    const names = new Set<string>();
    // Numele din TOATE limbile dictionarului: etichetele europene sunt deseori
    // multilingve (nl/fr/de...), iar aditivul trebuie recunoscut indiferent de
    // limba in care l-a scris producatorul.
    // Names from ALL the dictionary's languages: European labels are often
    // multilingual (nl/fr/de...), and the additive must be recognized regardless
    // of the language the manufacturer wrote it in.
    for (const l in info?.name ?? {}) {
      const nm = info.name[l];
      if (nm) names.add(String(nm).trim());
    }
    // Sinonime/variante de pe etichete (plural, alte grafii), daca exista.
    // Synonyms/variants found on labels (plural, other spellings), if any.
    for (const nm of info?.alt ?? []) {
      if (nm) names.add(String(nm).trim());
    }
    for (const nm of ADDITIVE_LABEL_ALIASES[code] ?? []) names.add(nm);
    for (const nm of names) addName(nm, ecode);
  }
  // o singură trecere, cu alternativă; cele mai lungi denumiri primele (câștigă).
  // Regex-ul rulează pe text PLIAT (vezi foldText); spațiile din nume sunt
  // flexibile („mono- si" prinde și „mono-si").
  // a single pass, with alternation; longest names first (they win).
  // The regex runs on FOLDED text (see foldText); spaces in names are
  // flexible ("mono- si" also catches "mono-si").
  const names = [...patterns.values()]
    .sort((a, b) => b.length - a.length)
    .map((n) => escapeRe(n).replace(/\s+/g, "\\s*"));
  const re = new RegExp(
    "(^|[\\s,;:.()\\-/])(" + names.join("|") + ")(?![a-z0-9\\u0400-\\u04ff\\u0370-\\u03ff])",
    "gi"
  );
  const idx = { re, byName };
  annCache[lang] = idx;
  return idx;
}

// Cod E ca token de sine stătător: E1105, E 160b, E-160b.
// E code as a standalone token: E1105, E 160b, E-160b.
const E_CODE_RE = /\bE[\s-]?\d{3,4}[a-z]?\b/gi;

// Elimină aditivii din textul de ingrediente (au secțiune separată în UI).
// Scoate codurile E și segmentele formate doar din aditivi (ex. "conservant: lizozim").
// Ingredientele compuse (cu paranteze) sunt păstrate — nu le tăiem din greșeală.
// Removes additives from the ingredients text (they have a separate section in the UI).
// Strips E codes and segments made up only of additives (e.g. "preservative: lysozyme").
// Compound ingredients (with parentheses) are kept — we don't cut them by mistake.
export function stripAdditives(text: string, lang: string): string {
  if (!text || text.length > 4000) return text;
  const { re } = buildAnnIndex(lang);
  // Împarte pe separatoare de nivel superior (virgulă/;), respectând parantezele.
  // Splits on top-level separators (comma/;), respecting parentheses.
  const segs: string[] = [];
  let depth = 0;
  let cur = "";
  for (const ch of text) {
    if (ch === "(" || ch === "[") depth++;
    else if (ch === ")" || ch === "]") depth = Math.max(0, depth - 1);
    if ((ch === "," || ch === ";") && depth === 0) {
      segs.push(cur);
      cur = "";
    } else cur += ch;
  }
  if (cur.trim()) segs.push(cur);

  const kept: string[] = [];
  for (const seg of segs) {
    const raw = seg.trim();
    if (!raw) continue;
    // Valoarea de testat: după ultimul ":" (eticheta de clasă: conservant/colorant/…).
    // The value to test: after the last ":" (the class label: preservative/colorant/…).
    const colon = raw.lastIndexOf(":");
    const value = colon >= 0 ? raw.slice(colon + 1) : raw;
    // Scoate codurile E și numele de aditivi cunoscute; dacă nu mai rămâne text,
    // segmentul era format doar din aditivi și îl eliminăm.
    // Strips E codes and known additive names; if no text remains, the
    // segment was made up only of additives and we drop it.
    re.lastIndex = 0;
    // Potrivirea numelor se face pe text pliat (fara diacritice), ca in index.
    // Name matching runs on folded text (no diacritics), as in the index.
    const leftover = foldText(value)
      .replace(E_CODE_RE, " ")
      .replace(re, " ")
      .replace(/[^A-Za-zÀ-ÿ]/g, "")
      .trim();
    if (leftover === "") continue;
    // Păstrăm ingredientul, dar curățăm eventualele coduri E rămase.
    // We keep the ingredient, but clean up any leftover E codes.
    kept.push(
      raw
        .replace(E_CODE_RE, "")
        .replace(/\(\s*\)/g, "")
        .replace(/\s{2,}/g, " ")
        .replace(/\s+([,;.])/g, "$1")
        .trim()
    );
  }
  return kept.join(", ");
}

// Text de rezerva cand un cod E este valid dar nu-l avem inca in dictionar,
// ca sa nu apara un rand gol (ex. aditivi noi sau rar intalniti).
// Fallback text for when an E code is valid but we don't have it in the
// dictionary yet, so an empty row never shows up (e.g. new or rare additives).
const UNKNOWN_ADDITIVE_DESC: Record<string, string> = {
  ro: "Aditiv alimentar autorizat în UE. Nu avem încă o descriere detaliată pentru el în aplicație.",
  en: "Food additive authorized in the EU. We do not yet have a detailed description for it in the app.",
  fr: "Additif alimentaire autorisé dans l'UE. Nous n'avons pas encore de description détaillée dans l'application.",
  it: "Additivo alimentare autorizzato nell'UE. Non abbiamo ancora una descrizione dettagliata nell'app.",
  es: "Aditivo alimentario autorizado en la UE. Todavía no tenemos una descripción detallada en la aplicación.",
  de: "In der EU zugelassener Lebensmittelzusatzstoff. Wir haben in der App noch keine ausführliche Beschreibung dafür.",
  ru: "Пищевая добавка, разрешённая в ЕС. У нас пока нет её подробного описания в приложении.",
  pl: "Dodatek do żywności dopuszczony w UE. Nie mamy jeszcze szczegółowego opisu w aplikacji.",
  nl: "In de EU toegelaten levensmiddelenadditief. We hebben er nog geen uitgebreide beschrijving voor in de app.",
  bg: "Хранителна добавка, разрешена в ЕС. Все още нямаме подробно описание за нея в приложението.",
  el: "Πρόσθετο τροφίμων εγκεκριμένο στην ΕΕ. Δεν έχουμε ακόμη αναλυτική περιγραφή γι' αυτό στην εφαρμογή.",
  sq: "Aditiv ushqimor i autorizuar në BE. Ende nuk kemi një përshkrim të hollësishëm për të në aplikacion.",
};

export function getAdditives(product: any, lang: string): AnalyzedAdditive[] {
  const seen = new Set<string>();
  const out: AnalyzedAdditive[] = [];

  // Adaugă un aditiv după cod (ex. "e1105", "en:e160b", "E 471a"), fără duplicate.
  // Adds an additive by code (e.g. "e1105", "en:e160b", "E 471a"), without duplicates.
  const addByCode = (codeRaw: string) => {
    const cleaned = String(codeRaw)
      .replace(/^[a-z]{2}:/i, "")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");
    // Accepta doar coduri E valide (E100..E1599, cu eventuala litera: e471a, e160b).
    // Only accepts valid E codes (E100..E1599, with an optional letter: e471a, e160b).
    const m = cleaned.match(/^e(\d{3,4})([a-z])?$/);
    if (!m) return; // ignora gunoiul de tip "e'(é" // ignores garbage like "e'(é"
    const code = "e" + m[1] + (m[2] ?? "");
    // Daca sub-varianta (ex. e322i, e471a) nu exista, cade pe codul de baza (e322, e471).
    // If the sub-variant (e.g. e322i, e471a) doesn't exist, falls back to the base code (e322, e471).
    const base = code.replace(/[a-z]+$/, "");
    const info = (additivesInfo as any)[code] ?? (additivesInfo as any)[base];
    // Evita duplicatele aceleiasi substante (ex. E322 + E322i = lecitine).
    // Dar NU uni sub-variante distincte care exista separat in dictionar
    // (ex. E160a beta-caroten vs E160b annatto au aceeasi baza "e160", dar sunt substante diferite).
    // Avoids duplicates of the same substance (e.g. E322 + E322i = lecithins).
    // But does NOT merge distinct sub-variants that exist separately in the
    // dictionary (e.g. E160a beta-carotene vs E160b annatto share the base "e160",
    // but are different substances).
    const dedupeKey = (additivesInfo as any)[code] ? code : info ? base : code;
    if (seen.has(dedupeKey)) return;
    seen.add(dedupeKey);
    out.push({
      code: ((additivesInfo as any)[code] ? code : base || code).toUpperCase(),
      name: pickField(info?.name, lang),
      use: pickField(info?.use, lang),
      level: info?.level ?? null,
      desc:
        pickField(info?.desc, lang) ||
        (info ? "" : UNKNOWN_ADDITIVE_DESC[lang] || UNKNOWN_ADDITIVE_DESC.en),
    });
  };

  // 1) Din additives_tags (etichetele oferite de baza de date, la scanarea codului de bare).
  // 1) From additives_tags (the tags provided by the database, when scanning the barcode).
  for (const rawTag of (product?.additives_tags ?? []) as string[]) addByCode(rawTag);

  // 2) Din textul de ingrediente: coduri E scrise explicit + denumiri cunoscute din dicționar.
  //    Așa intră la ADITIVI și cei pe care baza de date nu i-a etichetat (ex. lizozim, annatto).
  // 2) From the ingredients text: explicitly written E codes + names known from the dictionary.
  //    This is how additives not tagged by the database also get included (e.g. lysozyme, annatto).
  const text =
    product?.[`ingredients_text_${lang}`] ||
    product?.ingredients_text_en ||
    product?.ingredients_text ||
    "";
  if (text) {
    // Coduri E explicite (E1105, E 160b, E-160b).
    // Explicit E codes (E1105, E 160b, E-160b).
    const codeRe = /\bE[\s-]?(\d{3,4})([a-z])?\b/gi;
    let cm: RegExpExecArray | null;
    while ((cm = codeRe.exec(text)) !== null) addByCode("e" + cm[1] + (cm[2] || ""));
    // Denumiri de aditivi cunoscute (ex. „lizozim", „annatto") -> codul E corespunzător.
    // Known additive names (e.g. "lysozyme", "annatto") -> the corresponding E code.
    const { re, byName } = buildAnnIndex(lang);
    re.lastIndex = 0;
    const folded = foldText(text);
    let nm: RegExpExecArray | null;
    while ((nm = re.exec(folded)) !== null) {
      const mapped = byName.get(nameKey(nm[2]));
      if (mapped) addByCode(mapped);
      if (re.lastIndex === nm.index) re.lastIndex++;
    }
  }

  return out;
}

// Arata textul a lista de ingrediente? In baza de date, la „ingrediente" apar
// uneori alte texte de pe ambalaj: „price 1.50", tabelul nutritional, data de
// expirare. Fara virgule/punct si virgula nu e o lista — atunci NU avem voie sa
// spunem „niciun aditiv detectat", ci ca nu stim si sa cerem poza.
// Does the text look like an ingredient list? In the database, the
// "ingredients" field sometimes holds other packaging text: "price 1.50", the
// nutrition table, the expiry date. Without commas/semicolons it's not a list —
// then we must NOT say "no additives detected", but that we don't know, and ask for a photo.
export function looksLikeIngredientList(text: string): boolean {
  const t = String(text ?? "").trim();
  if (t.length < 15) return false;
  return /[,;،、，]/.test(t);
}

export function getCosmetics(product: any, lang: string): AnalyzedAdditive[] {
  if (!product) return [];
  const text = (
    product?.[`ingredients_text_${lang}`] ||
    product?.ingredients_text_en ||
    product?.ingredients_text ||
    ""
  ).toLowerCase();
  // Produs declarat „fara parfum" — nu semnala parfum ca substanta de urmarit.
  // Product declared "fragrance-free" — don't flag fragrance as a substance to watch.
  const fragranceFree =
    /sans\s+parfum|parfum[-\s]*free|fragrance[-\s]*free|without\s+(?:parfum|fragrance)|f[aă]r[aă]\s+parfum|no\s+(?:parfum|fragrance)/i.test(
      text
    );
  return Object.keys(cosmeticsInfo)
    .filter((key) => {
      // potrivire pe cuvant intreg (nu substring — evita „parfum” din „sans parfum”, etc.)
      // whole-word match (not substring — avoids "parfum" from "sans parfum", etc.)
      const re = new RegExp("\\b" + key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i");
      if (!re.test(text)) return false;
      if (key === "parfum" && fragranceFree) return false;
      return true;
    })
    .map((key) => {
      const info = (cosmeticsInfo as any)[key];
      return {
        code: pickField(info.name, lang),
        name: "",
        use: pickField(info.use, lang),
        level: info.level ?? null,
        desc: pickField(info.desc, lang),
      };
    });
}

export function analyzeProduct(product: any, lang: string): Analysis {
  const n = product?.nutriments ?? {};
  const calories = n["energy-kcal_100g"] ?? null;
  const sugars = n["sugars_100g"] ?? null;
  const satFat = n["saturated-fat_100g"] ?? null;
  const salt = n["salt_100g"] ?? null;

  const additives = getAdditives(product, lang);
  const cosmetics = getCosmetics(product, lang);

  let score = 100;
  const reasons: ScoreReason[] = [];
  const cutNutrient = (key: string, amount: number) => {
    if (amount > 0.5) {
      score -= amount;
      reasons.push({ kind: "nutrient", key, delta: -Math.round(amount) });
    }
  };

  const isBeverage = /water|eau|apa|drink|beverage|boisson|soda|juice|jus|cola|limonad/i.test(
    (product?.categories ?? "") + (product?.product_name ?? "") + (product?.brands ?? "")
  );

  if (isBeverage) {
    if (sugars != null) cutNutrient("sugars", Math.min(80, (sugars / 5) * 80));
    if (calories != null) cutNutrient("energy", Math.min(15, (calories / 40) * 15));
  } else {
    if (sugars != null) cutNutrient("sugars", Math.min(45, (sugars / 22) * 45));
    if (calories != null) cutNutrient("energy", Math.min(20, (calories / 450) * 20));
    if (satFat != null) cutNutrient("saturatedFat", Math.min(25, (satFat / 8) * 25));
    if (salt != null) cutNutrient("salt", Math.min(15, (salt / 1.5) * 15));
  }

  // Produsele NEALIMENTARE (pasta de dinti, sampon, cosmetice) nu au tabel
  // nutritional prin natura lor — la ele scorul se bazeaza DOAR pe ingrediente
  // si aditivi, identic indiferent de metoda de scanare (cod de bare sau poza).
  // NON-FOOD products (toothpaste, shampoo, cosmetics) have no nutrition table
  // by nature — for them the score is based ONLY on ingredients and additives,
  // identically regardless of the scan method (barcode or photo).
  const isCosmetic =
    cosmetics.length > 0 ||
    // provine din baza de cosmetice OpenBeautyFacts (marcata de apiClient la scanarea codului)
    // comes from the OpenBeautyFacts cosmetics database (flagged by apiClient when scanning the code)
    product?._db === "beauty" ||
    /beaut|cosmet|personal.?care|skin.?care|face.?care|hair.?care/i.test(
      ((product?.categories_tags ?? []) as string[]).join(",")
    ) ||
    // tipuri de produs cosmetic/ingrijire, in mai multe limbi
    // cosmetic/care product types, in several languages
    /toothpaste|dentifrice|pasta de dinti|zahnpasta|cosmetic|hygiene|igien|shampoo|shampoing|sampon|soap|savon|sapun|deodorant|antiperspirant|cream|creme|crema|crème|lotion|lotiune|gel de dus|shower|cleanser|cleansing|face wash|demachiant|serum|\bser\b|toner|tonic|micellar|micelar|moistur|hydrating|hidratant|exfoliat|scrub|peeling|\bmask\b|masca|mască|masque|balm|balsam|conditioner|balsam de par|after.?shave|sunscreen|\bspf\b|make.?up|makeup|machiaj|mascara|foundation|fond de ten|concealer|nail|oja|skincare|skin care|face care|hair(?!\w)/i.test(
      (product?.categories ?? "") +
        ((product?.categories_tags ?? []) as string[]).join(",") +
        (product?.product_name ?? "") +
        (product?.brands ?? "")
    );

  // Fara NICIO valoare nutritionala la un ALIMENT (ex. produs citit din poza —
  // OCR-ul da doar ingredientele), nutritia e o necunoscuta: nu putem pretinde
  // ca produsul e sanatos. Scadem 50 (60% din scor ar fi venit din nutritie)
  // si aratam motivul; aditivii penalizeaza in continuare separat.
  // With NO nutrition value at all for a FOOD item (e.g. a product read from
  // a photo — OCR only gives the ingredients), nutrition is unknown: we can't
  // claim the product is healthy. We subtract 50 (60% of the score would have
  // come from nutrition) and show the reason; additives still penalize separately.
  const noNutritionData =
    calories == null && sugars == null && satFat == null && salt == null;
  if (noNutritionData && !isCosmetic) {
    score -= 50;
    reasons.push({ kind: "nutrient", key: "noData", delta: -50 });
  }

  // La COSMETICE, scorul se bazeaza pe lista de ingrediente. Daca produsul e citit
  // dupa codul de bare fara ingrediente (ex. Nivea negasita cu compozitie), NU putem
  // sti ce contine — deci nu are voie sa apara „100% sanatos". Aplicam un scor neutru
  // si aratam motivul: utilizatorul e invitat sa scaneze eticheta pentru un scor real.
  // For COSMETICS, the score is based on the ingredients list. If the product
  // is read by barcode with no ingredients (e.g. Nivea found without a
  // composition), we CAN'T know what it contains — so it must never show
  // "100% healthy". We apply a neutral score and show the reason: the user
  // is invited to scan the label for a real score.
  const cosmeticText = String(
    product?.[`ingredients_text_${lang}`] ||
      product?.ingredients_text_en ||
      product?.ingredients_text ||
      ""
  ).trim();
  const noCosmeticData = isCosmetic && cosmeticText === "";
  if (noCosmeticData) {
    score -= 45;
    reasons.push({ kind: "nutrient", key: "noCosmeticData", delta: -45 });
  }

  let hasRisk = false;
  let hasCaution = false;
  const judge = (name: string, level: string | null) => {
    let amount = 0;
    if (level === "risk") {
      amount = 35;
      hasRisk = true;
    } else if (level === "caution") {
      amount = 18;
      hasCaution = true;
    } else if (level === "moderate") {
      amount = 6;
    }
    if (amount > 0) {
      score -= amount;
      reasons.push({ kind: "ingredient", name, level, delta: -amount });
    }
  };

  // La COSMETICE nu aplicam penalizarile aditivilor ALIMENTARI: clasificarile lor
  // (ex. „benzoatul formeaza benzen cu vitamina C cand e inghitit") sunt pentru mancare,
  // nu pentru un produs care se aplica/clateste pe piele. Scorul cosmetic se bazeaza pe
  // hazardele cosmetice (parabeni, sulfati, alergeni de parfum) din getCosmetics.
  // For COSMETICS we don't apply FOOD additive penalties: their classifications
  // (e.g. "benzoate forms benzene with vitamin C when ingested") are for food,
  // not for a product applied/rinsed on skin. The cosmetic score is based on
  // cosmetic hazards (parabens, sulfates, fragrance allergens) from getCosmetics.
  const scoredAdditives = isCosmetic ? [] : additives;
  scoredAdditives.forEach((a) => judge(a.name ? `${a.code} · ${a.name}` : a.code, a.level));
  cosmetics.forEach((c) => judge(c.code, c.level));

  let finalScore = Math.max(0, Math.round(score));
  if (hasRisk && finalScore > 50) finalScore = 50;
  if (hasCaution && finalScore > 65) finalScore = 65;

  reasons.sort((a, b) => a.delta - b.delta);
  return { score: finalScore, reasons, additives: scoredAdditives, cosmetics };
}

export function scoreColor(score: number) {
  if (score >= 66) return "#038141";
  if (score >= 33) return "#EE8100";
  return "#E63E11";
}

// Alege numele „de afișat" al produsului.
// Datele OpenFoodFacts sunt inconsecvente: uneori numele recognoscibil e în
// product_name (Nutella), alteori în brands (Coca-Cola, când product_name e
// doar un descriptor gen „Original Taste"). Regula:
//  - dacă product_name e chiar o marcă din listă → îl folosim ca titlu (Nutella)
//  - altfel folosim prima marcă (Coca-Cola), iar product_name devine subtitlu
//  - excepție: `brands` conține uneori persoana juridică, nu marca de raft
//    („COCA-COLA SERVICES SA/NV”). Ca titlu arată rupt, așa că atunci preferăm
//    product_name și lăsăm firma în subtitlu.
// Picks the product's "display" name.
// OpenFoodFacts data is inconsistent: sometimes the recognizable name is in
// product_name (Nutella), other times in brands (Coca-Cola, when product_name
// is just a descriptor like "Original Taste"). The rule:
//  - if product_name is itself a brand from the list → use it as the title (Nutella)
//  - otherwise use the first brand (Coca-Cola), and product_name becomes the subtitle
//  - exception: `brands` sometimes contains the legal entity, not the shelf
//    brand ("COCA-COLA SERVICES SA/NV"). As a title it looks broken, so in
//    that case we prefer product_name and leave the company in the subtitle.
const LEGAL_ENTITY_RE =
  /(^|[\s.,(])(s\.?a\.?\/?n\.?v\.?|s\.?r\.?l\.?|s\.?p\.?a\.?|gmbh|ltd\.?|limited|llc|inc\.?|corp\.?|plc|b\.?v\.?|n\.?v\.?|a\.?g\.?|a\/s|oy|oyj|kft|sp\.? ?z ?o\.?o\.?|d\.?o\.?o\.?|holding|group|company|services|international)([\s.,)]|$)/i;

function looksLikeLegalEntity(name: string): boolean {
  return LEGAL_ENTITY_RE.test(name);
}

export function productDisplay(product: any): { title: string; subtitle: string } {
  const brandList = String(product?.brands || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const pname = String(product?.product_name || "").trim();
  const brand0 = brandList[0] || "";
  const pnameIsBrand =
    !!pname && brandList.some((b) => b.toLowerCase() === pname.toLowerCase());

  if (pname && pnameIsBrand) {
    return {
      title: pname,
      subtitle:
        brand0 && brand0.toLowerCase() !== pname.toLowerCase() ? brand0 : "",
    };
  }
  // prima marcă care nu e nume de firmă; dacă toate sunt, rămâne prima
  // the first brand that isn't a company name; if they all are, the first one stays
  const brandTitle = brandList.find((b) => !looksLikeLegalEntity(b)) || "";
  if (pname && !brandTitle && brand0) {
    return { title: pname, subtitle: brand0 };
  }
  const chosen = brandTitle || brand0;
  if (chosen) {
    return {
      title: chosen,
      subtitle:
        pname && pname.toLowerCase() !== chosen.toLowerCase() ? pname : "",
    };
  }
  return { title: pname, subtitle: "" };
}
