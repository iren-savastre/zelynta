// Rolurile aditivilor (conservant, emulsifiant...) in toate cele 12 limbi,
// folosite de additives.more1.ts / additives.more2.ts. u("acidity", "preservative")
// da „reglator de aciditate / conservant" in fiecare limba.
// The additives' roles (preservative, emulsifier...) in all 12 languages,
// used by additives.more1.ts / additives.more2.ts. u("acidity", "preservative")
// gives "acidity regulator / preservative" in every language.

export type L12 = Record<string, string>;

export const LANGS12 = ["ro", "en", "fr", "it", "es", "de", "ru", "pl", "nl", "bg", "el", "sq"] as const;

// ordinea valorilor: ro en fr it es de ru pl nl bg el sq
// value order: ro en fr it es de ru pl nl bg el sq
const USES: Record<string, string[]> = {
  colorant: ["colorant", "colorant", "colorant", "colorante", "colorante", "Farbstoff", "краситель", "barwnik", "kleurstof", "оцветител", "χρωστική", "ngjyrues"],
  preservative: ["conservant", "preservative", "conservateur", "conservante", "conservante", "Konservierungsstoff", "консервант", "konserwant", "conserveermiddel", "консервант", "συντηρητικό", "konservant"],
  antioxidant: ["antioxidant", "antioxidant", "antioxydant", "antiossidante", "antioxidante", "Antioxidationsmittel", "антиоксидант", "przeciwutleniacz", "antioxidant", "антиоксидант", "αντιοξειδωτικό", "antioksidant"],
  acidity: ["reglator de aciditate", "acidity regulator", "correcteur d'acidité", "regolatore di acidità", "regulador de acidez", "Säureregulator", "регулятор кислотности", "regulator kwasowości", "zuurteregelaar", "регулатор на киселинността", "ρυθμιστής οξύτητας", "rregullues aciditeti"],
  acid: ["acidifiant", "acid", "acidifiant", "acidificante", "acidulante", "Säuerungsmittel", "подкислитель", "kwas", "zuurmiddel", "подкислител", "οξινιστής", "acidifikues"],
  thickener: ["agent de îngroșare", "thickener", "épaississant", "addensante", "espesante", "Verdickungsmittel", "загуститель", "zagęstnik", "verdikkingsmiddel", "сгъстител", "πηκτικό", "trashues"],
  gelling: ["gelifiant", "gelling agent", "gélifiant", "gelificante", "gelificante", "Geliermittel", "гелеобразователь", "substancja żelująca", "geleermiddel", "желиращ агент", "ζελατινοποιητικό", "agjent xhelatinues"],
  emulsifier: ["emulsifiant", "emulsifier", "émulsifiant", "emulsionante", "emulgente", "Emulgator", "эмульгатор", "emulgator", "emulgator", "емулгатор", "γαλακτωματοποιητής", "emulsifikues"],
  stabilizer: ["stabilizator", "stabilizer", "stabilisant", "stabilizzante", "estabilizante", "Stabilisator", "стабилизатор", "stabilizator", "stabilisator", "стабилизатор", "σταθεροποιητής", "stabilizues"],
  anticaking: ["antiaglomerant", "anti-caking agent", "antiagglomérant", "antiagglomerante", "antiaglomerante", "Trennmittel", "антислеживатель", "substancja przeciwzbrylająca", "antiklontermiddel", "антислепващ агент", "αντισυσσωματικό", "antingjizës"],
  firming: ["agent de întărire", "firming agent", "affermissant", "agente di resistenza", "endurecedor", "Festigungsmittel", "уплотнитель", "substancja wiążąca", "verstevigingsmiddel", "втвърдител", "σκληρυντικό", "agjent forcues"],
  raising: ["agent de afânare", "raising agent", "poudre à lever", "agente lievitante", "gasificante", "Backtriebmittel", "разрыхлитель", "substancja spulchniająca", "rijsmiddel", "набухвател", "διογκωτικό", "agjent fryrës"],
  flour: ["agent de tratare a făinii", "flour treatment agent", "agent de traitement de la farine", "agente di trattamento delle farine", "agente de tratamiento de la harina", "Mehlbehandlungsmittel", "улучшитель муки", "środek do przetwarzania mąki", "meelverbeteraar", "агент за обработка на брашно", "βελτιωτικό αλεύρου", "agjent trajtimi i miellit"],
  glazing: ["agent de glazurare", "glazing agent", "agent d'enrobage", "agente di rivestimento", "agente de recubrimiento", "Überzugsmittel", "глазирователь", "substancja glazurująca", "glansmiddel", "глазиращ агент", "υλικό επικάλυψης", "agjent lustrues"],
  packgas: ["gaz de ambalare", "packaging gas", "gaz d'emballage", "gas d'imballaggio", "gas de envasado", "Packgas", "упаковочный газ", "gaz do pakowania", "verpakkingsgas", "газ за опаковане", "αέριο συσκευασίας", "gaz paketimi"],
  propellant: ["gaz propulsor", "propellant", "gaz propulseur", "gas propellente", "gas propulsor", "Treibgas", "пропеллент", "gaz nośny", "drijfgas", "пропелант", "προωθητικό αέριο", "gaz shtytës"],
  sweetener: ["îndulcitor", "sweetener", "édulcorant", "edulcorante", "edulcorante", "Süßungsmittel", "подсластитель", "substancja słodząca", "zoetstof", "подсладител", "γλυκαντικό", "ëmbëlsues"],
  antifoam: ["antispumant", "antifoaming agent", "antimoussant", "antischiumogeno", "antiespumante", "Schaumverhüter", "пеногаситель", "środek przeciwpieniący", "antischuimmiddel", "противопенител", "αντιαφριστικό", "antishkumues"],
  humectant: ["umectant", "humectant", "humectant", "umidificante", "humectante", "Feuchthaltemittel", "влагоудерживающий агент", "substancja utrzymująca wilgoć", "bevochtigingsmiddel", "овлажнител", "υγροσκοπικό", "lagështues"],
  carrier: ["purtător pentru arome", "carrier for flavourings", "support d'arômes", "supporto per aromi", "soporte de aromas", "Trägerstoff für Aromen", "носитель ароматизаторов", "nośnik aromatów", "drager voor aroma's", "носител на аромати", "φορέας αρωμάτων", "bartës aromash"],
  salt: ["înlocuitor de sare", "salt substitute", "substitut de sel", "sostituto del sale", "sustituto de la sal", "Salzersatz", "заменитель соли", "substytut soli", "zoutvervanger", "заместител на сол", "υποκατάστατο αλατιού", "zëvendësues kripe"],
  bulking: ["agent de încărcare", "bulking agent", "agent de charge", "agente di carica", "agente de carga", "Füllstoff", "наполнитель", "substancja wypełniająca", "vulstof", "пълнител", "διογκωτικός παράγοντας", "agjent mbushës"],
};

/** Rolul (sau rolurile, unite cu „ / ") in toate cele 12 limbi. */
/** The role (or roles, joined with " / ") in all 12 languages. */
export function u(...keys: string[]): L12 {
  const out: L12 = {};
  LANGS12.forEach((lang, i) => {
    out[lang] = keys.map((k) => USES[k][i]).join(" / ");
  });
  return out;
}
