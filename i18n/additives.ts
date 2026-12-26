import { additivesExtra } from "./additives.extra";
import { additiveStories } from "./additives.stories";
import { additivesBgEl } from "./additives.bgel";
import { additivesSq } from "./additives.sq";
import { additiveStoriesSq } from "./additives.stories.sq";
import { additivesMore1 } from "./additives.more1";
import { additivesMore2 } from "./additives.more2";

export const additivesInfo = {
  e160b: {
    level: "caution",
    name: { ro: "Annatto (bixină/norbixină)", en: "Annatto (bixin/norbixin)", fr: "Rocou (annatto)", it: "Annatto (bissina/norbissina)", es: "Annatto (bija)" },
    use: { ro: "colorant", en: "colorant", fr: "colorant", it: "colorante", es: "colorante" },
    desc: {
      ro: "Colorant natural portocaliu-roșcat din semințele arborelui achiote. Folosit pentru a colora brânzeturi (cheddar, cașcaval) și unt. Autorizat în UE. În general sigur, dar poate provoca reacții alergice sau intoleranță la persoanele sensibile. Prudență.",
      en: "Natural orange-red colorant from the seeds of the achiote tree. Used to color cheeses (cheddar, kashkaval) and butter. Authorized in the EU. Generally safe, but may cause allergic reactions or intolerance in sensitive people. Caution.",
      fr: "Colorant naturel orange-rouge issu des graines du rocouyer. Utilisé pour colorer les fromages (cheddar, kashkaval) et le beurre. Autorisé dans l'UE. Généralement sûr, mais peut provoquer des réactions allergiques ou une intolérance chez les personnes sensibles. Prudence.",
      it: "Colorante naturale arancio-rosso dai semi dell'albero di achiote. Usato per colorare formaggi (cheddar, kashkaval) e burro. Autorizzato nell'UE. Generalmente sicuro, ma può causare reazioni allergiche o intolleranza nelle persone sensibili. Prudenza.",
      es: "Colorante natural naranja-rojizo de las semillas del árbol de achiote. Usado para colorear quesos (cheddar, kashkaval) y mantequilla. Autorizado en la UE. Generalmente seguro, pero puede causar reacciones alérgicas o intolerancia en personas sensibles. Precaución.",
    },
  },
  e504: {
    level: "safe",
    name: { ro: "Carbonat de magneziu", en: "Magnesium carbonate", fr: "Carbonate de magnésium", it: "Carbonato di magnesio", es: "Carbonato de magnesio" },
    use: { ro: "antiaglomerant / reglator de aciditate", en: "anti-caking agent / acidity regulator", fr: "antiagglomérant / correcteur d'acidité", it: "antiagglomerante / regolatore di acidità", es: "antiaglomerante / regulador de acidez" },
    desc: {
      ro: "Sare minerală folosită ca antiaglomerant și reglator de aciditate. Autorizată în UE; EFSA nu impune o doză maximă strictă. Fără riscuri cunoscute la nivelurile uzuale.",
      en: "Mineral salt used as an anti-caking agent and acidity regulator. Authorized in the EU; EFSA sets no strict maximum dose. No known risks at normal levels.",
      fr: "Sel minéral utilisé comme antiagglomérant et correcteur d'acidité. Autorisé dans l'UE ; l'EFSA n'impose pas de dose maximale stricte. Aucun risque connu aux niveaux habituels.",
      it: "Sale minerale usato come antiagglomerante e regolatore di acidità. Autorizzato nell'UE; l'EFSA non impone una dose massima rigorosa. Nessun rischio noto ai livelli normali.",
      es: "Sal mineral usada como antiaglomerante y regulador de acidez. Autorizada en la UE; la EFSA no impone una dosis máxima estricta. Sin riesgos conocidos a niveles normales.",
    },
  },
  e1105: {
    level: "caution",
    name: { ro: "Lizozim", en: "Lysozyme", fr: "Lysozyme", it: "Lisozima", es: "Lisozima" },
    use: { ro: "conservant", en: "preservative", fr: "conservateur", it: "conservante", es: "conservante" },
    desc: {
      ro: "Enzimă extrasă din albușul de ou, folosită la brânzeturile tari și semitari (cașcaval, grana) pentru a împiedica umflarea târzie provocată de bacterii. Autorizată în UE și considerată sigură de EFSA. Atenție: provine din ou, deci este alergen pentru persoanele alergice la ou.",
      en: "Enzyme extracted from egg white, used in hard and semi-hard cheeses (kashkaval, grana) to prevent late blowing caused by bacteria. Authorized in the EU and considered safe by EFSA. Note: derived from egg, so it is an allergen for people allergic to eggs.",
      fr: "Enzyme extraite du blanc d'œuf, utilisée dans les fromages à pâte dure et semi-dure (kashkaval, grana) pour empêcher le gonflement tardif dû aux bactéries. Autorisée dans l'UE et jugée sûre par l'EFSA. Attention : issue de l'œuf, c'est un allergène pour les personnes allergiques à l'œuf.",
      it: "Enzima estratto dall'albume d'uovo, usato nei formaggi a pasta dura e semidura (kashkaval, grana) per impedire il gonfiore tardivo causato dai batteri. Autorizzato nell'UE e considerato sicuro dall'EFSA. Attenzione: deriva dall'uovo, quindi è un allergene per chi è allergico alle uova.",
      es: "Enzima extraída de la clara de huevo, usada en quesos duros y semiduros (kashkaval, grana) para evitar el hinchamiento tardío causado por bacterias. Autorizada en la UE y considerada segura por la EFSA. Atención: procede del huevo, por lo que es un alérgeno para las personas alérgicas al huevo.",
    },
  },
  e341: {
    level: "risk",
    name: { ro: "Fosfați de calciu", en: "Calcium phosphates", fr: "Phosphates de calcium", it: "Fosfati di calcio", es: "Fosfatos de calcio" },
    use: { ro: "emulsifiant / reglator de aciditate", en: "emulsifier / acidity regulator", fr: "émulsifiant / correcteur d'acidité", it: "emulsionante / regolatore di acidità", es: "emulsionante / regulador de acidez" },
    desc: {
      ro: "Sare de fosfat folosită ca emulsifiant și agent de textură în brânzeturi topite, mezeluri și băuturi. EFSA a stabilit în 2019 o doză zilnică admisă de grup pentru fosfați; aportul ridicat de fosfați adăugați este asociat cu riscuri cardiovasculare și renale. De evitat în exces.",
      en: "Phosphate salt used as an emulsifier and texturing agent in processed cheese, cured meats and drinks. In 2019 EFSA set a group acceptable daily intake for phosphates; high intake of added phosphates is linked to cardiovascular and kidney risks. Best avoided in excess.",
      fr: "Sel de phosphate utilisé comme émulsifiant et agent de texture dans les fromages fondus, charcuteries et boissons. En 2019, l'EFSA a fixé une dose journalière admissible de groupe pour les phosphates ; un apport élevé de phosphates ajoutés est lié à des risques cardiovasculaires et rénaux. À éviter en excès.",
      it: "Sale di fosfato usato come emulsionante e agente di struttura in formaggi fusi, salumi e bevande. Nel 2019 l'EFSA ha fissato una dose giornaliera ammissibile di gruppo per i fosfati; un apporto elevato di fosfati aggiunti è associato a rischi cardiovascolari e renali. Da evitare in eccesso.",
      es: "Sal de fosfato usada como emulsionante y agente de textura en quesos fundidos, embutidos y bebidas. En 2019 la EFSA fijó una dosis diaria admisible de grupo para los fosfatos; una ingesta elevada de fosfatos añadidos se asocia a riesgos cardiovasculares y renales. Evitar en exceso.",
    },
  },
  e451: {
    level: "risk",
    name: { ro: "Trifosfați", en: "Triphosphates", fr: "Triphosphates", it: "Trifosfati", es: "Trifosfatos" },
    use: { ro: "emulsifiant / agent de textură", en: "emulsifier / texturizer", fr: "émulsifiant / agent de texture", it: "emulsionante / agente di struttura", es: "emulsionante / agente de textura" },
    desc: {
      ro: "Sare de fosfat folosită ca emulsifiant și pentru textură în brânzeturi topite, mezeluri și pește procesat. EFSA a stabilit în 2019 o doză zilnică admisă de grup pentru fosfați; aportul ridicat de fosfați adăugați este asociat cu riscuri cardiovasculare și renale. De evitat în exces.",
      en: "Phosphate salt used as an emulsifier and for texture in processed cheese, cured meats and processed fish. In 2019 EFSA set a group acceptable daily intake for phosphates; high intake of added phosphates is linked to cardiovascular and kidney risks. Best avoided in excess.",
      fr: "Sel de phosphate utilisé comme émulsifiant et pour la texture dans les fromages fondus, charcuteries et poissons transformés. En 2019, l'EFSA a fixé une dose journalière admissible de groupe pour les phosphates ; un apport élevé de phosphates ajoutés est lié à des risques cardiovasculaires et rénaux. À éviter en excès.",
      it: "Sale di fosfato usato come emulsionante e per la struttura in formaggi fusi, salumi e pesce lavorato. Nel 2019 l'EFSA ha fissato una dose giornaliera ammissibile di gruppo per i fosfati; un apporto elevato di fosfati aggiunti è associato a rischi cardiovascolari e renali. Da evitare in eccesso.",
      es: "Sal de fosfato usada como emulsionante y para la textura en quesos fundidos, embutidos y pescado procesado. En 2019 la EFSA fijó una dosis diaria admisible de grupo para los fosfatos; una ingesta elevada de fosfatos añadidos se asocia a riesgos cardiovasculares y renales. Evitar en exceso.",
    },
  },
  e452: {
    level: "risk",
    name: { ro: "Polifosfați", en: "Polyphosphates", fr: "Polyphosphates", it: "Polifosfati", es: "Polifosfatos" },
    use: { ro: "emulsifiant / agent de textură", en: "emulsifier / texturizer", fr: "émulsifiant / agent de texture", it: "emulsionante / agente di struttura", es: "emulsionante / agente de textura" },
    desc: {
      ro: "Sare de fosfat folosită frecvent ca emulsifiant la brânza topită și pentru reținerea apei în mezeluri și pește. EFSA a stabilit în 2019 o doză zilnică admisă de grup pentru fosfați; aportul ridicat de fosfați adăugați este asociat cu riscuri cardiovasculare și renale. De evitat în exces.",
      en: "Phosphate salt commonly used as an emulsifier in processed cheese and for water retention in cured meats and fish. In 2019 EFSA set a group acceptable daily intake for phosphates; high intake of added phosphates is linked to cardiovascular and kidney risks. Best avoided in excess.",
      fr: "Sel de phosphate souvent utilisé comme émulsifiant dans le fromage fondu et pour la rétention d'eau dans les charcuteries et poissons. En 2019, l'EFSA a fixé une dose journalière admissible de groupe pour les phosphates ; un apport élevé de phosphates ajoutés est lié à des risques cardiovasculaires et rénaux. À éviter en excès.",
      it: "Sale di fosfato spesso usato come emulsionante nel formaggio fuso e per trattenere l'acqua in salumi e pesce. Nel 2019 l'EFSA ha fissato una dose giornaliera ammissibile di gruppo per i fosfati; un apporto elevato di fosfati aggiunti è associato a rischi cardiovascolari e renali. Da evitare in eccesso.",
      es: "Sal de fosfato usada a menudo como emulsionante en el queso fundido y para retener agua en embutidos y pescado. En 2019 la EFSA fijó una dosis diaria admisible de grupo para los fosfatos; una ingesta elevada de fosfatos añadidos se asocia a riesgos cardiovasculares y renales. Evitar en exceso.",
    },
  },
  e100: {
    level: "safe",
    name: { ro: "Curcumină", en: "Curcumin", fr: "Curcumine", it: "Curcumina", es: "Curcumina" },
    use: { ro: "colorant", en: "colorant", fr: "colorant", it: "colorante", es: "colorante" },
    desc: {
      ro: "Colorant galben natural din turmeric. Autorizat în UE; EFSA îl consideră sigur, fără doză maximă strictă. Permis și în SUA, Asia și restul lumii. Fără riscuri cunoscute la nivelurile uzuale.",
      en: "Natural yellow colorant from turmeric. Authorized in the EU; EFSA considers it safe, with no strict maximum dose. Also permitted in the USA, Asia and worldwide. No known risks at normal levels.",
      fr: "Colorant jaune naturel issu du curcuma. Autorisé dans l'UE ; l'EFSA le juge sûr, sans dose maximale stricte. Également permis aux États-Unis, en Asie et dans le monde. Aucun risque connu aux niveaux habituels.",
      it: "Colorante giallo naturale dalla curcuma. Autorizzato nell'UE; l'EFSA lo ritiene sicuro, senza dose massima rigorosa. Permesso anche in USA, Asia e nel mondo. Nessun rischio noto ai livelli normali.",
      es: "Colorante amarillo natural de la cúrcuma. Autorizado en la UE; la EFSA lo considera seguro, sin dosis máxima estricta. También permitido en EE. UU., Asia y el resto del mundo. Sin riesgos conocidos a niveles normales.",
    },
  },
  e101: {
    level: "safe",
    name: { ro: "Riboflavină (B2)", en: "Riboflavin (B2)", fr: "Riboflavine (B2)", it: "Riboflavina (B2)", es: "Riboflavina (B2)" },
    use: { ro: "colorant", en: "colorant", fr: "colorant", it: "colorante", es: "colorante" },
    desc: {
      ro: "Vitamina B2, folosită și ca colorant galben. Autorizată în UE și considerată sigură de EFSA; permisă la nivel mondial. Nutrient esențial pentru organism, complet sigur.",
      en: "Vitamin B2, also used as a yellow colorant. Authorized in the EU and considered safe by EFSA; permitted worldwide. An essential nutrient, completely safe.",
      fr: "Vitamine B2, utilisée aussi comme colorant jaune. Autorisée dans l'UE et jugée sûre par l'EFSA ; permise dans le monde entier. Nutriment essentiel, totalement sûr.",
      it: "Vitamina B2, usata anche come colorante giallo. Autorizzata nell'UE e considerata sicura dall'EFSA; permessa in tutto il mondo. Nutriente essenziale, completamente sicura.",
      es: "Vitamina B2, también usada como colorante amarillo. Autorizada en la UE y considerada segura por la EFSA; permitida en todo el mundo. Nutriente esencial, completamente segura.",
    },
  },
  e102: {
    level: "caution",
    name: { ro: "Tartrazină", en: "Tartrazine", fr: "Tartrazine", it: "Tartrazina", es: "Tartrazina" },
    use: { ro: "colorant", en: "colorant", fr: "colorant", it: "colorante", es: "colorante" },
    desc: {
      ro: "Colorant galben artificial. Face parte din „cei șase de la Southampton\": în UE, Regulamentul 1333/2008 obligă produsele care îl conțin să poarte avertismentul „poate avea efecte negative asupra activității și atenției copiilor\" (din 2010). Permis în SUA (FD&C Yellow 5). Poate provoca reacții alergice. Prudență, mai ales la copii.",
      en: "Artificial yellow colorant. One of the \"Southampton Six\": in the EU, Regulation 1333/2008 requires products containing it to carry the warning \"may have an adverse effect on activity and attention in children\" (since 2010). Permitted in the USA (FD&C Yellow 5). May trigger allergic reactions. Caution, especially for children.",
      fr: "Colorant jaune artificiel. Fait partie des « six de Southampton » : dans l'UE, le règlement 1333/2008 impose aux produits qui en contiennent l'avertissement « peut avoir des effets indésirables sur l'activité et l'attention des enfants » (depuis 2010). Autorisé aux États-Unis (FD&C Yellow 5). Peut provoquer des réactions allergiques. Prudence, surtout chez l'enfant.",
      it: "Colorante giallo artificiale. Fa parte dei \"sei di Southampton\": nell'UE, il Regolamento 1333/2008 obbliga i prodotti che lo contengono a riportare l'avvertenza \"può influire negativamente sull'attività e l'attenzione dei bambini\" (dal 2010). Permesso negli USA (FD&C Yellow 5). Può causare reazioni allergiche. Prudenza, soprattutto nei bambini.",
      es: "Colorante amarillo artificial. Uno de los \"seis de Southampton\": en la UE, el Reglamento 1333/2008 obliga a los productos que lo contienen a llevar la advertencia \"puede tener efectos negativos sobre la actividad y la atención de los niños\" (desde 2010). Permitido en EE. UU. (FD&C Yellow 5). Puede causar reacciones alérgicas. Precaución, sobre todo en niños.",
    },
  },
  e104: {
    level: "caution",
    name: { ro: "Galben de chinolină", en: "Quinoline Yellow", fr: "Jaune de quinoléine", it: "Giallo di chinolina", es: "Amarillo de quinoleína" },
    use: { ro: "colorant", en: "colorant", fr: "colorant", it: "colorante", es: "colorante" },
    desc: {
      ro: "Colorant galben artificial din „cei șase de la Southampton\". În UE necesită avertismentul obligatoriu privind atenția copiilor (Reg. 1333/2008), iar EFSA i-a redus doza zilnică acceptată. Interzis în SUA pentru alimente. Prudență.",
      en: "Artificial yellow colorant, one of the \"Southampton Six\". In the EU it requires the mandatory children's attention warning (Reg. 1333/2008), and EFSA lowered its acceptable daily intake. Banned for food in the USA. Caution.",
      fr: "Colorant jaune artificiel des « six de Southampton ». Dans l'UE, il nécessite l'avertissement obligatoire sur l'attention des enfants (règl. 1333/2008), et l'EFSA a réduit sa dose journalière admissible. Interdit dans l'alimentation aux États-Unis. Prudence.",
      it: "Colorante giallo artificiale dei \"sei di Southampton\". Nell'UE richiede l'avvertenza obbligatoria sull'attenzione dei bambini (Reg. 1333/2008), e l'EFSA ne ha ridotto la dose giornaliera accettabile. Vietato negli alimenti negli USA. Prudenza.",
      es: "Colorante amarillo artificial de los \"seis de Southampton\". En la UE requiere la advertencia obligatoria sobre la atención de los niños (Reg. 1333/2008), y la EFSA redujo su ingesta diaria admisible. Prohibido en alimentos en EE. UU. Precaución.",
    },
  },
  e110: {
    level: "caution",
    name: { ro: "Galben amurg (Sunset Yellow)", en: "Sunset Yellow", fr: "Jaune orangé S", it: "Giallo tramonto", es: "Amarillo ocaso" },
    use: { ro: "colorant", en: "colorant", fr: "colorant", it: "colorante", es: "colorante" },
    desc: {
      ro: "Colorant galben-portocaliu artificial din „cei șase de la Southampton\". În UE necesită avertismentul obligatoriu privind atenția copiilor (Reg. 1333/2008), iar EFSA i-a redus doza zilnică. Permis în SUA (FD&C Yellow 6). Poate provoca alergii. Prudență.",
      en: "Artificial yellow-orange colorant, one of the \"Southampton Six\". In the EU it requires the mandatory children's attention warning (Reg. 1333/2008), and EFSA lowered its daily intake. Permitted in the USA (FD&C Yellow 6). May cause allergies. Caution.",
      fr: "Colorant jaune-orangé artificiel des « six de Southampton ». Dans l'UE, il nécessite l'avertissement obligatoire sur l'attention des enfants (règl. 1333/2008), et l'EFSA a réduit sa dose journalière. Autorisé aux États-Unis (FD&C Yellow 6). Peut provoquer des allergies. Prudence.",
      it: "Colorante giallo-arancio artificiale dei \"sei di Southampton\". Nell'UE richiede l'avvertenza obbligatoria sull'attenzione dei bambini (Reg. 1333/2008), e l'EFSA ne ha ridotto la dose giornaliera. Permesso negli USA (FD&C Yellow 6). Può causare allergie. Prudenza.",
      es: "Colorante amarillo-naranja artificial de los \"seis de Southampton\". En la UE requiere la advertencia obligatoria sobre la atención de los niños (Reg. 1333/2008), y la EFSA redujo su ingesta diaria. Permitido en EE. UU. (FD&C Yellow 6). Puede causar alergias. Precaución.",
    },
  },
  e120: {
    level: "moderate",
    name: { ro: "Acid carminic (Cochenilă)", en: "Carminic acid (Cochineal)", fr: "Acide carminique (Cochenille)", it: "Acido carminico (Cocciniglia)", es: "Ácido carmínico (Cochinilla)" },
    use: { ro: "colorant", en: "colorant", fr: "colorant", it: "colorante", es: "colorante" },
    desc: {
      ro: "Colorant roșu din insecte (cochenilă). Autorizat în UE și considerat sigur de EFSA; permis și în SUA. Poate provoca reacții alergice la persoane sensibile. Nu e potrivit pentru vegani.",
      en: "Red colorant from cochineal insects. Authorized in the EU and considered safe by EFSA; also permitted in the USA. May cause allergic reactions in sensitive people. Not vegan.",
      fr: "Colorant rouge issu d'insectes (cochenille). Autorisé dans l'UE et jugé sûr par l'EFSA ; également permis aux États-Unis. Peut provoquer des réactions allergiques chez les personnes sensibles. Non végan.",
      it: "Colorante rosso da insetti (cocciniglia). Autorizzato nell'UE e considerato sicuro dall'EFSA; permesso anche negli USA. Può causare reazioni allergiche in persone sensibili. Non vegano.",
      es: "Colorante rojo de insectos (cochinilla). Autorizado en la UE y considerado seguro por la EFSA; también permitido en EE. UU. Puede causar reacciones alérgicas en personas sensibles. No apto para veganos.",
    },
  },
  e122: {
    level: "caution",
    name: { ro: "Azorubină (Carmoizină)", en: "Azorubine (Carmoisine)", fr: "Azorubine (Carmoisine)", it: "Azorubina (Carmoisina)", es: "Azorrubina (Carmoisina)" },
    use: { ro: "colorant", en: "colorant", fr: "colorant", it: "colorante", es: "colorante" },
    desc: {
      ro: "Colorant roșu artificial din „cei șase de la Southampton\". În UE necesită avertismentul obligatoriu privind atenția copiilor (Reg. 1333/2008). Interzis în SUA, Japonia, Norvegia. Prudență.",
      en: "Artificial red colorant, one of the \"Southampton Six\". In the EU it requires the mandatory children's attention warning (Reg. 1333/2008). Banned in the USA, Japan and Norway. Caution.",
      fr: "Colorant rouge artificiel des « six de Southampton ». Dans l'UE, il nécessite l'avertissement obligatoire sur l'attention des enfants (règl. 1333/2008). Interdit aux États-Unis, au Japon et en Norvège. Prudence.",
      it: "Colorante rosso artificiale dei \"sei di Southampton\". Nell'UE richiede l'avvertenza obbligatoria sull'attenzione dei bambini (Reg. 1333/2008). Vietato negli USA, in Giappone e Norvegia. Prudenza.",
      es: "Colorante rojo artificial de los \"seis de Southampton\". En la UE requiere la advertencia obligatoria sobre la atención de los niños (Reg. 1333/2008). Prohibido en EE. UU., Japón y Noruega. Precaución.",
    },
  },
  e124: {
    level: "caution",
    name: { ro: "Ponceau 4R (Roșu coșenilă A)", en: "Ponceau 4R", fr: "Ponceau 4R", it: "Ponceau 4R", es: "Ponceau 4R (Rojo cochinilla A)" },
    use: { ro: "colorant", en: "colorant", fr: "colorant", it: "colorante", es: "colorante" },
    desc: {
      ro: "Colorant roșu artificial din „cei șase de la Southampton\". În UE necesită avertismentul obligatoriu privind atenția copiilor (Reg. 1333/2008), iar EFSA i-a redus doza zilnică. Interzis în SUA și Norvegia. Prudență.",
      en: "Artificial red colorant, one of the \"Southampton Six\". In the EU it requires the mandatory children's attention warning (Reg. 1333/2008), and EFSA lowered its daily intake. Banned in the USA and Norway. Caution.",
      fr: "Colorant rouge artificiel des « six de Southampton ». Dans l'UE, il nécessite l'avertissement obligatoire sur l'attention des enfants (règl. 1333/2008), et l'EFSA a réduit sa dose journalière. Interdit aux États-Unis et en Norvège. Prudence.",
      it: "Colorante rosso artificiale dei \"sei di Southampton\". Nell'UE richiede l'avvertenza obbligatoria sull'attenzione dei bambini (Reg. 1333/2008), e l'EFSA ne ha ridotto la dose giornaliera. Vietato negli USA e in Norvegia. Prudenza.",
      es: "Colorante rojo artificial de los \"seis de Southampton\". En la UE requiere la advertencia obligatoria sobre la atención de los niños (Reg. 1333/2008), y la EFSA redujo su ingesta diaria. Prohibido en EE. UU. y Noruega. Precaución.",
    },
  },
  e129: {
    level: "caution",
    name: { ro: "Roșu allura AC", en: "Allura Red AC", fr: "Rouge allura AC", it: "Rosso allura AC", es: "Rojo allura AC" },
    use: { ro: "colorant", en: "colorant", fr: "colorant", it: "colorante", es: "colorante" },
    desc: {
      ro: "Colorant roșu artificial din „cei șase de la Southampton\", frecvent în dulciuri și băuturi. În UE necesită avertismentul obligatoriu privind atenția copiilor (Reg. 1333/2008). Permis în SUA (FD&C Red 40), unde unele state cer și ele avertismente. Prudență.",
      en: "Artificial red colorant, one of the \"Southampton Six\", common in candy and drinks. In the EU it requires the mandatory children's attention warning (Reg. 1333/2008). Permitted in the USA (FD&C Red 40), where some states also require warnings. Caution.",
      fr: "Colorant rouge artificiel des « six de Southampton », fréquent dans les bonbons et boissons. Dans l'UE, il nécessite l'avertissement obligatoire sur l'attention des enfants (règl. 1333/2008). Autorisé aux États-Unis (FD&C Red 40), où certains États exigent aussi des avertissements. Prudence.",
      it: "Colorante rosso artificiale dei \"sei di Southampton\", comune in dolciumi e bevande. Nell'UE richiede l'avvertenza obbligatoria sull'attenzione dei bambini (Reg. 1333/2008). Permesso negli USA (FD&C Red 40), dove alcuni stati richiedono anch'essi avvertenze. Prudenza.",
      es: "Colorante rojo artificial de los \"seis de Southampton\", común en dulces y bebidas. En la UE requiere la advertencia obligatoria sobre la atención de los niños (Reg. 1333/2008). Permitido en EE. UU. (FD&C Red 40), donde algunos estados también exigen advertencias. Precaución.",
    },
  },
  e131: {
    level: "moderate",
    name: { ro: "Albastru patent V", en: "Patent Blue V", fr: "Bleu patenté V", it: "Blu patent V", es: "Azul patente V" },
    use: { ro: "colorant", en: "colorant", fr: "colorant", it: "colorante", es: "colorante" },
    desc: {
      ro: "Colorant albastru artificial. Autorizat în UE cu limite (Reg. 1333/2008); EFSA i-a stabilit o doză zilnică. Interzis în SUA, Australia, Norvegia. Poate provoca reacții alergice rare. Moderație.",
      en: "Artificial blue colorant. Authorized in the EU with limits (Reg. 1333/2008); EFSA set a daily intake. Banned in the USA, Australia and Norway. May cause rare allergic reactions. Moderation.",
      fr: "Colorant bleu artificiel. Autorisé dans l'UE avec limites (règl. 1333/2008) ; l'EFSA a fixé une dose journalière. Interdit aux États-Unis, en Australie et en Norvège. Peut provoquer de rares réactions allergiques. Modération.",
      it: "Colorante blu artificiale. Autorizzato nell'UE con limiti (Reg. 1333/2008); l'EFSA ha fissato una dose giornaliera. Vietato in USA, Australia e Norvegia. Può causare rare reazioni allergiche. Moderazione.",
      es: "Colorante azul artificial. Autorizado en la UE con límites (Reg. 1333/2008); la EFSA fijó una ingesta diaria. Prohibido en EE. UU., Australia y Noruega. Puede causar reacciones alérgicas raras. Moderación.",
    },
  },
  e132: {
    level: "moderate",
    name: { ro: "Indigotină (Carmin de indigo)", en: "Indigotine (Indigo carmine)", fr: "Indigotine (Carmin d'indigo)", it: "Indigotina (Carminio d'indaco)", es: "Indigotina (Carmín de índigo)" },
    use: { ro: "colorant", en: "colorant", fr: "colorant", it: "colorante", es: "colorante" },
    desc: {
      ro: "Colorant albastru artificial. Autorizat în UE și considerat sigur de EFSA în limitele stabilite; permis și în SUA (FD&C Blue 2). Reacții alergice posibile la persoane sensibile. Moderație.",
      en: "Artificial blue colorant. Authorized in the EU and considered safe by EFSA within set limits; also permitted in the USA (FD&C Blue 2). Possible allergic reactions in sensitive people. Moderation.",
      fr: "Colorant bleu artificiel. Autorisé dans l'UE et jugé sûr par l'EFSA dans les limites fixées ; également permis aux États-Unis (FD&C Blue 2). Réactions allergiques possibles chez les personnes sensibles. Modération.",
      it: "Colorante blu artificiale. Autorizzato nell'UE e considerato sicuro dall'EFSA entro i limiti stabiliti; permesso anche negli USA (FD&C Blue 2). Possibili reazioni allergiche in persone sensibili. Moderazione.",
      es: "Colorante azul artificial. Autorizado en la UE y considerado seguro por la EFSA dentro de los límites fijados; también permitido en EE. UU. (FD&C Blue 2). Posibles reacciones alérgicas en personas sensibles. Moderación.",
    },
  },
  e133: {
    level: "moderate",
    name: { ro: "Albastru briliant FCF", en: "Brilliant Blue FCF", fr: "Bleu brillant FCF", it: "Blu brillante FCF", es: "Azul brillante FCF" },
    use: { ro: "colorant", en: "colorant", fr: "colorant", it: "colorante", es: "colorante" },
    desc: {
      ro: "Colorant albastru artificial. Autorizat în UE și considerat relativ sigur de EFSA; permis și în SUA (FD&C Blue 1). Reacții alergice rare posibile. Moderație.",
      en: "Artificial blue colorant. Authorized in the EU and considered relatively safe by EFSA; also permitted in the USA (FD&C Blue 1). Rare allergic reactions possible. Moderation.",
      fr: "Colorant bleu artificiel. Autorisé dans l'UE et jugé relativement sûr par l'EFSA ; également permis aux États-Unis (FD&C Blue 1). De rares réactions allergiques sont possibles. Modération.",
      it: "Colorante blu artificiale. Autorizzato nell'UE e considerato relativamente sicuro dall'EFSA; permesso anche negli USA (FD&C Blue 1). Possibili rare reazioni allergiche. Moderazione.",
      es: "Colorante azul artificial. Autorizado en la UE y considerado relativamente seguro por la EFSA; también permitido en EE. UU. (FD&C Blue 1). Posibles reacciones alérgicas raras. Moderación.",
    },
  },
  e140: {
    level: "safe",
    name: { ro: "Clorofile", en: "Chlorophylls", fr: "Chlorophylles", it: "Clorofille", es: "Clorofilas" },
    use: { ro: "colorant", en: "colorant", fr: "colorant", it: "colorante", es: "colorante" },
    desc: {
      ro: "Colorant verde natural din plante. Autorizat în UE și considerat sigur de EFSA; permis la nivel mondial. Fără riscuri cunoscute.",
      en: "Natural green colorant from plants. Authorized in the EU and considered safe by EFSA; permitted worldwide. No known risks.",
      fr: "Colorant vert naturel issu des plantes. Autorisé dans l'UE et jugé sûr par l'EFSA ; permis dans le monde entier. Aucun risque connu.",
      it: "Colorante verde naturale dalle piante. Autorizzato nell'UE e considerato sicuro dall'EFSA; permesso in tutto il mondo. Nessun rischio noto.",
      es: "Colorante verde natural de las plantas. Autorizado en la UE y considerado seguro por la EFSA; permitido en todo el mundo. Sin riesgos conocidos.",
    },
  },
  e150a: {
    level: "moderate",
    name: { ro: "Caramel simplu", en: "Plain caramel", fr: "Caramel ordinaire", it: "Caramello semplice", es: "Caramelo simple" },
    use: { ro: "colorant", en: "colorant", fr: "colorant", it: "colorante", es: "colorante" },
    desc: {
      ro: "Colorant brun din zahăr încălzit. Forma cea mai simplă, autorizată în UE și considerată sigură de EFSA; permisă mondial. Consum moderat fiindcă apare des în produse procesate.",
      en: "Brown colorant from heated sugar. The simplest form, authorized in the EU and considered safe by EFSA; permitted worldwide. Moderate intake as it appears in many processed foods.",
      fr: "Colorant brun issu de sucre chauffé. La forme la plus simple, autorisée dans l'UE et jugée sûre par l'EFSA ; permise dans le monde. Consommation modérée car présent dans de nombreux produits transformés.",
      it: "Colorante bruno da zucchero riscaldato. La forma più semplice, autorizzata nell'UE e considerata sicura dall'EFSA; permessa nel mondo. Consumo moderato perché presente in molti prodotti trasformati.",
      es: "Colorante marrón de azúcar calentado. La forma más simple, autorizada en la UE y considerada segura por la EFSA; permitida en el mundo. Consumo moderado ya que aparece en muchos productos procesados.",
    },
  },
  e150d: {
    level: "risk",
    name: { ro: "Caramel sulfit-amoniacal", en: "Sulfite ammonia caramel", fr: "Caramel au sulfite d'ammonium", it: "Caramello solfito-ammoniacale", es: "Caramelo de sulfito amónico" },
    use: { ro: "colorant", en: "colorant", fr: "colorant", it: "colorante", es: "colorante" },
    desc: {
      ro: "Colorant brun din băuturile cola și oțet balsamic. Autorizat în UE, dar EFSA a stabilit limite la producție pentru a reduce 4-MEI, o substanță posibil cancerigenă. În SUA, în anumite cazuri se cer avertismente când nivelul de 4-MEI depășește un prag. Consum moderat recomandat, mai ales la copii.",
      en: "Brown colorant in cola drinks and balsamic vinegar. Authorized in the EU, but EFSA set production limits to reduce 4-MEI, a possibly carcinogenic substance. In the USA, warnings are required in some cases when 4-MEI exceeds a threshold. Moderate intake advised, especially for children.",
      fr: "Colorant brun des colas et du vinaigre balsamique. Autorisé dans l'UE, mais l'EFSA a fixé des limites de production pour réduire le 4-MEI, une substance possiblement cancérogène. Aux États-Unis, des avertissements sont exigés dans certains cas lorsque le 4-MEI dépasse un seuil. Consommation modérée recommandée, surtout chez l'enfant.",
      it: "Colorante bruno nelle bibite cola e nell'aceto balsamico. Autorizzato nell'UE, ma l'EFSA ha fissato limiti di produzione per ridurre il 4-MEI, una sostanza possibilmente cancerogena. Negli USA, in alcuni casi sono richieste avvertenze quando il 4-MEI supera una soglia. Consumo moderato consigliato, soprattutto nei bambini.",
      es: "Colorante marrón en refrescos de cola y vinagre balsámico. Autorizado en la UE, pero la EFSA fijó límites de producción para reducir el 4-MEI, una sustancia posiblemente cancerígena. En EE. UU., en algunos casos se exigen advertencias cuando el 4-MEI supera un umbral. Consumo moderado recomendado, sobre todo en niños.",
    },
  },
  e160a: {
    level: "safe",
    name: { ro: "Beta-caroten", en: "Beta-carotene", fr: "Bêta-carotène", it: "Beta-carotene", es: "Betacaroteno" },
    use: { ro: "colorant", en: "colorant", fr: "colorant", it: "colorante", es: "colorante" },
    desc: {
      ro: "Colorant portocaliu, precursor al vitaminei A. Autorizat în UE și considerat sigur de EFSA; permis mondial. Natural și sigur la nivelurile uzuale.",
      en: "Orange colorant, precursor of vitamin A. Authorized in the EU and considered safe by EFSA; permitted worldwide. Natural and safe at normal levels.",
      fr: "Colorant orange, précurseur de la vitamine A. Autorisé dans l'UE et jugé sûr par l'EFSA ; permis dans le monde. Naturel et sûr aux niveaux habituels.",
      it: "Colorante arancione, precursore della vitamina A. Autorizzato nell'UE e considerato sicuro dall'EFSA; permesso nel mondo. Naturale e sicuro ai livelli normali.",
      es: "Colorante naranja, precursor de la vitamina A. Autorizado en la UE y considerado seguro por la EFSA; permitido en el mundo. Natural y seguro a niveles normales.",
    },
  },
  e160c: {
    level: "safe",
    name: { ro: "Extract de paprika", en: "Paprika extract", fr: "Extrait de paprika", it: "Estratto di paprika", es: "Extracto de pimentón" },
    use: { ro: "colorant", en: "colorant", fr: "colorant", it: "colorante", es: "colorante" },
    desc: {
      ro: "Colorant roșu-portocaliu natural din ardei. Autorizat în UE și considerat sigur de EFSA; permis mondial. Fără riscuri cunoscute.",
      en: "Natural red-orange colorant from peppers. Authorized in the EU and considered safe by EFSA; permitted worldwide. No known risks.",
      fr: "Colorant rouge-orangé naturel issu du poivron. Autorisé dans l'UE et jugé sûr par l'EFSA ; permis dans le monde. Aucun risque connu.",
      it: "Colorante rosso-arancio naturale dai peperoni. Autorizzato nell'UE e considerato sicuro dall'EFSA; permesso nel mondo. Nessun rischio noto.",
      es: "Colorante rojo-naranja natural de los pimientos. Autorizado en la UE y considerado seguro por la EFSA; permitido en el mundo. Sin riesgos conocidos.",
    },
  },
  e163: {
    level: "safe",
    name: { ro: "Antociani", en: "Anthocyanins", fr: "Anthocyanes", it: "Antociani", es: "Antocianinas" },
    use: { ro: "colorant", en: "colorant", fr: "colorant", it: "colorante", es: "colorante" },
    desc: {
      ro: "Colorant roșu-violet natural din fructe (struguri, fructe de pădure). Autorizat în UE și considerat sigur de EFSA; permis mondial. Are proprietăți antioxidante.",
      en: "Natural red-purple colorant from fruits (grapes, berries). Authorized in the EU and considered safe by EFSA; permitted worldwide. Has antioxidant properties.",
      fr: "Colorant rouge-violet naturel issu de fruits (raisins, baies). Autorisé dans l'UE et jugé sûr par l'EFSA ; permis dans le monde. Aux propriétés antioxydantes.",
      it: "Colorante rosso-violetto naturale dalla frutta (uva, frutti di bosco). Autorizzato nell'UE e considerato sicuro dall'EFSA; permesso nel mondo. Ha proprietà antiossidanti.",
      es: "Colorante rojo-púrpura natural de frutas (uvas, bayas). Autorizado en la UE y considerado seguro por la EFSA; permitido en el mundo. Con propiedades antioxidantes.",
    },
  },
  e171: {
    level: "risk",
    name: { ro: "Dioxid de titan", en: "Titanium dioxide", fr: "Dioxyde de titane", it: "Biossido di titanio", es: "Dióxido de titanio" },
    use: { ro: "colorant", en: "colorant", fr: "colorant", it: "colorante", es: "colorante" },
    desc: {
      ro: "Colorant alb. INTERZIS în UE ca aditiv alimentar din august 2022 (Regulamentul Comisiei Europene 2022/63), după ce EFSA a concluzionat în 2021 că nu mai poate fi considerat sigur din cauza incertitudinilor privind genotoxicitatea (afectarea ADN-ului). Franța îl interzisese deja din 2019. Încă permis în SUA. Evită-l.",
      en: "White colorant. BANNED in the EU as a food additive since August 2022 (European Commission Regulation 2022/63), after EFSA concluded in 2021 that it can no longer be considered safe due to genotoxicity concerns (DNA damage). France had already banned it in 2019. Still permitted in the USA. Avoid.",
      fr: "Colorant blanc. INTERDIT dans l'UE comme additif alimentaire depuis août 2022 (règlement de la Commission européenne 2022/63), après que l'EFSA a conclu en 2021 qu'il ne pouvait plus être considéré comme sûr en raison d'incertitudes sur la génotoxicité (atteinte à l'ADN). La France l'avait déjà interdit en 2019. Toujours permis aux États-Unis. À éviter.",
      it: "Colorante bianco. VIETATO nell'UE come additivo alimentare da agosto 2022 (Regolamento della Commissione Europea 2022/63), dopo che l'EFSA ha concluso nel 2021 che non può più essere considerato sicuro per via di incertezze sulla genotossicità (danno al DNA). La Francia lo aveva già vietato nel 2019. Ancora permesso negli USA. Da evitare.",
      es: "Colorante blanco. PROHIBIDO en la UE como aditivo alimentario desde agosto de 2022 (Reglamento de la Comisión Europea 2022/63), tras concluir la EFSA en 2021 que ya no puede considerarse seguro por dudas sobre la genotoxicidad (daño al ADN). Francia ya lo había prohibido en 2019. Aún permitido en EE. UU. Evítalo.",
    },
  },
  e172: {
    level: "safe",
    name: { ro: "Oxizi de fier", en: "Iron oxides", fr: "Oxydes de fer", it: "Ossidi di ferro", es: "Óxidos de hierro" },
    use: { ro: "colorant", en: "colorant", fr: "colorant", it: "colorante", es: "colorante" },
    desc: {
      ro: "Coloranți minerali (roșu, galben, negru). Autorizați în UE și considerați siguri de EFSA în limitele aprobate; permiși mondial.",
      en: "Mineral colorants (red, yellow, black). Authorized in the EU and considered safe by EFSA within approved limits; permitted worldwide.",
      fr: "Colorants minéraux (rouge, jaune, noir). Autorisés dans l'UE et jugés sûrs par l'EFSA dans les limites autorisées ; permis dans le monde.",
      it: "Coloranti minerali (rosso, giallo, nero). Autorizzati nell'UE e considerati sicuri dall'EFSA entro i limiti approvati; permessi nel mondo.",
      es: "Colorantes minerales (rojo, amarillo, negro). Autorizados en la UE y considerados seguros por la EFSA dentro de los límites aprobados; permitidos en el mundo.",
    },
  },
  e200: {
    level: "caution",
    name: { ro: "Acid sorbic", en: "Sorbic acid", fr: "Acide sorbique", it: "Acido sorbico", es: "Ácido sórbico" },
    use: { ro: "conservant", en: "preservative", fr: "conservateur", it: "conservante", es: "conservante" },
    desc: {
      ro: "Conservant împotriva mucegaiului și drojdiilor. Autorizat în UE și considerat sigur de EFSA în limitele stabilite; permis mondial. Larg utilizat.",
      en: "Preservative against mold and yeast. Authorized in the EU and considered safe by EFSA within set limits; permitted worldwide. Widely used.",
      fr: "Conservateur contre les moisissures et les levures. Autorisé dans l'UE et jugé sûr par l'EFSA dans les limites fixées ; permis dans le monde. Largement utilisé.",
      it: "Conservante contro muffe e lieviti. Autorizzato nell'UE e considerato sicuro dall'EFSA entro i limiti stabiliti; permesso nel mondo. Ampiamente usato.",
      es: "Conservante contra el moho y las levaduras. Autorizado en la UE y considerado seguro por la EFSA dentro de los límites fijados; permitido en el mundo. Muy utilizado.",
    },
  },
  e202: {
    level: "caution",
    name: { ro: "Sorbat de potasiu", en: "Potassium sorbate", fr: "Sorbate de potassium", it: "Sorbato di potassio", es: "Sorbato de potasio" },
    use: { ro: "conservant", en: "preservative", fr: "conservateur", it: "conservante", es: "conservante" },
    desc: {
      ro: "Conservant care previne mucegaiul. Autorizat în UE și considerat sigur de EFSA; permis mondial. Larg utilizat, reacții foarte rare la persoane sensibile.",
      en: "Preservative preventing mold. Authorized in the EU and considered safe by EFSA; permitted worldwide. Widely used, very rare reactions in sensitive people.",
      fr: "Conservateur qui empêche les moisissures. Autorisé dans l'UE et jugé sûr par l'EFSA ; permis dans le monde. Largement utilisé, réactions très rares chez les personnes sensibles.",
      it: "Conservante che previene la muffa. Autorizzato nell'UE e considerato sicuro dall'EFSA; permesso nel mondo. Ampiamente usato, reazioni molto rare in persone sensibili.",
      es: "Conservante que previene el moho. Autorizado en la UE y considerado seguro por la EFSA; permitido en el mundo. Muy utilizado, reacciones muy raras en personas sensibles.",
    },
  },
  e210: {
    level: "caution",
    name: { ro: "Acid benzoic", en: "Benzoic acid", fr: "Acide benzoïque", it: "Acido benzoico", es: "Ácido benzoico" },
    use: { ro: "conservant", en: "preservative", fr: "conservateur", it: "conservante", es: "conservante" },
    desc: {
      ro: "Conservant. Autorizat în UE cu limite stabilite de EFSA, dar combinat cu vitamina C poate forma benzen (substanță cancerigenă, cantități mici). Posibile reacții la persoane sensibile. Prudență.",
      en: "Preservative. Authorized in the EU with limits set by EFSA, but combined with vitamin C may form benzene (a carcinogen, small amounts). Possible reactions in sensitive people. Caution.",
      fr: "Conservateur. Autorisé dans l'UE avec des limites fixées par l'EFSA, mais combiné à la vitamine C il peut former du benzène (cancérogène, faibles quantités). Réactions possibles chez les personnes sensibles. Prudence.",
      it: "Conservante. Autorizzato nell'UE con limiti fissati dall'EFSA, ma combinato con la vitamina C può formare benzene (cancerogeno, piccole quantità). Possibili reazioni in persone sensibili. Prudenza.",
      es: "Conservante. Autorizado en la UE con límites fijados por la EFSA, pero combinado con vitamina C puede formar benceno (cancerígeno, en pequeñas cantidades). Posibles reacciones en personas sensibles. Precaución.",
    },
  },
  e211: {
    level: "caution",
    name: { ro: "Benzoat de sodiu", en: "Sodium benzoate", fr: "Benzoate de sodium", it: "Benzoato di sodio", es: "Benzoato de sodio" },
    use: { ro: "conservant", en: "preservative", fr: "conservateur", it: "conservante", es: "conservante" },
    desc: {
      ro: "Conservant comun. Autorizat în UE cu limite, dar combinat cu vitamina C poate forma benzen (cantități mici, cancerigen). În studiul de la Southampton, combinat cu coloranți artificiali, a fost asociat cu hiperactivitate la copii. Prudență.",
      en: "Common preservative. Authorized in the EU with limits, but combined with vitamin C may form benzene (small amounts, a carcinogen). In the Southampton study, combined with artificial colorants, it was linked to hyperactivity in children. Caution.",
      fr: "Conservateur courant. Autorisé dans l'UE avec limites, mais combiné à la vitamine C il peut former du benzène (faibles quantités, cancérogène). Dans l'étude de Southampton, associé à des colorants artificiels, il a été lié à l'hyperactivité chez l'enfant. Prudence.",
      it: "Conservante comune. Autorizzato nell'UE con limiti, ma combinato con la vitamina C può formare benzene (piccole quantità, cancerogeno). Nello studio di Southampton, combinato con coloranti artificiali, è stato associato a iperattività nei bambini. Prudenza.",
      es: "Conservante común. Autorizado en la UE con límites, pero combinado con vitamina C puede formar benceno (pequeñas cantidades, cancerígeno). En el estudio de Southampton, combinado con colorantes artificiales, se asoció con hiperactividad en niños. Precaución.",
    },
  },
  e220: {
    level: "caution",
    name: { ro: "Dioxid de sulf", en: "Sulfur dioxide", fr: "Dioxyde de soufre", it: "Anidride solforosa", es: "Dióxido de azufre" },
    use: { ro: "conservant", en: "preservative", fr: "conservateur", it: "conservante", es: "conservante" },
    desc: {
      ro: "Conservant și antioxidant, frecvent în vin și fructe uscate. Autorizat în UE, dar este unul dintre cei 14 alergeni a căror declarare pe etichetă e obligatorie (Reg. 1169/2011): poate declanșa crize de astm și reacții la persoane sensibile. Prudență.",
      en: "Preservative and antioxidant, common in wine and dried fruit. Authorized in the EU, but it is one of the 14 allergens whose labeling is mandatory (Reg. 1169/2011): can trigger asthma attacks and reactions in sensitive people. Caution.",
      fr: "Conservateur et antioxydant, fréquent dans le vin et les fruits secs. Autorisé dans l'UE, mais c'est l'un des 14 allergènes dont l'étiquetage est obligatoire (règl. 1169/2011) : peut déclencher des crises d'asthme et des réactions chez les personnes sensibles. Prudence.",
      it: "Conservante e antiossidante, comune nel vino e nella frutta secca. Autorizzato nell'UE, ma è uno dei 14 allergeni la cui indicazione in etichetta è obbligatoria (Reg. 1169/2011): può scatenare attacchi d'asma e reazioni in persone sensibili. Prudenza.",
      es: "Conservante y antioxidante, común en vino y frutos secos. Autorizado en la UE, pero es uno de los 14 alérgenos cuya declaración en la etiqueta es obligatoria (Reg. 1169/2011): puede desencadenar ataques de asma y reacciones en personas sensibles. Precaución.",
    },
  },
  e223: {
    level: "caution",
    name: { ro: "Metabisulfit de sodiu", en: "Sodium metabisulfite", fr: "Métabisulfite de sodium", it: "Metabisolfito di sodio", es: "Metabisulfito de sodio" },
    use: { ro: "conservant", en: "preservative", fr: "conservateur", it: "conservante", es: "conservante" },
    desc: {
      ro: "Conservant pe bază de sulfiți. Autorizat în UE, dar sulfiții sunt alergeni cu declarare obligatorie pe etichetă (Reg. 1169/2011): pot provoca reacții la astmatici și persoane sensibile. Prudență.",
      en: "Sulfite-based preservative. Authorized in the EU, but sulfites are allergens with mandatory labeling (Reg. 1169/2011): may cause reactions in asthmatics and sensitive people. Caution.",
      fr: "Conservateur à base de sulfites. Autorisé dans l'UE, mais les sulfites sont des allergènes à étiquetage obligatoire (règl. 1169/2011) : peuvent provoquer des réactions chez les asthmatiques et les personnes sensibles. Prudence.",
      it: "Conservante a base di solfiti. Autorizzato nell'UE, ma i solfiti sono allergeni con indicazione obbligatoria in etichetta (Reg. 1169/2011): possono causare reazioni in asmatici e persone sensibili. Prudenza.",
      es: "Conservante a base de sulfitos. Autorizado en la UE, pero los sulfitos son alérgenos de declaración obligatoria en la etiqueta (Reg. 1169/2011): pueden causar reacciones en asmáticos y personas sensibles. Precaución.",
    },
  },
  e250: {
    level: "risk",
    name: { ro: "Nitrit de sodiu", en: "Sodium nitrite", fr: "Nitrite de sodium", it: "Nitrito di sodio", es: "Nitrito de sodio" },
    use: { ro: "conservant", en: "preservative", fr: "conservateur", it: "conservante", es: "conservante" },
    desc: {
      ro: "Conservant în mezeluri. Autorizat în UE, dar în 2023 Comisia Europeană a redus limitele permise (Reg. 2023/2108), fiindcă poate forma nitrozamine (compuși asociați cu risc crescut de cancer, mai ales colorectal). OMS clasifică carnea procesată drept cancerigenă. Risc real la consum frecvent.",
      en: "Preservative in cured meats. Authorized in the EU, but in 2023 the European Commission reduced the permitted limits (Reg. 2023/2108), because it can form nitrosamines (linked to increased cancer risk, especially colorectal). The WHO classifies processed meat as carcinogenic. Real risk with frequent intake.",
      fr: "Conservateur des charcuteries. Autorisé dans l'UE, mais en 2023 la Commission européenne a réduit les limites autorisées (règl. 2023/2108), car il peut former des nitrosamines (associées à un risque accru de cancer, surtout colorectal). L'OMS classe la viande transformée comme cancérogène. Risque réel en cas de consommation fréquente.",
      it: "Conservante nei salumi. Autorizzato nell'UE, ma nel 2023 la Commissione Europea ha ridotto i limiti consentiti (Reg. 2023/2108), perché può formare nitrosammine (associate a un aumento del rischio di cancro, soprattutto colorettale). L'OMS classifica la carne lavorata come cancerogena. Rischio reale con consumo frequente.",
      es: "Conservante en embutidos. Autorizado en la UE, pero en 2023 la Comisión Europea redujo los límites permitidos (Reg. 2023/2108), porque puede formar nitrosaminas (asociadas a mayor riesgo de cáncer, sobre todo colorrectal). La OMS clasifica la carne procesada como cancerígena. Riesgo real con consumo frecuente.",
    },
  },
  e251: {
    level: "risk",
    name: { ro: "Nitrat de sodiu", en: "Sodium nitrate", fr: "Nitrate de sodium", it: "Nitrato di sodio", es: "Nitrato de sodio" },
    use: { ro: "conservant", en: "preservative", fr: "conservateur", it: "conservante", es: "conservante" },
    desc: {
      ro: "Similar nitritului, în mezeluri. Autorizat în UE cu limite reduse în 2023 (Reg. 2023/2108). Se transformă în nitriți, apoi nitrozamine (risc de cancer). OMS asociază carnea procesată cu riscul de cancer. Consum limitat recomandat.",
      en: "Similar to nitrite, in cured meats. Authorized in the EU with limits reduced in 2023 (Reg. 2023/2108). Converts to nitrites then nitrosamines (cancer risk). The WHO links processed meat to cancer risk. Limited intake advised.",
      fr: "Semblable au nitrite, dans les charcuteries. Autorisé dans l'UE avec des limites réduites en 2023 (règl. 2023/2108). Se transforme en nitrites puis en nitrosamines (risque de cancer). L'OMS associe la viande transformée au risque de cancer. Consommation limitée recommandée.",
      it: "Simile al nitrito, nei salumi. Autorizzato nell'UE con limiti ridotti nel 2023 (Reg. 2023/2108). Si trasforma in nitriti e poi nitrosammine (rischio di cancro). L'OMS associa la carne lavorata al rischio di cancro. Consumo limitato consigliato.",
      es: "Similar al nitrito, en embutidos. Autorizado en la UE con límites reducidos en 2023 (Reg. 2023/2108). Se convierte en nitritos y luego en nitrosaminas (riesgo de cáncer). La OMS asocia la carne procesada con el riesgo de cáncer. Se aconseja consumo limitado.",
    },
  },
  e252: {
    level: "risk",
    name: { ro: "Nitrat de potasiu", en: "Potassium nitrate", fr: "Nitrate de potassium", it: "Nitrato di potassio", es: "Nitrato de potasio" },
    use: { ro: "conservant", en: "preservative", fr: "conservateur", it: "conservante", es: "conservante" },
    desc: {
      ro: "Conservant în mezeluri și brânzeturi. Autorizat în UE cu limite revizuite în 2023 (Reg. 2023/2108). Se poate transforma în nitrozamine (risc de cancer). Consum limitat recomandat.",
      en: "Preservative in cured meats and cheeses. Authorized in the EU with limits revised in 2023 (Reg. 2023/2108). Can convert to nitrosamines (cancer risk). Limited intake advised.",
      fr: "Conservateur des charcuteries et fromages. Autorisé dans l'UE avec des limites révisées en 2023 (règl. 2023/2108). Peut se transformer en nitrosamines (risque de cancer). Consommation limitée recommandée.",
      it: "Conservante in salumi e formaggi. Autorizzato nell'UE con limiti rivisti nel 2023 (Reg. 2023/2108). Può trasformarsi in nitrosammine (rischio di cancro). Consumo limitato consigliato.",
      es: "Conservante en embutidos y quesos. Autorizado en la UE con límites revisados en 2023 (Reg. 2023/2108). Puede convertirse en nitrosaminas (riesgo de cáncer). Se aconseja consumo limitado.",
    },
  },
  e260: {
    level: "safe",
    name: { ro: "Acid acetic (oțet)", en: "Acetic acid (vinegar)", fr: "Acide acétique (vinaigre)", it: "Acido acetico (aceto)", es: "Ácido acético (vinagre)" },
    use: { ro: "corector aciditate", en: "acidity regulator", fr: "correcteur d'acidité", it: "correttore di acidità", es: "regulador de acidez" },
    desc: {
      ro: "Componenta principală a oțetului. Autorizat în UE fără limită strictă (quantum satis) și considerat sigur de EFSA; permis mondial. Folosit la conservare și gust.",
      en: "Main component of vinegar. Authorized in the EU without a strict limit (quantum satis) and considered safe by EFSA; permitted worldwide. Used for preservation and flavor.",
      fr: "Composant principal du vinaigre. Autorisé dans l'UE sans limite stricte (quantum satis) et jugé sûr par l'EFSA ; permis dans le monde. Utilisé pour la conservation et le goût.",
      it: "Componente principale dell'aceto. Autorizzato nell'UE senza limite rigoroso (quantum satis) e considerato sicuro dall'EFSA; permesso nel mondo. Usato per conservazione e sapore.",
      es: "Componente principal del vinagre. Autorizado en la UE sin límite estricto (quantum satis) y considerado seguro por la EFSA; permitido en el mundo. Usado para conservación y sabor.",
    },
  },
  e270: {
    level: "safe",
    name: { ro: "Acid lactic", en: "Lactic acid", fr: "Acide lactique", it: "Acido lattico", es: "Ácido láctico" },
    use: { ro: "corector aciditate", en: "acidity regulator", fr: "correcteur d'acidité", it: "correttore di acidità", es: "regulador de acidez" },
    desc: {
      ro: "Acid natural din fermentație (iaurt, murături). Autorizat în UE fără limită strictă și considerat sigur de EFSA; permis mondial.",
      en: "Natural acid from fermentation (yogurt, pickles). Authorized in the EU without a strict limit and considered safe by EFSA; permitted worldwide.",
      fr: "Acide naturel issu de la fermentation (yaourt, cornichons). Autorisé dans l'UE sans limite stricte et jugé sûr par l'EFSA ; permis dans le monde.",
      it: "Acido naturale dalla fermentazione (yogurt, sottaceti). Autorizzato nell'UE senza limite rigoroso e considerato sicuro dall'EFSA; permesso nel mondo.",
      es: "Ácido natural de la fermentación (yogur, encurtidos). Autorizado en la UE sin límite estricto y considerado seguro por la EFSA; permitido en el mundo.",
    },
  },
  e280: {
    level: "safe",
    name: { ro: "Acid propionic", en: "Propionic acid", fr: "Acide propionique", it: "Acido propionico", es: "Ácido propiónico" },
    use: { ro: "conservant", en: "preservative", fr: "conservateur", it: "conservante", es: "conservante" },
    desc: {
      ro: "Conservant în pâine și produse de panificație, împotriva mucegaiului. Autorizat în UE și considerat sigur de EFSA în limitele stabilite; permis mondial.",
      en: "Preservative in bread and baked goods, against mold. Authorized in the EU and considered safe by EFSA within set limits; permitted worldwide.",
      fr: "Conservateur dans le pain et la boulangerie, contre les moisissures. Autorisé dans l'UE et jugé sûr par l'EFSA dans les limites fixées ; permis dans le monde.",
      it: "Conservante nel pane e nei prodotti da forno, contro la muffa. Autorizzato nell'UE e considerato sicuro dall'EFSA entro i limiti stabiliti; permesso nel mondo.",
      es: "Conservante en pan y productos de panadería, contra el moho. Autorizado en la UE y considerado seguro por la EFSA dentro de los límites fijados; permitido en el mundo.",
    },
  },
  e290: {
    level: "safe",
    name: { ro: "Dioxid de carbon", en: "Carbon dioxide", fr: "Dioxyde de carbone", it: "Anidride carbonica", es: "Dióxido de carbono" },
    use: { ro: "gaz de carbonatare", en: "carbonation gas", fr: "gaz de carbonatation", it: "gas di carbonatazione", es: "gas de carbonatación" },
    desc: {
      ro: "Gazul care face băuturile efervescente. Autorizat în UE fără limită strictă și considerat sigur de EFSA; permis mondial.",
      en: "The gas that makes drinks fizzy. Authorized in the EU without a strict limit and considered safe by EFSA; permitted worldwide.",
      fr: "Le gaz qui rend les boissons pétillantes. Autorisé dans l'UE sans limite stricte et jugé sûr par l'EFSA ; permis dans le monde.",
      it: "Il gas che rende le bevande frizzanti. Autorizzato nell'UE senza limite rigoroso e considerato sicuro dall'EFSA; permesso nel mondo.",
      es: "El gas que hace que las bebidas tengan gas. Autorizado en la UE sin límite estricto y considerado seguro por la EFSA; permitido en el mundo.",
    },
  },
  e296: {
    level: "safe",
    name: { ro: "Acid malic", en: "Malic acid", fr: "Acide malique", it: "Acido malico", es: "Ácido málico" },
    use: { ro: "corector aciditate", en: "acidity regulator", fr: "correcteur d'acidité", it: "correttore di acidità", es: "regulador de acidez" },
    desc: {
      ro: "Acid natural din mere, pentru gust acrișor. Autorizat în UE și considerat sigur de EFSA; permis mondial.",
      en: "Natural acid from apples, for tart taste. Authorized in the EU and considered safe by EFSA; permitted worldwide.",
      fr: "Acide naturel issu des pommes, pour un goût acidulé. Autorisé dans l'UE et jugé sûr par l'EFSA ; permis dans le monde.",
      it: "Acido naturale dalle mele, per un gusto aspro. Autorizzato nell'UE e considerato sicuro dall'EFSA; permesso nel mondo.",
      es: "Ácido natural de las manzanas, para sabor ácido. Autorizado en la UE y considerado seguro por la EFSA; permitido en el mundo.",
    },
  },
  e300: {
    level: "safe",
    name: { ro: "Acid ascorbic (vit. C)", en: "Ascorbic acid (vit. C)", fr: "Acide ascorbique (vit. C)", it: "Acido ascorbico (vit. C)", es: "Ácido ascórbico (vit. C)" },
    use: { ro: "antioxidant", en: "antioxidant", fr: "antioxydant", it: "antiossidante", es: "antioxidante" },
    desc: {
      ro: "Vitamina C, folosită ca antioxidant. Autorizată în UE fără limită strictă și considerată sigură de EFSA; permisă mondial. Chiar benefică.",
      en: "Vitamin C, used as an antioxidant. Authorized in the EU without a strict limit and considered safe by EFSA; permitted worldwide. Even beneficial.",
      fr: "Vitamine C, utilisée comme antioxydant. Autorisée dans l'UE sans limite stricte et jugée sûre par l'EFSA ; permise dans le monde. Voire bénéfique.",
      it: "Vitamina C, usata come antiossidante. Autorizzata nell'UE senza limite rigoroso e considerata sicura dall'EFSA; permessa nel mondo. Anzi benefica.",
      es: "Vitamina C, usada como antioxidante. Autorizada en la UE sin límite estricto y considerada segura por la EFSA; permitida en el mundo. Incluso beneficiosa.",
    },
  },
  e301: {
    level: "safe",
    name: { ro: "Ascorbat de sodiu", en: "Sodium ascorbate", fr: "Ascorbate de sodium", it: "Ascorbato di sodio", es: "Ascorbato de sodio" },
    use: { ro: "antioxidant", en: "antioxidant", fr: "antioxydant", it: "antiossidante", es: "antioxidante" },
    desc: {
      ro: "Formă a vitaminei C, antioxidant. Autorizată în UE și considerată sigură de EFSA; permisă mondial.",
      en: "Form of vitamin C, antioxidant. Authorized in the EU and considered safe by EFSA; permitted worldwide.",
      fr: "Forme de la vitamine C, antioxydant. Autorisée dans l'UE et jugée sûre par l'EFSA ; permise dans le monde.",
      it: "Forma della vitamina C, antiossidante. Autorizzata nell'UE e considerata sicura dall'EFSA; permessa nel mondo.",
      es: "Forma de la vitamina C, antioxidante. Autorizada en la UE y considerada segura por la EFSA; permitida en el mundo.",
    },
  },
  e306: {
    level: "safe",
    name: { ro: "Tocoferoli (vit. E)", en: "Tocopherols (vit. E)", fr: "Tocophérols (vit. E)", it: "Tocoferoli (vit. E)", es: "Tocoferoles (vit. E)" },
    use: { ro: "antioxidant", en: "antioxidant", fr: "antioxydant", it: "antiossidante", es: "antioxidante" },
    desc: {
      ro: "Vitamina E naturală, antioxidant. Autorizată în UE și considerată sigură de EFSA; permisă mondial. Benefică.",
      en: "Natural vitamin E, antioxidant. Authorized in the EU and considered safe by EFSA; permitted worldwide. Beneficial.",
      fr: "Vitamine E naturelle, antioxydant. Autorisée dans l'UE et jugée sûre par l'EFSA ; permise dans le monde. Bénéfique.",
      it: "Vitamina E naturale, antiossidante. Autorizzata nell'UE e considerata sicura dall'EFSA; permessa nel mondo. Benefica.",
      es: "Vitamina E natural, antioxidante. Autorizada en la UE y considerada segura por la EFSA; permitida en el mundo. Beneficiosa.",
    },
  },
  e322: {
    level: "safe",
    name: { ro: "Lecitine", en: "Lecithins", fr: "Lécithines", it: "Lecitine", es: "Lecitinas" },
    // Variante intalnite pe etichete (singular, alte limbi, "lecitina din soia").
    // Variants found on labels (singular, other languages, "soy lecithin").
    alt: [
      "lecitină", "lecitina", "lecithin", "lecithine", "lecithinen", "lecitinen",
      "lécithine", "lecytyna", "lecytyny", "лецитин", "лецитины", "soy lecithin",
      "lecitină din soia", "lecitina de soja", "lecitina di soia", "sojalecithine",
      "sojalecithin", "lécithine de soja", "sunflower lecithin",
    ],
    use: { ro: "emulsifiant", en: "emulsifier", fr: "émulsifiant", it: "emulsionante", es: "emulgente" },
    desc: {
      ro: "Emulsifiant natural (din soia sau floarea-soarelui). Autorizat în UE și considerat sigur de EFSA; permis mondial. Prezent natural în multe alimente. Dacă provine din soia, soia e alergen cu declarare obligatorie în UE.",
      en: "Natural emulsifier (from soy or sunflower). Authorized in the EU and considered safe by EFSA; permitted worldwide. Naturally present in many foods. If made from soy, soy is an allergen with mandatory labeling in the EU.",
      fr: "Émulsifiant naturel (issu du soja ou du tournesol). Autorisé dans l'UE et jugé sûr par l'EFSA ; permis dans le monde. Naturellement présent dans de nombreux aliments. S'il provient du soja, le soja est un allergène à étiquetage obligatoire dans l'UE.",
      it: "Emulsionante naturale (da soia o girasole). Autorizzato nell'UE e considerato sicuro dall'EFSA; permesso nel mondo. Naturalmente presente in molti alimenti. Se deriva dalla soia, la soia è un allergene con indicazione obbligatoria nell'UE.",
      es: "Emulgente natural (de soja o girasol). Autorizado en la UE y considerado seguro por la EFSA; permitido en el mundo. Presente de forma natural en muchos alimentos. Si procede de soja, la soja es un alérgeno de declaración obligatoria en la UE.",
    },
  },
  e325: {
    level: "safe",
    name: { ro: "Lactat de sodiu", en: "Sodium lactate", fr: "Lactate de sodium", it: "Lattato di sodio", es: "Lactato de sodio" },
    use: { ro: "corector aciditate", en: "acidity regulator", fr: "correcteur d'acidité", it: "correttore di acidità", es: "regulador de acidez" },
    desc: {
      ro: "Sare a acidului lactic, pentru aciditate și umiditate. Autorizat în UE și considerat sigur de EFSA; permis mondial.",
      en: "Salt of lactic acid, for acidity and moisture. Authorized in the EU and considered safe by EFSA; permitted worldwide.",
      fr: "Sel de l'acide lactique, pour l'acidité et l'humidité. Autorisé dans l'UE et jugé sûr par l'EFSA ; permis dans le monde.",
      it: "Sale dell'acido lattico, per acidità e umidità. Autorizzato nell'UE e considerato sicuro dall'EFSA; permesso nel mondo.",
      es: "Sal del ácido láctico, para acidez y humedad. Autorizado en la UE y considerado seguro por la EFSA; permitido en el mundo.",
    },
  },
  e330: {
    level: "safe",
    name: { ro: "Acid citric", en: "Citric acid", fr: "Acide citrique", it: "Acido citrico", es: "Ácido cítrico" },
    use: { ro: "corector aciditate", en: "acidity regulator", fr: "correcteur d'acidité", it: "correttore di acidità", es: "regulador de acidez" },
    desc: {
      ro: "Acid natural din citrice, pentru gust acru și conservare. Autorizat în UE fără limită strictă și considerat sigur de EFSA; permis mondial. Prezent natural în fructe.",
      en: "Natural acid from citrus, for sour taste and preservation. Authorized in the EU without a strict limit and considered safe by EFSA; permitted worldwide. Naturally present in fruit.",
      fr: "Acide naturel issu des agrumes, pour le goût acide et la conservation. Autorisé dans l'UE sans limite stricte et jugé sûr par l'EFSA ; permis dans le monde. Naturellement présent dans les fruits.",
      it: "Acido naturale dagli agrumi, per gusto aspro e conservazione. Autorizzato nell'UE senza limite rigoroso e considerato sicuro dall'EFSA; permesso nel mondo. Naturalmente presente nella frutta.",
      es: "Ácido natural de los cítricos, para sabor ácido y conservación. Autorizado en la UE sin límite estricto y considerado seguro por la EFSA; permitido en el mundo. Presente de forma natural en las frutas.",
    },
  },
  e331: {
    level: "safe",
    name: { ro: "Citrați de sodiu", en: "Sodium citrates", fr: "Citrates de sodium", it: "Citrati di sodio", es: "Citratos de sodio" },
    use: { ro: "corector aciditate", en: "acidity regulator", fr: "correcteur d'acidité", it: "correttore di acidità", es: "regulador de acidez" },
    desc: {
      ro: "Săruri ale acidului citric, pentru reglarea acidității. Autorizate în UE și considerate sigure de EFSA; permise mondial.",
      en: "Salts of citric acid, for acidity regulation. Authorized in the EU and considered safe by EFSA; permitted worldwide.",
      fr: "Sels de l'acide citrique, pour réguler l'acidité. Autorisés dans l'UE et jugés sûrs par l'EFSA ; permis dans le monde.",
      it: "Sali dell'acido citrico, per regolare l'acidità. Autorizzati nell'UE e considerati sicuri dall'EFSA; permessi nel mondo.",
      es: "Sales del ácido cítrico, para regular la acidez. Autorizados en la UE y considerados seguros por la EFSA; permitidos en el mundo.",
    },
  },
  e333: {
    level: "safe",
    name: { ro: "Citrați de calciu", en: "Calcium citrates", fr: "Citrates de calcium", it: "Citrati di calcio", es: "Citratos de calcio" },
    use: { ro: "corector aciditate", en: "acidity regulator", fr: "correcteur d'acidité", it: "correttore di acidità", es: "regulador de acidez" },
    desc: {
      ro: "Săruri de calciu ale acidului citric. Autorizate în UE și considerate sigure de EFSA; permise mondial. Aduc și calciu.",
      en: "Calcium salts of citric acid. Authorized in the EU and considered safe by EFSA; permitted worldwide. Also provide calcium.",
      fr: "Sels de calcium de l'acide citrique. Autorisés dans l'UE et jugés sûrs par l'EFSA ; permis dans le monde. Apportent aussi du calcium.",
      it: "Sali di calcio dell'acido citrico. Autorizzati nell'UE e considerati sicuri dall'EFSA; permessi nel mondo. Apportano anche calcio.",
      es: "Sales de calcio del ácido cítrico. Autorizados en la UE y considerados seguros por la EFSA; permitidos en el mundo. También aportan calcio.",
    },
  },
  e338: {
    level: "risk",
    name: { ro: "Acid fosforic", en: "Phosphoric acid", fr: "Acide phosphorique", it: "Acido fosforico", es: "Ácido fosfórico" },
    use: { ro: "acidifiant", en: "acidifier", fr: "acidifiant", it: "acidificante", es: "acidulante" },
    desc: {
      ro: "Acidifiant mai ales în băuturile cola. Autorizat în UE, dar în 2019 EFSA a stabilit pentru prima dată o doză zilnică maximă pentru fosfați (totali) din cauza riscului cardiovascular la consum mare. Consumul frecvent e asociat și cu eroziune dentară și scăderea densității osoase. Cola e principala sursă.",
      en: "Acidity regulator mainly in cola drinks. Authorized in the EU, but in 2019 EFSA set for the first time a maximum daily intake for (total) phosphates due to cardiovascular risk at high consumption. Frequent intake is also linked to dental erosion and reduced bone density. Cola is the main source.",
      fr: "Acidifiant surtout dans les colas. Autorisé dans l'UE, mais en 2019 l'EFSA a fixé pour la première fois une dose journalière maximale pour les phosphates (totaux) en raison du risque cardiovasculaire en cas de forte consommation. La consommation fréquente est aussi liée à l'érosion dentaire et à une baisse de la densité osseuse. Le cola en est la principale source.",
      it: "Acidificante soprattutto nelle bibite cola. Autorizzato nell'UE, ma nel 2019 l'EFSA ha fissato per la prima volta una dose giornaliera massima per i fosfati (totali) per via del rischio cardiovascolare con consumo elevato. Il consumo frequente è associato anche a erosione dentale e ridotta densità ossea. La cola è la fonte principale.",
      es: "Acidulante sobre todo en refrescos de cola. Autorizado en la UE, pero en 2019 la EFSA fijó por primera vez una ingesta diaria máxima para los fosfatos (totales) por el riesgo cardiovascular con consumo elevado. El consumo frecuente también se asocia con erosión dental y menor densidad ósea. La cola es la fuente principal.",
    },
  },
  e339: {
    level: "risk",
    name: { ro: "Fosfați de sodiu", en: "Sodium phosphates", fr: "Phosphates de sodium", it: "Fosfati di sodio", es: "Fosfatos de sodio" },
    use: { ro: "corector aciditate", en: "acidity regulator", fr: "correcteur d'acidité", it: "correttore di acidità", es: "regulador de acidez" },
    desc: {
      ro: "Aditivi cu fosfați. Autorizați în UE, dar EFSA a recomandat în 2019 limitarea aportului total de fosfați, asociat cu risc cardiovascular la consum mare. Moderație.",
      en: "Phosphate additives. Authorized in the EU, but in 2019 EFSA advised limiting total phosphate intake, linked to cardiovascular risk at high consumption. Moderation.",
      fr: "Additifs phosphatés. Autorisés dans l'UE, mais en 2019 l'EFSA a recommandé de limiter l'apport total en phosphates, associé à un risque cardiovasculaire en cas de forte consommation. Modération.",
      it: "Additivi fosfatici. Autorizzati nell'UE, ma nel 2019 l'EFSA ha raccomandato di limitare l'assunzione totale di fosfati, associata a rischio cardiovascolare con consumo elevato. Moderazione.",
      es: "Aditivos con fosfatos. Autorizados en la UE, pero en 2019 la EFSA recomendó limitar la ingesta total de fosfatos, asociada a riesgo cardiovascular con consumo elevado. Moderación.",
    },
  },
  e340: {
    level: "risk",
    name: { ro: "Fosfați de potasiu", en: "Potassium phosphates", fr: "Phosphates de potassium", it: "Fosfati di potassio", es: "Fosfatos de potasio" },
    use: { ro: "corector aciditate", en: "acidity regulator", fr: "correcteur d'acidité", it: "correttore di acidità", es: "regulador de acidez" },
    desc: {
      ro: "Aditivi cu fosfați. Autorizați în UE, dar EFSA a recomandat în 2019 limitarea aportului total de fosfați, asociat cu risc cardiovascular. Moderație.",
      en: "Phosphate additives. Authorized in the EU, but in 2019 EFSA advised limiting total phosphate intake, linked to cardiovascular risk. Moderation.",
      fr: "Additifs phosphatés. Autorisés dans l'UE, mais en 2019 l'EFSA a recommandé de limiter l'apport total en phosphates, associé à un risque cardiovasculaire. Modération.",
      it: "Additivi fosfatici. Autorizzati nell'UE, ma nel 2019 l'EFSA ha raccomandato di limitare l'assunzione totale di fosfati, associata a rischio cardiovascolare. Moderazione.",
      es: "Aditivos con fosfatos. Autorizados en la UE, pero en 2019 la EFSA recomendó limitar la ingesta total de fosfatos, asociada a riesgo cardiovascular. Moderación.",
    },
  },
  e375: {
    level: "safe",
    name: { ro: "Niacină (vit. B3)", en: "Niacin (vit. B3)", fr: "Niacine (vit. B3)", it: "Niacina (vit. B3)", es: "Niacina (vit. B3)" },
    use: { ro: "vitamină", en: "vitamin", fr: "vitamine", it: "vitamina", es: "vitamina" },
    desc: {
      ro: "Vitamina B3, adăugată ca nutrient. Autorizată în UE și considerată sigură de EFSA; permisă mondial.",
      en: "Vitamin B3, added as a nutrient. Authorized in the EU and considered safe by EFSA; permitted worldwide.",
      fr: "Vitamine B3, ajoutée comme nutriment. Autorisée dans l'UE et jugée sûre par l'EFSA ; permise dans le monde.",
      it: "Vitamina B3, aggiunta come nutriente. Autorizzata nell'UE e considerata sicura dall'EFSA; permessa nel mondo.",
      es: "Vitamina B3, añadida como nutriente. Autorizada en la UE y considerada segura por la EFSA; permitida en el mundo.",
    },
  },
  e385: {
    level: "moderate",
    name: { ro: "EDTA de calciu-disodiu", en: "Calcium disodium EDTA", fr: "EDTA calcique disodique", it: "EDTA di calcio disodico", es: "EDTA cálcico disódico" },
    use: { ro: "antioxidant", en: "antioxidant", fr: "antioxydant", it: "antiossidante", es: "antioxidante" },
    desc: {
      ro: "Agent de chelare care protejează culoarea și gustul. Autorizat în UE în limite stricte stabilite de EFSA; consum mare nerecomandat. Moderație.",
      en: "Chelating agent that protects color and flavor. Authorized in the EU within strict limits set by EFSA; high intake not advised. Moderation.",
      fr: "Agent chélateur qui protège la couleur et le goût. Autorisé dans l'UE dans des limites strictes fixées par l'EFSA ; consommation élevée déconseillée. Modération.",
      it: "Agente chelante che protegge colore e sapore. Autorizzato nell'UE entro limiti rigorosi fissati dall'EFSA; consumo elevato sconsigliato. Moderazione.",
      es: "Agente quelante que protege el color y el sabor. Autorizado en la UE dentro de límites estrictos fijados por la EFSA; no se aconseja consumo elevado. Moderación.",
    },
  },
  e406: {
    level: "safe",
    name: { ro: "Agar-agar", en: "Agar", fr: "Agar-agar", it: "Agar-agar", es: "Agar-agar" },
    use: { ro: "gelifiant", en: "gelling agent", fr: "gélifiant", it: "gelificante", es: "gelificante" },
    desc: {
      ro: "Gelifiant natural din alge. Autorizat în UE și considerat sigur de EFSA; permis mondial. Alternativă vegetală la gelatină.",
      en: "Natural gelling agent from seaweed. Authorized in the EU and considered safe by EFSA; permitted worldwide. Plant-based alternative to gelatin.",
      fr: "Gélifiant naturel issu d'algues. Autorisé dans l'UE et jugé sûr par l'EFSA ; permis dans le monde. Alternative végétale à la gélatine.",
      it: "Gelificante naturale dalle alghe. Autorizzato nell'UE e considerato sicuro dall'EFSA; permesso nel mondo. Alternativa vegetale alla gelatina.",
      es: "Gelificante natural de algas. Autorizado en la UE y considerado seguro por la EFSA; permitido en el mundo. Alternativa vegetal a la gelatina.",
    },
  },
  e407: {
    level: "moderate",
    name: { ro: "Caragenan", en: "Carrageenan", fr: "Carraghénane", it: "Carragenina", es: "Carragenano" },
    use: { ro: "gelifiant", en: "gelling agent", fr: "gélifiant", it: "gelificante", es: "gelificante" },
    desc: {
      ro: "Gelifiant din alge. Autorizat în UE, dar EFSA a cerut în 2018 date suplimentare, fiindcă studii pe animale sugerează posibilă inflamație intestinală la cantități mari. În UE e interzis în formulele pentru sugari. Moderație.",
      en: "Gelling agent from seaweed. Authorized in the EU, but in 2018 EFSA requested further data, as animal studies suggest possible gut inflammation at high amounts. In the EU it is banned in infant formula. Moderation.",
      fr: "Gélifiant issu d'algues. Autorisé dans l'UE, mais en 2018 l'EFSA a demandé des données supplémentaires, car des études animales suggèrent une possible inflammation intestinale à fortes doses. Dans l'UE, il est interdit dans les préparations pour nourrissons. Modération.",
      it: "Gelificante dalle alghe. Autorizzato nell'UE, ma nel 2018 l'EFSA ha richiesto dati aggiuntivi, poiché studi sugli animali suggeriscono possibile infiammazione intestinale a dosi elevate. Nell'UE è vietato nelle formule per lattanti. Moderazione.",
      es: "Gelificante de algas. Autorizado en la UE, pero en 2018 la EFSA pidió datos adicionales, ya que estudios en animales sugieren posible inflamación intestinal a dosis altas. En la UE está prohibido en las fórmulas para lactantes. Moderación.",
    },
  },
  e410: {
    level: "safe",
    name: { ro: "Gumă de carruba", en: "Locust bean gum", fr: "Gomme de caroube", it: "Farina di semi di carrube", es: "Goma garrofín" },
    use: { ro: "stabilizator", en: "stabilizer", fr: "stabilisant", it: "stabilizzante", es: "estabilizante" },
    desc: {
      ro: "Stabilizator natural din semințe de roșcove. Autorizat în UE și considerat sigur de EFSA; permis mondial. Fibră naturală.",
      en: "Natural stabilizer from carob seeds. Authorized in the EU and considered safe by EFSA; permitted worldwide. A natural fiber.",
      fr: "Stabilisant naturel issu des graines de caroube. Autorisé dans l'UE et jugé sûr par l'EFSA ; permis dans le monde. Fibre naturelle.",
      it: "Stabilizzante naturale dai semi di carruba. Autorizzato nell'UE e considerato sicuro dall'EFSA; permesso nel mondo. Fibra naturale.",
      es: "Estabilizante natural de semillas de algarroba. Autorizado en la UE y considerado seguro por la EFSA; permitido en el mundo. Fibra natural.",
    },
  },
  e412: {
    level: "safe",
    name: { ro: "Gumă guar", en: "Guar gum", fr: "Gomme de guar", it: "Gomma di guar", es: "Goma guar" },
    use: { ro: "stabilizator", en: "stabilizer", fr: "stabilisant", it: "stabilizzante", es: "estabilizante" },
    desc: {
      ro: "Stabilizator natural din semințe de guar. Autorizat în UE și considerat sigur de EFSA; permis mondial. În cantități mari poate avea efect digestiv. Fibră naturală.",
      en: "Natural stabilizer from guar seeds. Authorized in the EU and considered safe by EFSA; permitted worldwide. In large amounts may have a digestive effect. A natural fiber.",
      fr: "Stabilisant naturel issu des graines de guar. Autorisé dans l'UE et jugé sûr par l'EFSA ; permis dans le monde. À fortes doses, effet digestif possible. Fibre naturelle.",
      it: "Stabilizzante naturale dai semi di guar. Autorizzato nell'UE e considerato sicuro dall'EFSA; permesso nel mondo. In grandi quantità può avere un effetto digestivo. Fibra naturale.",
      es: "Estabilizante natural de semillas de guar. Autorizado en la UE y considerado seguro por la EFSA; permitido en el mundo. En grandes cantidades puede tener efecto digestivo. Fibra natural.",
    },
  },
  e414: {
    level: "safe",
    name: { ro: "Gumă arabică", en: "Gum arabic", fr: "Gomme arabique", it: "Gomma arabica", es: "Goma arábiga" },
    use: { ro: "stabilizator", en: "stabilizer", fr: "stabilisant", it: "stabilizzante", es: "estabilizante" },
    desc: {
      ro: "Stabilizator natural din arborele de acacia. Autorizat în UE și considerat sigur de EFSA; permis mondial. Folosit de secole.",
      en: "Natural stabilizer from the acacia tree. Authorized in the EU and considered safe by EFSA; permitted worldwide. Used for centuries.",
      fr: "Stabilisant naturel issu de l'acacia. Autorisé dans l'UE et jugé sûr par l'EFSA ; permis dans le monde. Utilisé depuis des siècles.",
      it: "Stabilizzante naturale dall'albero di acacia. Autorizzato nell'UE e considerato sicuro dall'EFSA; permesso nel mondo. Usato da secoli.",
      es: "Estabilizante natural del árbol de acacia. Autorizado en la UE y considerado seguro por la EFSA; permitido en el mundo. Usado durante siglos.",
    },
  },
  e415: {
    level: "moderate",
    name: { ro: "Gumă xantan", en: "Xanthan gum", fr: "Gomme xanthane", it: "Gomma di xantano", es: "Goma xantana" },
    use: { ro: "stabilizator", en: "stabilizer", fr: "stabilisant", it: "stabilizzante", es: "estabilizante" },
    desc: {
      ro: "Stabilizator obținut prin fermentație. Autorizat în UE și considerat sigur de EFSA la nivelurile uzuale. Totuși, în cantități mari poate provoca efecte digestive (balonare, efect laxativ) la persoanele sensibile, motiv pentru care se recomandă moderație.",
      en: "Stabilizer made by fermentation. Authorized in the EU and considered safe by EFSA at usual levels. However, in large amounts it may cause digestive effects (bloating, laxative effect) in sensitive people, so moderation is advised.",
      fr: "Stabilisant obtenu par fermentation. Autorisé dans l'UE et jugé sûr par l'EFSA aux niveaux habituels. Cependant, en grande quantité, il peut provoquer des effets digestifs (ballonnements, effet laxatif) chez les personnes sensibles ; modération conseillée.",
      it: "Stabilizzante ottenuto per fermentazione. Autorizzato nell'UE e considerato sicuro dall'EFSA ai livelli abituali. Tuttavia, in grandi quantità può causare effetti digestivi (gonfiore, effetto lassativo) nelle persone sensibili; si consiglia moderazione.",
      es: "Estabilizante obtenido por fermentación. Autorizado en la UE y considerado seguro por la EFSA a niveles habituales. Sin embargo, en grandes cantidades puede causar efectos digestivos (hinchazón, efecto laxante) en personas sensibles; se aconseja moderación.",
    },
  },
  e420: {
    level: "moderate",
    name: { ro: "Sorbitol", en: "Sorbitol", fr: "Sorbitol", it: "Sorbitolo", es: "Sorbitol" },
    use: { ro: "îndulcitor", en: "sweetener", fr: "édulcorant", it: "dolcificante", es: "edulcorante" },
    desc: {
      ro: "Îndulcitor cu mai puține calorii. Autorizat în UE și considerat sigur de EFSA, dar UE cere mențiunea „consumul excesiv poate avea efecte laxative\" pe produsele cu peste 10% polioli. Moderație.",
      en: "Lower-calorie sweetener. Authorized in the EU and considered safe by EFSA, but the EU requires the statement \"excessive consumption may produce laxative effects\" on products with over 10% polyols. Moderation.",
      fr: "Édulcorant moins calorique. Autorisé dans l'UE et jugé sûr par l'EFSA, mais l'UE exige la mention « une consommation excessive peut avoir des effets laxatifs » sur les produits contenant plus de 10 % de polyols. Modération.",
      it: "Dolcificante a minor contenuto calorico. Autorizzato nell'UE e considerato sicuro dall'EFSA, ma l'UE richiede la dicitura \"un consumo eccessivo può avere effetti lassativi\" sui prodotti con oltre il 10% di polioli. Moderazione.",
      es: "Edulcorante con menos calorías. Autorizado en la UE y considerado seguro por la EFSA, pero la UE exige la mención \"un consumo excesivo puede tener efectos laxantes\" en productos con más del 10% de polioles. Moderación.",
    },
  },
  e422: {
    level: "safe",
    name: { ro: "Glicerol (glicerină)", en: "Glycerol (glycerin)", fr: "Glycérol (glycérine)", it: "Glicerolo (glicerina)", es: "Glicerol (glicerina)" },
    use: { ro: "umectant", en: "humectant", fr: "humectant", it: "umettante", es: "humectante" },
    desc: {
      ro: "Menține umiditatea produselor. Autorizat în UE și considerat sigur de EFSA; permis mondial.",
      en: "Keeps products moist. Authorized in the EU and considered safe by EFSA; permitted worldwide.",
      fr: "Maintient l'humidité des produits. Autorisé dans l'UE et jugé sûr par l'EFSA ; permis dans le monde.",
      it: "Mantiene l'umidità dei prodotti. Autorizzato nell'UE e considerato sicuro dall'EFSA; permesso nel mondo.",
      es: "Mantiene la humedad de los productos. Autorizado en la UE y considerado seguro por la EFSA; permitido en el mundo.",
    },
  },
  e440: {
    level: "safe",
    name: { ro: "Pectină", en: "Pectin", fr: "Pectine", it: "Pectina", es: "Pectina" },
    use: { ro: "gelifiant", en: "gelling agent", fr: "gélifiant", it: "gelificante", es: "gelificante" },
    desc: {
      ro: "Gelifiant natural din fructe, folosit la gemuri. Autorizat în UE fără limită strictă și considerat sigur de EFSA; permis mondial. Fibră naturală.",
      en: "Natural gelling agent from fruit, used in jams. Authorized in the EU without a strict limit and considered safe by EFSA; permitted worldwide. A natural fiber.",
      fr: "Gélifiant naturel issu des fruits, utilisé dans les confitures. Autorisé dans l'UE sans limite stricte et jugé sûr par l'EFSA ; permis dans le monde. Fibre naturelle.",
      it: "Gelificante naturale dalla frutta, usato nelle marmellate. Autorizzato nell'UE senza limite rigoroso e considerato sicuro dall'EFSA; permesso nel mondo. Fibra naturale.",
      es: "Gelificante natural de la fruta, usado en mermeladas. Autorizado en la UE sin límite estricto y considerado seguro por la EFSA; permitido en el mundo. Fibra natural.",
    },
  },
  e450: {
    level: "risk",
    name: { ro: "Difosfați", en: "Diphosphates", fr: "Diphosphates", it: "Difosfati", es: "Difosfatos" },
    use: { ro: "afânător", en: "raising agent", fr: "poudre à lever", it: "agente lievitante", es: "gasificante" },
    desc: {
      ro: "Aditivi cu fosfați, în produse de panificație și mezeluri. Autorizați în UE, dar EFSA a recomandat în 2019 limitarea aportului total de fosfați (risc cardiovascular). Moderație.",
      en: "Phosphate additives, in baked goods and processed meats. Authorized in the EU, but in 2019 EFSA advised limiting total phosphate intake (cardiovascular risk). Moderation.",
      fr: "Additifs phosphatés, dans la boulangerie et les charcuteries. Autorisés dans l'UE, mais en 2019 l'EFSA a recommandé de limiter l'apport total en phosphates (risque cardiovasculaire). Modération.",
      it: "Additivi fosfatici, in prodotti da forno e salumi. Autorizzati nell'UE, ma nel 2019 l'EFSA ha raccomandato di limitare l'assunzione totale di fosfati (rischio cardiovascolare). Moderazione.",
      es: "Aditivos con fosfatos, en panadería y embutidos. Autorizados en la UE, pero en 2019 la EFSA recomendó limitar la ingesta total de fosfatos (riesgo cardiovascular). Moderación.",
    },
  },
  e466: {
    level: "moderate",
    name: { ro: "Carboximetilceluloză (CMC)", en: "Carboxymethyl cellulose (CMC)", fr: "Carboxyméthylcellulose (CMC)", it: "Carbossimetilcellulosa (CMC)", es: "Carboximetilcelulosa (CMC)" },
    use: { ro: "stabilizator", en: "stabilizer", fr: "stabilisant", it: "stabilizzante", es: "estabilizante" },
    desc: {
      ro: "Stabilizator și agent de îngroșare. Autorizat în UE și considerat sigur de EFSA, dar studii recente examinează efectul emulsifianților asupra florei intestinale. Moderație.",
      en: "Stabilizer and thickener. Authorized in the EU and considered safe by EFSA, but recent studies examine emulsifiers' effect on gut flora. Moderation.",
      fr: "Stabilisant et épaississant. Autorisé dans l'UE et jugé sûr par l'EFSA, mais des études récentes examinent l'effet des émulsifiants sur la flore intestinale. Modération.",
      it: "Stabilizzante e addensante. Autorizzato nell'UE e considerato sicuro dall'EFSA, ma studi recenti esaminano l'effetto degli emulsionanti sulla flora intestinale. Moderazione.",
      es: "Estabilizante y espesante. Autorizado en la UE y considerado seguro por la EFSA, pero estudios recientes examinan el efecto de los emulgentes sobre la flora intestinal. Moderación.",
    },
  },
  e471: {
    level: "moderate",
    name: { ro: "Mono- și digliceride", en: "Mono- and diglycerides", fr: "Mono- et diglycérides", it: "Mono- e digliceridi", es: "Mono- y diglicéridos" },
    use: { ro: "emulsifiant", en: "emulsifier", fr: "émulsifiant", it: "emulsionante", es: "emulgente" },
    desc: {
      ro: "Emulsifiant din grăsimi. Autorizat în UE fără limită strictă și larg folosit. Poate conține grăsimi trans în urme. Cercetări recente studiază efectul emulsifianților asupra florei intestinale. Moderație.",
      en: "Fat-based emulsifier. Authorized in the EU without a strict limit and widely used. May contain trace trans fats. Recent research studies emulsifiers' effect on gut flora. Moderation.",
      fr: "Émulsifiant à base de graisses. Autorisé dans l'UE sans limite stricte et largement utilisé. Peut contenir des traces de graisses trans. Des recherches récentes étudient l'effet des émulsifiants sur la flore intestinale. Modération.",
      it: "Emulsionante a base di grassi. Autorizzato nell'UE senza limite rigoroso e ampiamente usato. Può contenere tracce di grassi trans. Ricerche recenti studiano l'effetto degli emulsionanti sulla flora intestinale. Moderazione.",
      es: "Emulgente a base de grasas. Autorizado en la UE sin límite estricto y muy usado. Puede contener trazas de grasas trans. Investigaciones recientes estudian el efecto de los emulgentes sobre la flora intestinal. Moderación.",
    },
  },
  e472e: {
    level: "moderate",
    name: { ro: "Esteri ai mono-digliceridelor", en: "Mono-/diglyceride esters", fr: "Esters de mono-/diglycérides", it: "Esteri di mono-/digliceridi", es: "Ésteres de mono-/diglicéridos" },
    use: { ro: "emulsifiant", en: "emulsifier", fr: "émulsifiant", it: "emulsionante", es: "emulgente" },
    desc: {
      ro: "Emulsifiant frecvent în produse de panificație. Autorizat în UE și considerat sigur de EFSA. Moderație, ca la ceilalți emulsifianți.",
      en: "Emulsifier common in baked goods. Authorized in the EU and considered safe by EFSA. Moderation, like other emulsifiers.",
      fr: "Émulsifiant fréquent en boulangerie. Autorisé dans l'UE et jugé sûr par l'EFSA. Modération, comme les autres émulsifiants.",
      it: "Emulsionante comune nei prodotti da forno. Autorizzato nell'UE e considerato sicuro dall'EFSA. Moderazione, come gli altri emulsionanti.",
      es: "Emulgente común en productos de panadería. Autorizado en la UE y considerado seguro por la EFSA. Moderación, como otros emulgentes.",
    },
  },
  e476: {
    level: "moderate",
    name: { ro: "Poliricinoleat de poliglicerol", en: "Polyglycerol polyricinoleate", fr: "Polyricinoléate de polyglycérol", it: "Poliricinoleato di poliglicerolo", es: "Polirricinoleato de poliglicerol" },
    use: { ro: "emulsifiant", en: "emulsifier", fr: "émulsifiant", it: "emulsionante", es: "emulgente" },
    desc: {
      ro: "Emulsifiant frecvent în ciocolată. Autorizat în UE în limite stabilite de EFSA. Moderație.",
      en: "Emulsifier common in chocolate. Authorized in the EU within limits set by EFSA. Moderation.",
      fr: "Émulsifiant fréquent dans le chocolat. Autorisé dans l'UE dans les limites fixées par l'EFSA. Modération.",
      it: "Emulsionante comune nel cioccolato. Autorizzato nell'UE entro i limiti fissati dall'EFSA. Moderazione.",
      es: "Emulgente común en el chocolate. Autorizado en la UE dentro de los límites fijados por la EFSA. Moderación.",
    },
  },
  e500: {
    level: "safe",
    name: { ro: "Bicarbonat de sodiu", en: "Sodium bicarbonate", fr: "Bicarbonate de sodium", it: "Bicarbonato di sodio", es: "Bicarbonato de sodio" },
    // Variante intalnite pe etichete (plural, alte limbi, denumiri uzuale).
    // Variants found on labels (plural, other languages, common names).
    alt: [
      "carbonat de sodiu", "carbonați de sodiu", "sodium carbonates", "sodium carbonate",
      "natriumcarbonaat", "natriumcarbonaten", "natriumcarbonate", "natriumkarbonat",
      "carbonates de sodium", "carbonate de sodium", "bicarbonate de soude",
      "carbonati di sodio", "carbonato di sodio", "carbonatos de sodio", "carbonato de sodio",
      "węglany sodu", "węglan sodu", "карбонат натрия", "карбонаты натрия", "baking soda",
    ],
    use: { ro: "afânător", en: "raising agent", fr: "poudre à lever", it: "agente lievitante", es: "gasificante" },
    desc: {
      ro: "Bicarbonatul obișnuit, pentru creșterea aluatului. Autorizat în UE fără limită strictă și considerat sigur de EFSA; permis mondial.",
      en: "Ordinary baking soda, a raising agent. Authorized in the EU without a strict limit and considered safe by EFSA; permitted worldwide.",
      fr: "Le bicarbonate ordinaire, pour faire lever la pâte. Autorisé dans l'UE sans limite stricte et jugé sûr par l'EFSA ; permis dans le monde.",
      it: "Il comune bicarbonato, per far lievitare l'impasto. Autorizzato nell'UE senza limite rigoroso e considerato sicuro dall'EFSA; permesso nel mondo.",
      es: "El bicarbonato común, para que suba la masa. Autorizado en la UE sin límite estricto y considerado seguro por la EFSA; permitido en el mundo.",
    },
  },
  e503: {
    level: "safe",
    name: { ro: "Carbonat de amoniu", en: "Ammonium carbonate", fr: "Carbonate d'ammonium", it: "Carbonato di ammonio", es: "Carbonato de amonio" },
    // Variante intalnite pe etichete (plural, alte limbi, denumiri uzuale).
    // Variants found on labels (plural, other languages, common names).
    alt: [
      "carbonați de amoniu", "bicarbonat de amoniu", "ammonium carbonates", "ammonium bicarbonate",
      "ammoniumcarbonaat", "ammoniumcarbonaten", "ammoniumcarbonate", "ammoniumkarbonat",
      "hirschhornsalz", "carbonates d'ammonium", "carbonati di ammonio", "carbonatos de amonio",
      "węglany amonu", "węglan amonu", "карбонат аммония", "карбонаты аммония", "amoniucarbonat",
    ],
    use: { ro: "afânător", en: "raising agent", fr: "poudre à lever", it: "agente lievitante", es: "gasificante" },
    desc: {
      ro: "Afânător tradițional pentru biscuiți. Autorizat în UE și considerat sigur de EFSA; permis mondial.",
      en: "Traditional raising agent for biscuits. Authorized in the EU and considered safe by EFSA; permitted worldwide.",
      fr: "Poudre à lever traditionnelle pour les biscuits. Autorisé dans l'UE et jugé sûr par l'EFSA ; permis dans le monde.",
      it: "Agente lievitante tradizionale per i biscotti. Autorizzato nell'UE e considerato sicuro dall'EFSA; permesso nel mondo.",
      es: "Gasificante tradicional para galletas. Autorizado en la UE y considerado seguro por la EFSA; permitido en el mundo.",
    },
  },
  e509: {
    level: "safe",
    name: { ro: "Clorură de calciu", en: "Calcium chloride", fr: "Chlorure de calcium", it: "Cloruro di calcio", es: "Cloruro de calcio" },
    use: { ro: "agent de fermitate", en: "firming agent", fr: "agent de fermeté", it: "agente rassodante", es: "endurecedor" },
    desc: {
      ro: "Menține fermitatea legumelor și fructelor conservate. Autorizat în UE și considerat sigur de EFSA; permis mondial.",
      en: "Keeps canned vegetables and fruit firm. Authorized in the EU and considered safe by EFSA; permitted worldwide.",
      fr: "Maintient la fermeté des légumes et fruits en conserve. Autorisé dans l'UE et jugé sûr par l'EFSA ; permis dans le monde.",
      it: "Mantiene la consistenza di verdure e frutta in conserva. Autorizzato nell'UE e considerato sicuro dall'EFSA; permesso nel mondo.",
      es: "Mantiene la firmeza de verduras y frutas en conserva. Autorizado en la UE y considerado seguro por la EFSA; permitido en el mundo.",
    },
  },
  e575: {
    level: "safe",
    name: { ro: "Gluconolactonă", en: "Glucono-delta-lactone", fr: "Glucono-delta-lactone", it: "Glucono-delta-lattone", es: "Glucono-delta-lactona" },
    use: { ro: "corector aciditate", en: "acidity regulator", fr: "correcteur d'acidité", it: "correttore di acidità", es: "regulador de acidez" },
    desc: {
      ro: "Reglează aciditatea, în tofu și mezeluri. Autorizat în UE și considerat sigur de EFSA; permis mondial.",
      en: "Regulates acidity, in tofu and cured meats. Authorized in the EU and considered safe by EFSA; permitted worldwide.",
      fr: "Régule l'acidité, dans le tofu et les charcuteries. Autorisé dans l'UE et jugé sûr par l'EFSA ; permis dans le monde.",
      it: "Regola l'acidità, nel tofu e nei salumi. Autorizzato nell'UE e considerato sicuro dall'EFSA; permesso nel mondo.",
      es: "Regula la acidez, en el tofu y los embutidos. Autorizado en la UE y considerado seguro por la EFSA; permitido en el mundo.",
    },
  },
  e620: {
    level: "moderate",
    name: { ro: "Acid glutamic", en: "Glutamic acid", fr: "Acide glutamique", it: "Acido glutammico", es: "Ácido glutámico" },
    use: { ro: "potențiator de gust", en: "flavor enhancer", fr: "exhausteur de goût", it: "esaltatore di sapidità", es: "potenciador del sabor" },
    desc: {
      ro: "Potențiator de gust, înrudit cu MSG. Autorizat în UE, dar în 2017 EFSA a stabilit pentru prima dată o doză zilnică de grup pentru glutamați, fiindcă expunerea poate depăși nivelul sigur la unele categorii. Unele persoane raportează sensibilitate. Moderație.",
      en: "Flavor enhancer, related to MSG. Authorized in the EU, but in 2017 EFSA set for the first time a group daily intake for glutamates, as exposure can exceed the safe level in some groups. Some report sensitivity. Moderation.",
      fr: "Exhausteur de goût, apparenté au MSG. Autorisé dans l'UE, mais en 2017 l'EFSA a fixé pour la première fois une dose journalière de groupe pour les glutamates, car l'exposition peut dépasser le niveau sûr dans certains groupes. Certaines personnes signalent une sensibilité. Modération.",
      it: "Esaltatore di sapidità, affine al MSG. Autorizzato nell'UE, ma nel 2017 l'EFSA ha fissato per la prima volta una dose giornaliera di gruppo per i glutammati, poiché l'esposizione può superare il livello sicuro in alcuni gruppi. Alcuni riferiscono sensibilità. Moderazione.",
      es: "Potenciador del sabor, emparentado con el MSG. Autorizado en la UE, pero en 2017 la EFSA fijó por primera vez una ingesta diaria de grupo para los glutamatos, ya que la exposición puede superar el nivel seguro en algunos grupos. Algunas personas refieren sensibilidad. Moderación.",
    },
  },
  e621: {
    level: "moderate",
    name: { ro: "Glutamat monosodic (MSG)", en: "Monosodium glutamate (MSG)", fr: "Glutamate monosodique (MSG)", it: "Glutammato monosodico (MSG)", es: "Glutamato monosódico (MSG)" },
    use: { ro: "potențiator de gust", en: "flavor enhancer", fr: "exhausteur de goût", it: "esaltatore di sapidità", es: "potenciador del sabor" },
    desc: {
      ro: "Potențiator de gust. Autorizat în UE, dar în 2017 EFSA a stabilit o doză zilnică de grup pentru glutamați (30 mg/kg corp), constatând că expunerea o poate depăși la unele categorii. Unele persoane raportează sensibilitate (dureri de cap). Moderație.",
      en: "Flavor enhancer. Authorized in the EU, but in 2017 EFSA set a group daily intake for glutamates (30 mg/kg body weight), finding exposure can exceed it in some groups. Some report sensitivity (headaches). Moderation.",
      fr: "Exhausteur de goût. Autorisé dans l'UE, mais en 2017 l'EFSA a fixé une dose journalière de groupe pour les glutamates (30 mg/kg de poids corporel), constatant que l'exposition peut la dépasser dans certains groupes. Certaines personnes signalent une sensibilité (maux de tête). Modération.",
      it: "Esaltatore di sapidità. Autorizzato nell'UE, ma nel 2017 l'EFSA ha fissato una dose giornaliera di gruppo per i glutammati (30 mg/kg di peso corporeo), rilevando che l'esposizione può superarla in alcuni gruppi. Alcuni riferiscono sensibilità (mal di testa). Moderazione.",
      es: "Potenciador del sabor. Autorizado en la UE, pero en 2017 la EFSA fijó una ingesta diaria de grupo para los glutamatos (30 mg/kg de peso corporal), constatando que la exposición puede superarla en algunos grupos. Algunas personas refieren sensibilidad (dolores de cabeza). Moderación.",
    },
  },
  e627: {
    level: "moderate",
    name: { ro: "Guanilat disodic", en: "Disodium guanylate", fr: "Guanylate disodique", it: "Guanilato disodico", es: "Guanilato disódico" },
    use: { ro: "potențiator de gust", en: "flavor enhancer", fr: "exhausteur de goût", it: "esaltatore di sapidità", es: "potenciador del sabor" },
    desc: {
      ro: "Potențiator de gust, des combinat cu MSG. Autorizat în UE. Persoanele sensibile la purine (gută) ar trebui să fie prudente. Moderație.",
      en: "Flavor enhancer, often combined with MSG. Authorized in the EU. People sensitive to purines (gout) should be cautious. Moderation.",
      fr: "Exhausteur de goût, souvent associé au MSG. Autorisé dans l'UE. Les personnes sensibles aux purines (goutte) doivent être prudentes. Modération.",
      it: "Esaltatore di sapidità, spesso associato al MSG. Autorizzato nell'UE. Chi è sensibile alle purine (gotta) dovrebbe fare attenzione. Moderazione.",
      es: "Potenciador del sabor, a menudo combinado con MSG. Autorizado en la UE. Las personas sensibles a las purinas (gota) deben tener precaución. Moderación.",
    },
  },
  e631: {
    level: "moderate",
    name: { ro: "Inozinat disodic", en: "Disodium inosinate", fr: "Inosinate disodique", it: "Inosinato disodico", es: "Inosinato disódico" },
    use: { ro: "potențiator de gust", en: "flavor enhancer", fr: "exhausteur de goût", it: "esaltatore di sapidità", es: "potenciador del sabor" },
    desc: {
      ro: "Potențiator de gust, frecvent combinat cu MSG. Autorizat în UE. Prudență la persoanele cu gută. Moderație.",
      en: "Flavor enhancer, often combined with MSG. Authorized in the EU. Caution for people with gout. Moderation.",
      fr: "Exhausteur de goût, souvent associé au MSG. Autorisé dans l'UE. Prudence chez les personnes atteintes de goutte. Modération.",
      it: "Esaltatore di sapidità, spesso associato al MSG. Autorizzato nell'UE. Prudenza per chi soffre di gotta. Moderazione.",
      es: "Potenciador del sabor, a menudo combinado con MSG. Autorizado en la UE. Precaución en personas con gota. Moderación.",
    },
  },
  e635: {
    level: "moderate",
    name: { ro: "5'-ribonucleotide disodice", en: "Disodium 5'-ribonucleotides", fr: "Ribonucléotides disodiques", it: "Ribonucleotidi disodici", es: "Ribonucleótidos disódicos" },
    use: { ro: "potențiator de gust", en: "flavor enhancer", fr: "exhausteur de goût", it: "esaltatore di sapidità", es: "potenciador del sabor" },
    desc: {
      ro: "Amestec de potențiatori de gust. Autorizat în UE. Prudență la persoanele cu gută. Moderație.",
      en: "Blend of flavor enhancers. Authorized in the EU. Caution for people with gout. Moderation.",
      fr: "Mélange d'exhausteurs de goût. Autorisé dans l'UE. Prudence chez les personnes atteintes de goutte. Modération.",
      it: "Miscela di esaltatori di sapidità. Autorizzato nell'UE. Prudenza per chi soffre di gotta. Moderazione.",
      es: "Mezcla de potenciadores del sabor. Autorizado en la UE. Precaución en personas con gota. Moderación.",
    },
  },
  e640: {
    level: "safe",
    name: { ro: "Glicină", en: "Glycine", fr: "Glycine", it: "Glicina", es: "Glicina" },
    use: { ro: "potențiator de gust", en: "flavor enhancer", fr: "exhausteur de goût", it: "esaltatore di sapidità", es: "potenciador del sabor" },
    desc: {
      ro: "Aminoacid folosit ca potențiator de gust. Autorizat în UE și considerat sigur de EFSA; permis mondial.",
      en: "Amino acid used as a flavor enhancer. Authorized in the EU and considered safe by EFSA; permitted worldwide.",
      fr: "Acide aminé utilisé comme exhausteur de goût. Autorisé dans l'UE et jugé sûr par l'EFSA ; permis dans le monde.",
      it: "Amminoacido usato come esaltatore di sapidità. Autorizzato nell'UE e considerato sicuro dall'EFSA; permesso nel mondo.",
      es: "Aminoácido usado como potenciador del sabor. Autorizado en la UE y considerado seguro por la EFSA; permitido en el mundo.",
    },
  },
  e901: {
    level: "safe",
    name: { ro: "Ceară de albine", en: "Beeswax", fr: "Cire d'abeille", it: "Cera d'api", es: "Cera de abejas" },
    use: { ro: "agent de glazurare", en: "glazing agent", fr: "agent d'enrobage", it: "agente di rivestimento", es: "agente de recubrimiento" },
    desc: {
      ro: "Ceară naturală pentru luciu (dulciuri, fructe). Autorizată în UE și considerată sigură de EFSA; permisă mondial.",
      en: "Natural wax for shine (candy, fruit). Authorized in the EU and considered safe by EFSA; permitted worldwide.",
      fr: "Cire naturelle pour le brillant (bonbons, fruits). Autorisée dans l'UE et jugée sûre par l'EFSA ; permise dans le monde.",
      it: "Cera naturale per la lucentezza (dolciumi, frutta). Autorizzata nell'UE e considerata sicura dall'EFSA; permessa nel mondo.",
      es: "Cera natural para dar brillo (dulces, frutas). Autorizada en la UE y considerada segura por la EFSA; permitida en el mundo.",
    },
  },
  e903: {
    level: "moderate",
    name: { ro: "Ceară de carnauba", en: "Carnauba wax", fr: "Cire de carnauba", it: "Cera carnauba", es: "Cera de carnauba" },
    use: { ro: "agent de glazurare", en: "glazing agent", fr: "agent d'enrobage", it: "agente di rivestimento", es: "agente de recubrimiento" },
    desc: {
      ro: "Ceară vegetală pentru luciu. Autorizată în UE în limite stabilite de EFSA. Moderație.",
      en: "Plant wax for shine. Authorized in the EU within limits set by EFSA. Moderation.",
      fr: "Cire végétale pour le brillant. Autorisée dans l'UE dans les limites fixées par l'EFSA. Modération.",
      it: "Cera vegetale per la lucentezza. Autorizzata nell'UE entro i limiti fissati dall'EFSA. Moderazione.",
      es: "Cera vegetal para dar brillo. Autorizada en la UE dentro de los límites fijados por la EFSA. Moderación.",
    },
  },
  e950: {
    level: "moderate",
    name: { ro: "Acesulfam K", en: "Acesulfame K", fr: "Acésulfame K", it: "Acesulfame K", es: "Acesulfamo K" },
    use: { ro: "îndulcitor", en: "sweetener", fr: "édulcorant", it: "dolcificante", es: "edulcorante" },
    desc: {
      ro: "Îndulcitor artificial, des combinat cu aspartam. Autorizat în UE și considerat sigur de EFSA în limita zilnică stabilită; permis mondial. EFSA reevaluează sarea aspartam-acesulfam (E962). Moderație.",
      en: "Artificial sweetener, often combined with aspartame. Authorized in the EU and considered safe by EFSA within the set daily limit; permitted worldwide. EFSA is re-evaluating the aspartame-acesulfame salt (E962). Moderation.",
      fr: "Édulcorant artificiel, souvent associé à l'aspartame. Autorisé dans l'UE et jugé sûr par l'EFSA dans la limite journalière fixée ; permis dans le monde. L'EFSA réévalue le sel aspartame-acésulfame (E962). Modération.",
      it: "Dolcificante artificiale, spesso combinato con l'aspartame. Autorizzato nell'UE e considerato sicuro dall'EFSA entro il limite giornaliero stabilito; permesso nel mondo. L'EFSA sta rivalutando il sale aspartame-acesulfame (E962). Moderazione.",
      es: "Edulcorante artificial, a menudo combinado con aspartamo. Autorizado en la UE y considerado seguro por la EFSA dentro del límite diario fijado; permitido en el mundo. La EFSA está reevaluando la sal aspartamo-acesulfamo (E962). Moderación.",
    },
  },
  e951: {
    level: "risk",
    name: { ro: "Aspartam", en: "Aspartame", fr: "Aspartame", it: "Aspartame", es: "Aspartamo" },
    use: { ro: "îndulcitor", en: "sweetener", fr: "édulcorant", it: "dolcificante", es: "edulcorante" },
    desc: {
      ro: "Îndulcitor artificial. Autorizat în UE; EFSA menține doza zilnică acceptată (40 mg/kg corp, evaluare 2013). În 2023, OMS/IARC l-a clasificat drept posibil cancerigen (grup 2B) pe baza unor dovezi limitate, dar OMS/JECFA a păstrat aceeași doză sigură. Produsele cu aspartam trebuie să poarte în UE mențiunea „conține o sursă de fenilalanină\" (pentru bolnavii de fenilcetonurie). Prudență la consum frecvent.",
      en: "Artificial sweetener. Authorized in the EU; EFSA maintains the accepted daily intake (40 mg/kg body weight, 2013 assessment). In 2023, WHO/IARC classified it as possibly carcinogenic (group 2B) based on limited evidence, but WHO/JECFA kept the same safe intake. In the EU, products with aspartame must carry the note \"contains a source of phenylalanine\" (for people with phenylketonuria). Caution with frequent use.",
      fr: "Édulcorant artificiel. Autorisé dans l'UE ; l'EFSA maintient la dose journalière admissible (40 mg/kg de poids corporel, évaluation 2013). En 2023, l'OMS/CIRC l'a classé comme cancérogène possible (groupe 2B) sur la base de preuves limitées, mais l'OMS/JECFA a conservé la même dose sûre. Dans l'UE, les produits contenant de l'aspartame doivent porter la mention « contient une source de phénylalanine » (pour les personnes atteintes de phénylcétonurie). Prudence en cas d'usage fréquent.",
      it: "Dolcificante artificiale. Autorizzato nell'UE; l'EFSA mantiene la dose giornaliera accettabile (40 mg/kg di peso corporeo, valutazione 2013). Nel 2023, l'OMS/IARC l'ha classificato come possibile cancerogeno (gruppo 2B) sulla base di prove limitate, ma l'OMS/JECFA ha mantenuto la stessa dose sicura. Nell'UE i prodotti con aspartame devono riportare la dicitura \"contiene una fonte di fenilalanina\" (per chi soffre di fenilchetonuria). Prudenza con uso frequente.",
      es: "Edulcorante artificial. Autorizado en la UE; la EFSA mantiene la ingesta diaria admisible (40 mg/kg de peso corporal, evaluación de 2013). En 2023, la OMS/IARC lo clasificó como posible cancerígeno (grupo 2B) según pruebas limitadas, pero la OMS/JECFA mantuvo la misma dosis segura. En la UE, los productos con aspartamo deben llevar la mención \"contiene una fuente de fenilalanina\" (para personas con fenilcetonuria). Precaución con uso frecuente.",
    },
  },
  e952: {
    level: "caution",
    name: { ro: "Ciclamat", en: "Cyclamate", fr: "Cyclamate", it: "Ciclammato", es: "Ciclamato" },
    use: { ro: "îndulcitor", en: "sweetener", fr: "édulcorant", it: "dolcificante", es: "edulcorante" },
    desc: {
      ro: "Îndulcitor artificial. Autorizat în UE cu limite, dar INTERZIS în SUA din 1970 din cauza unor studii vechi. Prudență la consum frecvent.",
      en: "Artificial sweetener. Authorized in the EU with limits, but BANNED in the USA since 1970 due to older studies. Caution with frequent use.",
      fr: "Édulcorant artificiel. Autorisé dans l'UE avec limites, mais INTERDIT aux États-Unis depuis 1970 en raison d'anciennes études. Prudence en cas d'usage fréquent.",
      it: "Dolcificante artificiale. Autorizzato nell'UE con limiti, ma VIETATO negli USA dal 1970 per via di vecchi studi. Prudenza con uso frequente.",
      es: "Edulcorante artificial. Autorizado en la UE con límites, pero PROHIBIDO en EE. UU. desde 1970 por estudios antiguos. Precaución con uso frecuente.",
    },
  },
  e954: {
    level: "caution",
    name: { ro: "Zaharină", en: "Saccharin", fr: "Saccharine", it: "Saccarina", es: "Sacarina" },
    use: { ro: "îndulcitor", en: "sweetener", fr: "édulcorant", it: "dolcificante", es: "edulcorante" },
    desc: {
      ro: "Unul dintre cei mai vechi îndulcitori artificiali. Autorizat în UE cu limite stabilite de EFSA. Studii vechi pe șobolani au ridicat îngrijorări (neconfirmate la oameni; SUA a retras avertismentul în 2000). Prudență.",
      en: "One of the oldest artificial sweeteners. Authorized in the EU with limits set by EFSA. Old rat studies raised concerns (not confirmed in humans; the USA removed its warning in 2000). Caution.",
      fr: "L'un des plus anciens édulcorants artificiels. Autorisé dans l'UE avec des limites fixées par l'EFSA. D'anciennes études sur des rats ont soulevé des inquiétudes (non confirmées chez l'homme ; les États-Unis ont retiré leur avertissement en 2000). Prudence.",
      it: "Uno dei dolcificanti artificiali più antichi. Autorizzato nell'UE con limiti fissati dall'EFSA. Vecchi studi sui ratti hanno sollevato preoccupazioni (non confermate nell'uomo; gli USA hanno rimosso l'avvertenza nel 2000). Prudenza.",
      es: "Uno de los edulcorantes artificiales más antiguos. Autorizado en la UE con límites fijados por la EFSA. Estudios antiguos en ratas plantearon preocupaciones (no confirmadas en humanos; EE. UU. retiró su advertencia en 2000). Precaución.",
    },
  },
  e955: {
    level: "moderate",
    name: { ro: "Sucraloză", en: "Sucralose", fr: "Sucralose", it: "Sucralosio", es: "Sucralosa" },
    use: { ro: "îndulcitor", en: "sweetener", fr: "édulcorant", it: "dolcificante", es: "edulcorante" },
    desc: {
      ro: "Îndulcitor artificial fără calorii. Autorizat în UE și considerat sigur de EFSA în limita zilnică; permis mondial. Studii recente examinează efecte asupra florei intestinale și la încălzire (nu se recomandă la gătit la temperaturi mari). Moderație.",
      en: "Calorie-free artificial sweetener. Authorized in the EU and considered safe by EFSA within the daily limit; permitted worldwide. Recent studies examine effects on gut flora and when heated (not advised for high-temperature cooking). Moderation.",
      fr: "Édulcorant artificiel sans calories. Autorisé dans l'UE et jugé sûr par l'EFSA dans la limite journalière ; permis dans le monde. Des études récentes examinent les effets sur la flore intestinale et lors du chauffage (déconseillé pour la cuisson à haute température). Modération.",
      it: "Dolcificante artificiale senza calorie. Autorizzato nell'UE e considerato sicuro dall'EFSA entro il limite giornaliero; permesso nel mondo. Studi recenti esaminano effetti sulla flora intestinale e con il riscaldamento (sconsigliato per la cottura ad alte temperature). Moderazione.",
      es: "Edulcorante artificial sin calorías. Autorizado en la UE y considerado seguro por la EFSA dentro del límite diario; permitido en el mundo. Estudios recientes examinan efectos sobre la flora intestinal y al calentarse (no se aconseja para cocinar a altas temperaturas). Moderación.",
    },
  },
  e960: {
    level: "safe",
    name: { ro: "Glicozide de steviol (Stevia)", en: "Steviol glycosides (Stevia)", fr: "Glycosides de stéviol (Stévia)", it: "Glicosidi steviolici (Stevia)", es: "Glucósidos de esteviol (Estevia)" },
    use: { ro: "îndulcitor", en: "sweetener", fr: "édulcorant", it: "dolcificante", es: "edulcorante" },
    desc: {
      ro: "Îndulcitor natural din planta stevia, fără calorii. Autorizat în UE din 2011 și considerat sigur de EFSA în limita zilnică; permis mondial. O alegere mai bună decât îndulcitorii artificiali.",
      en: "Natural calorie-free sweetener from the stevia plant. Authorized in the EU since 2011 and considered safe by EFSA within the daily limit; permitted worldwide. A better choice than artificial sweeteners.",
      fr: "Édulcorant naturel sans calories issu de la plante stévia. Autorisé dans l'UE depuis 2011 et jugé sûr par l'EFSA dans la limite journalière ; permis dans le monde. Un meilleur choix que les édulcorants artificiels.",
      it: "Dolcificante naturale senza calorie dalla pianta di stevia. Autorizzato nell'UE dal 2011 e considerato sicuro dall'EFSA entro il limite giornaliero; permesso nel mondo. Una scelta migliore dei dolcificanti artificiali.",
      es: "Edulcorante natural sin calorías de la planta de estevia. Autorizado en la UE desde 2011 y considerado seguro por la EFSA dentro del límite diario; permitido en el mundo. Una opción mejor que los edulcorantes artificiales.",
    },
  },
  e965: {
    level: "moderate",
    name: { ro: "Maltitol", en: "Maltitol", fr: "Maltitol", it: "Maltitolo", es: "Maltitol" },
    use: { ro: "îndulcitor", en: "sweetener", fr: "édulcorant", it: "dolcificante", es: "edulcorante" },
    desc: {
      ro: "Îndulcitor poliol cu mai puține calorii. Autorizat în UE și considerat sigur de EFSA, dar UE cere mențiunea „consumul excesiv poate avea efecte laxative\". Moderație.",
      en: "Polyol sweetener with fewer calories. Authorized in the EU and considered safe by EFSA, but the EU requires the statement \"excessive consumption may produce laxative effects\". Moderation.",
      fr: "Édulcorant polyol moins calorique. Autorisé dans l'UE et jugé sûr par l'EFSA, mais l'UE exige la mention « une consommation excessive peut avoir des effets laxatifs ». Modération.",
      it: "Dolcificante poliolo a minor contenuto calorico. Autorizzato nell'UE e considerato sicuro dall'EFSA, ma l'UE richiede la dicitura \"un consumo eccessivo può avere effetti lassativi\". Moderazione.",
      es: "Edulcorante poliol con menos calorías. Autorizado en la UE y considerado seguro por la EFSA, pero la UE exige la mención \"un consumo excesivo puede tener efectos laxantes\". Moderación.",
    },
  },
  e967: {
    level: "moderate",
    name: { ro: "Xilitol", en: "Xylitol", fr: "Xylitol", it: "Xilitolo", es: "Xilitol" },
    use: { ro: "îndulcitor", en: "sweetener", fr: "édulcorant", it: "dolcificante", es: "edulcorante" },
    desc: {
      ro: "Îndulcitor natural, bun pentru dinți. Autorizat în UE și considerat sigur de EFSA, dar UE cere mențiunea privind efectul laxativ. Atenție: foarte toxic pentru câini.",
      en: "Natural sweetener, good for teeth. Authorized in the EU and considered safe by EFSA, but the EU requires the laxative-effect statement. Note: highly toxic to dogs.",
      fr: "Édulcorant naturel, bon pour les dents. Autorisé dans l'UE et jugé sûr par l'EFSA, mais l'UE exige la mention sur l'effet laxatif. Attention : très toxique pour les chiens.",
      it: "Dolcificante naturale, buono per i denti. Autorizzato nell'UE e considerato sicuro dall'EFSA, ma l'UE richiede la dicitura sull'effetto lassativo. Attenzione: molto tossico per i cani.",
      es: "Edulcorante natural, bueno para los dientes. Autorizado en la UE y considerado seguro por la EFSA, pero la UE exige la mención sobre el efecto laxante. Aviso: muy tóxico para los perros.",
    },
  },
  e1442: {
    level: "moderate",
    name: { ro: "Amidon modificat (fosfat de diamidon hidroxipropilat)", en: "Modified starch (hydroxypropyl distarch phosphate)", fr: "Amidon modifié (phosphate de distarch hydroxypropylé)", it: "Amido modificato (fosfato di diamido idrossipropilato)", es: "Almidón modificado (fosfato de dialmidón hidroxipropilado)" },
    use: { ro: "stabilizator / agent de îngroșare", en: "stabilizer / thickener", fr: "stabilisant / épaississant", it: "stabilizzante / addensante", es: "estabilizante / espesante" },
    desc: {
      ro: "Amidon tratat chimic pentru a îngroșa și stabiliza. Autorizat în UE și considerat sigur de EFSA. Fiind un amidon puternic procesat, cu valoare nutrițională redusă și prezent des în ultra-procesate, se recomandă moderație.",
      en: "Starch chemically treated to thicken and stabilize. Authorized in the EU and considered safe by EFSA. Being a heavily processed starch with low nutritional value, often found in ultra-processed foods, moderation is advised.",
      fr: "Amidon traité chimiquement pour épaissir et stabiliser. Autorisé dans l'UE et jugé sûr par l'EFSA. S'agissant d'un amidon fortement transformé, à faible valeur nutritionnelle et souvent présent dans les produits ultra-transformés, la modération est conseillée.",
      it: "Amido trattato chimicamente per addensare e stabilizzare. Autorizzato nell'UE e considerato sicuro dall'EFSA. Essendo un amido molto lavorato, a basso valore nutrizionale e spesso presente negli ultra-processati, si consiglia moderazione.",
      es: "Almidón tratado químicamente para espesar y estabilizar. Autorizado en la UE y considerado seguro por la EFSA. Al ser un almidón muy procesado, de bajo valor nutricional y frecuente en ultraprocesados, se aconseja moderación.",
    },
  },
  e1510: {
    level: "safe",
    name: { ro: "Etanol (alcool)", en: "Ethanol (alcohol)", fr: "Éthanol (alcool)", it: "Etanolo (alcol)", es: "Etanol (alcohol)" },
    use: { ro: "solvent", en: "solvent", fr: "solvant", it: "solvente", es: "disolvente" },
    desc: {
      ro: "Folosit ca solvent pentru arome. Autorizat în UE; sigur la cantitățile reziduale din alimente.",
      en: "Used as a solvent for flavorings. Authorized in the EU; safe at the residual amounts found in food.",
      fr: "Utilisé comme solvant pour les arômes. Autorisé dans l'UE ; sûr aux quantités résiduelles présentes dans les aliments.",
      it: "Usato come solvente per gli aromi. Autorizzato nell'UE; sicuro alle quantità residue presenti negli alimenti.",
      es: "Usado como disolvente para aromas. Autorizado en la UE; seguro en las cantidades residuales presentes en los alimentos.",
    },
  },
};

