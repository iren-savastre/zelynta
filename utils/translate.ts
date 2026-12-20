import AsyncStorage from "@react-native-async-storage/async-storage";
import { fetchWithTimeout } from "./net";

// Traducere automata gratuita prin MyMemory (fara cont, fara cheie).
// Folosita pentru ingrediente cand limba aleasa nu exista in baza de date.
// MyMemory limiteaza fiecare cerere la ~500 caractere, deci taiem textul in bucati.
// Free automatic translation via MyMemory (no account, no API key).
// Used for ingredients when the chosen language isn't in our database.
// MyMemory caps each request at ~500 characters, so we split the text into chunks.

const memoryCache = new Map<string, string>();
const CACHE_MAX = 500;
function cacheSet(key: string, val: string) {
  if (memoryCache.size >= CACHE_MAX) {
    const oldest = memoryCache.keys().next().value;
    if (oldest !== undefined) memoryCache.delete(oldest);
  }
  memoryCache.set(key, val);
}

function cacheKey(from: string, to: string, text: string) {
  return `xlate:${from}:${to}:${text}`;
}

// Taie textul in bucati <= 480 caractere, preferabil la virgule (lista de ingrediente).
// Splits the text into chunks <= 480 characters, preferably at commas (ingredient lists).
function splitChunks(text: string, max = 480): string[] {
  if (text.length <= max) return [text];
  const parts = text.split(/(,\s*)/); // pastreaza separatorii // keeps the separators
  const chunks: string[] = [];
  let cur = "";
  for (const p of parts) {
    if ((cur + p).length > max && cur) {
      chunks.push(cur);
      cur = "";
    }
    // daca o singura bucata e mai mare decat max, o taiem brutal
    // if a single piece is bigger than max, we cut it brute-force
    if (p.length > max) {
      for (let i = 0; i < p.length; i += max) chunks.push(p.slice(i, i + max));
    } else {
      cur += p;
    }
  }
  if (cur) chunks.push(cur);
  return chunks;
}

async function translateChunk(chunk: string, from: string, to: string): Promise<string> {
  const url =
    "https://api.mymemory.translated.net/get?q=" +
    encodeURIComponent(chunk) +
    `&langpair=${from}|${to}`;
  const res = await fetchWithTimeout(url, {}, 10000);
  if (!res.ok) throw new Error(`translate HTTP ${res.status}`);
  const data = await res.json();
  const out = data?.responseData?.translatedText;
  if (typeof out === "string" && out.trim() && data?.responseStatus === 200) {
    return out;
  }
  throw new Error("translation failed");
}

/**
 * Traduce un text a carui limba NU o stim (ex. citit de pe o eticheta turceasca).
 * MyMemory recunoaste singur limba („Autodetect") si o intoarce. Cu limba aflata
 * traducem apoi normal, prin translateText (cu cache). `from` e null daca
 * recunoasterea a esuat; atunci `text` e originalul.
 * Translates a text whose language we DON'T know (e.g. read from a Turkish label).
 * MyMemory detects the language on its own ("Autodetect") and returns it. With
 * the detected language we then translate normally, via translateText (cached).
 * `from` is null if detection failed; then `text` is the original.
 */
export async function translateAuto(
  text: string,
  to: string
): Promise<{ text: string; from: string | null }> {
  const clean = (text ?? "").trim();
  if (!clean) return { text: clean, from: null };
  const key = `xlate-lang:${clean.slice(0, 480)}`;
  let from: string | null = memoryCache.get(key) ?? null;
  if (!from) {
    try {
      from = (await AsyncStorage.getItem(key)) || null;
    } catch {}
  }
  if (!from) {
    try {
      const url =
        "https://api.mymemory.translated.net/get?q=" +
        encodeURIComponent(splitChunks(clean)[0]) +
        `&langpair=Autodetect|${to}`;
      const res = await fetchWithTimeout(url, {}, 10000);
      const data = res.ok ? await res.json() : null;
      const d = String(data?.responseData?.detectedLanguage ?? "").slice(0, 2).toLowerCase();
      if (/^[a-z]{2}$/.test(d)) {
        from = d;
        cacheSet(key, d);
        AsyncStorage.setItem(key, d).catch(() => {});
      }
    } catch {}
  }
  if (!from) return { text: clean, from: null };
  if (from === to) return { text: clean, from };
  return { text: await translateText(clean, from, to), from };
}

// Traduce un text dintr-o limba in alta. Intoarce textul original daca ceva eseaza.
// Translates a text from one language to another. Returns the original text if anything fails.
export async function translateText(
  text: string,
  from: string,
  to: string
): Promise<string> {
  const clean = (text ?? "").trim();
  if (!clean || from === to) return clean;

  const key = cacheKey(from, to, clean);
  if (memoryCache.has(key)) return memoryCache.get(key)!;

  // cache persistent (ca sa nu reapeleze dupa repornire)
  // persistent cache (so it doesn't call again after a restart)
  try {
    const stored = await AsyncStorage.getItem(key);
    if (stored) {
      cacheSet(key, stored);
      return stored;
    }
  } catch {}

  try {
    const chunks = splitChunks(clean);
    const translated = await Promise.all(
      chunks.map((c) => translateChunk(c, from, to))
    );
    const result = translated.join("");
    cacheSet(key, result);
    AsyncStorage.setItem(key, result).catch(() => {});
    return result;
  } catch {
    return clean; // la eroare, aratam originalul // on error, we show the original
  }
}