// Adauga aditivii din additives.more1/2.ts (fise complete in toate cele 12 limbi).
// Adds the additives from additives.more1/2.ts (full entries in all 12 languages).
for (const [code, entry] of Object.entries({ ...additivesMore1, ...additivesMore2 })) {
  if (!(additivesInfo as any)[code]) (additivesInfo as any)[code] = entry;
}

// Imbina traducerile DE/RU/PL/NL (din additives.extra.ts) peste limbile de baza.
// Merges the DE/RU/PL/NL translations (from additives.extra.ts) over the base languages.
for (const code in additivesExtra) {
  const base = (additivesInfo as any)[code];
  const extra = additivesExtra[code];
  if (!base) continue;
  Object.assign(base.name, extra.name);
  Object.assign(base.use, extra.use);
  Object.assign(base.desc, extra.desc);
}

// Imbina bulgara (bg) + greaca (el) pentru nume + categorie (din additives.bgel.ts).
// Merges Bulgarian (bg) + Greek (el) for name + category (from additives.bgel.ts).
for (const code in additivesBgEl) {
  const base = (additivesInfo as any)[code];
  const be = additivesBgEl[code];
  if (!base) continue;
  Object.assign(base.name, be.name);
  Object.assign(base.use, be.use);
  if (be.desc) Object.assign(base.desc, be.desc);
}

// Imbina albaneza (din additives.sq.ts). Pentru aditivii cu poveste,
// descrierea vine mai jos, din additives.stories.ts.
// Merges Albanian (from additives.sq.ts). For additives with a "story",
// the description comes below, from additives.stories.ts.
for (const code in additivesSq) {
  const base = (additivesInfo as any)[code];
  const sq = additivesSq[code];
  if (!base) continue;
  Object.assign(base.name, sq.name);
  Object.assign(base.use, sq.use);
  if (sq.desc) Object.assign(base.desc, sq.desc);
}

// Suprascrie desc-ul cu descrierile "poveste" (risk/caution), in toate limbile.
// Overwrites desc with the "story" descriptions (risk/caution), in all languages.
for (const code in additiveStories) {
  const base = (additivesInfo as any)[code];
  if (base) base.desc = additiveStories[code];
}

// Albaneza pentru descrierile "poveste". Se aplica DUPA merge-ul povestilor,
// fiindca acela inlocuieste tot obiectul desc.
// Albanian for the "story" descriptions. Applied AFTER the stories merge,
// because that one replaces the entire desc object.
for (const code in additiveStoriesSq) {
  const base = (additivesInfo as any)[code];
  if (base) base.desc.sq = additiveStoriesSq[code];
}
