import { Ionicons } from "@expo/vector-icons";
import { manipulateAsync, SaveFormat } from "expo-image-manipulator";
import * as ImagePicker from "expo-image-picker";
import { useLocalSearchParams, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";
import ThemeFx from "../components/ThemeFx";
import {
  contributeProduct,
  isContributionEnabled,
  type ContributeErrorKind,
  type ContributionDb,
  type ContributionPhoto,
} from "../utils/offContribute";
import { PALETTES, useTheme, type ThemeColors } from "../utils/theme";

const isWeb = Platform.OS === "web";

type PhotoKind = ContributionPhoto["kind"];
type PickedPhoto = { uri: string; base64: string };
// Latura lunga a pozei trimise: destul pentru a citi eticheta, mic pentru date mobile.
// Long side of the sent photo: enough to read the label, small for mobile data.
const PHOTO_MAX_SIDE = 1600;

/**
 * Ecranul prin care utilizatorul adauga un produs lipsa in Open Food Facts.
 *
 * Ajunge aici doar dupa o scanare esuata, cu codul de bare deja completat —
 * partea cea mai anevoioasa e deci facuta. Restul campurilor sunt optionale
 * in afara numelui: un produs cu nume si cod e deja util, iar restul poate fi
 * completat mai tarziu de oricine (imbogatire progresiva). Un formular cu 15
 * campuri obligatorii nu ar fi completat de nimeni.
 *
 * The screen where the user adds a product missing from Open Food Facts.
 *
 * Reached only after a failed scan, with the barcode already filled in —
 * so the most tedious part is already done. The rest of the fields are
 * optional besides the name: a product with a name and code is already
 * useful, and the rest can be filled in later by anyone (progressive
 * enrichment). A form with 15 required fields wouldn't be filled in by anyone.
 */
export default function Contribute() {
  const { t, i18n } = useTranslation();
  const router = useRouter();
  const { colors, palette } = useTheme();
  const { width } = useWindowDimensions();
  const isDesktop = isWeb && width >= 900;
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const paletteEmoji = (PALETTES.find((p) => p.id === palette) || PALETTES[0])
    .emoji;

  const params = useLocalSearchParams<{
    barcode?: string;
    name?: string;
    ingredients?: string;
    db?: string;
    mode?: string;
    photo?: string;
    lang?: string;
  }>();
  const barcode = String(params.barcode ?? "");
  // „ingredients": produsul exista in Open Food Facts, dar fara ingrediente.
  // Trimitem doar poza listei si textul citit, in limba etichetei.
  // "ingredients": the product exists in Open Food Facts but has no ingredients.
  // We only send the list's photo and the read text, in the label's language.
  const ingrMode = params.mode === "ingredients";
  const labelLang = /^[a-z]{2}$/.test(String(params.lang ?? ""))
    ? String(params.lang)
    : "";

  // Numele si ingredientele pot veni pre-completate din OCR. Utilizatorul le
  // confirma sau le corecteaza — nu trimitem niciodata text nevazut de el.
  // The name and ingredients may come pre-filled from OCR. The user confirms
  // or corrects them — we never submit text they haven't seen.
  const [name, setName] = useState(String(params.name ?? ""));
  const [brand, setBrand] = useState("");
  const [ingredients, setIngredients] = useState(
    String(params.ingredients ?? ""),
  );
  // Alimentele merg in Open Food Facts, cosmeticele si parfumurile in Open
  // Beauty Facts — altfel un parfum ajunge in baza gresita si nimeni nu-l gaseste.
  // Food goes to Open Food Facts, cosmetics and perfumes to Open Beauty Facts —
  // otherwise a perfume lands in the wrong database and nobody finds it.
  const [db, setDb] = useState<ContributionDb>(
    params.db === "beauty" ? "beauty" : "food",
  );

  // Pozele: un produs nerecunoscut se poate trimite si doar cu o poza.
  // Photos: an unrecognized product can be sent with just a photo.
  const [photos, setPhotos] = useState<Partial<Record<PhotoKind, PickedPhoto>>>(
    {},
  );
  const [camDenied, setCamDenied] = useState(false);
  const hasPhoto = Boolean(photos.front || photos.ingredients);

  // Poza facuta deja pe ecranul principal: o pregatim (micsorata, JPEG base64)
  // ca utilizatorul sa nu fie nevoit sa fotografieze din nou.
  // The photo already taken on the main screen: we prepare it (downsized, JPEG
  // base64) so the user doesn't have to take it again.
  useEffect(() => {
    const uri = String(params.photo ?? "");
    if (!ingrMode || !uri) return;
    let alive = true;
    manipulateAsync(uri, [{ resize: { width: PHOTO_MAX_SIDE } }], {
      compress: 0.8,
      format: SaveFormat.JPEG,
      base64: true,
    })
      .then((m) => {
        if (alive && m.base64) {
          setPhotos((p) =>
            p.ingredients
              ? p
              : { ...p, ingredients: { uri: m.uri, base64: m.base64! } },
          );
        }
      })
      .catch(() => {
        // poza nu mai e disponibila — utilizatorul o poate face din nou
        // the photo isn't available anymore — the user can take it again
      });
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [errKind, setErrKind] = useState<ContributeErrorKind | null>(null);

  async function addPhoto(kind: PhotoKind, source: "camera" | "library") {
    setCamDenied(false);
    try {
      if (source === "camera" && !isWeb) {
        const perm = await ImagePicker.requestCameraPermissionsAsync();
        if (!perm.granted) {
          setCamDenied(true);
          return;
        }
      }
      const opts: ImagePicker.ImagePickerOptions = {
        mediaTypes: ["images"],
        quality: 1,
      };
      const r =
        source === "camera"
          ? await ImagePicker.launchCameraAsync(opts)
          : await ImagePicker.launchImageLibraryAsync(opts);
      if (r.canceled || !r.assets?.[0]) return;
      const a = r.assets[0];
      // micsoram dupa latura lunga si recomprimam JPEG — o poza de 12 MP ar avea ~4 MB
      // downscale by the long side and recompress as JPEG — a 12 MP photo would be ~4 MB
      const landscape = (a.width || 0) >= (a.height || 0);
      const resize = landscape
        ? { width: Math.min(PHOTO_MAX_SIDE, a.width || PHOTO_MAX_SIDE) }
        : { height: Math.min(PHOTO_MAX_SIDE, a.height || PHOTO_MAX_SIDE) };
      const m = await manipulateAsync(a.uri, [{ resize }], {
        compress: 0.8,
        format: SaveFormat.JPEG,
        base64: true,
      });
      if (!m.base64) return;
      setPhotos((p) => ({ ...p, [kind]: { uri: m.uri, base64: m.base64! } }));
    } catch {
      // camera/galeria indisponibile — utilizatorul poate trimite si fara poza
      // camera/gallery unavailable — the user can still send without a photo
    }
  }

  function removePhoto(kind: PhotoKind) {
    setPhotos((p) => {
      const next = { ...p };
      delete next[kind];
      return next;
    });
  }

  function goBack() {
    if (router.canGoBack()) router.back();
    else router.replace("/");
  }

  async function submit() {
    if (sending) return;
    setErrKind(null);
    setSending(true);
    const r = await contributeProduct({
      barcode,
      productName: name,
      brands: brand,
      ingredientsText: ingredients,
      db,
      lang: ingrMode && labelLang ? labelLang : i18n.language,
      mode: ingrMode ? "ingredients" : "new",
      photos: (Object.keys(photos) as PhotoKind[]).map((k) => ({
        kind: k,
        base64: photos[k]!.base64,
      })),
    });
    setSending(false);
    if (r.ok) setSent(true);
    else setErrKind(r.kind);
  }

  /** Fiecare motiv de esec are alt mesaj — la fel ca la cautarea de produse. */
  /** Each failure reason has a different message — same as in the product lookup. */
  function errorText(kind: ContributeErrorKind): string {
    switch (kind) {
      case "INVALID_INPUT":
        return ingrMode ? t("contribIngrErrInvalid") : t("contribErrInvalid");
      case "NETWORK_ERROR":
        return t("errorConnection");
      case "RATE_LIMITED":
        return t("errorRateLimited");
      case "REJECTED":
        return t("contribErrRejected");
      default:
        return t("errorUpstream");
    }
  }

  const canSend =
    (ingrMode
      ? Boolean(photos.ingredients) || ingredients.trim().length >= 3
      : name.trim().length >= 2 || hasPhoto) &&
    !sending &&
    isContributionEnabled();

  return (
    <View style={styles.screen}>
      <StatusBar style={colors.isDark ? "light" : "dark"} />
      <ThemeFx emoji={paletteEmoji} />

      <View style={[styles.header, isDesktop && styles.headerDesktop]}>
        <TouchableOpacity
          style={styles.iconTile}
          onPress={goBack}
          accessibilityRole="button"
          accessibilityLabel={t("cancel")}
        >
          <Ionicons name="chevron-back" size={22} color={colors.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {ingrMode ? t("contribIngrTitle") : t("contribTitle")}
        </Text>
        <View style={styles.iconTileGhost} />
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scroll,
            isDesktop && styles.scrollDesktop,
          ]}
          keyboardShouldPersistTaps="handled"
        >
          {sent ? (
            // ---- Confirmare ----
            // ---- Confirmation ----
            <View style={styles.okCard}>
              <Text style={styles.okIcon}>🌍</Text>
              <Text style={styles.okTitle}>{t("contribOk")}</Text>
              <Text style={styles.okHint}>
                {ingrMode ? t("contribIngrOkHint") : t("contribOkHint")}
              </Text>
              <TouchableOpacity
                style={styles.primaryBtn}
                onPress={goBack}
                accessibilityRole="button"
              >
                <Text style={styles.primaryBtnTxt}>{t("cancel")}</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <>
              <View style={styles.introCard}>
                <Text style={styles.intro}>
                  {ingrMode ? t("contribIngrIntro") : t("contribIntro")}
                </Text>
                <View style={styles.privacyRow}>
                  <Ionicons
                    name="lock-closed-outline"
                    size={14}
                    color={colors.textMuted}
                  />
                  <Text style={styles.privacy}>{t("contribPrivacy")}</Text>
                </View>
              </View>

              {/* Codul de bare nu se editeaza: vine din scanare, e cheia produsului. */}
              {/* The barcode isn't editable: it comes from the scan, it's the product's key. */}
              <View style={styles.field}>
                <Text style={styles.label}>{t("contribBarcode")}</Text>
                <View style={styles.readonlyBox}>
                  <Ionicons
                    name="barcode-outline"
                    size={18}
                    color={colors.textMuted}
                  />
                  <Text style={styles.readonlyTxt}>{barcode || "—"}</Text>
                </View>
              </View>

              {!ingrMode && (
                <View style={styles.field}>
                  <Text style={styles.label}>{t("contribType")}</Text>
                  <View style={styles.typeRow}>
                    {(["food", "beauty"] as ContributionDb[]).map((d) => {
                      const on = db === d;
                      const label =
                        d === "food"
                          ? t("contribTypeFood")
                          : t("contribTypeBeauty");
                      return (
                        <TouchableOpacity
                          key={d}
                          style={[styles.typeChip, on && styles.typeChipOn]}
                          onPress={() => setDb(d)}
                          accessibilityRole="radio"
                          accessibilityState={{ selected: on }}
                          accessibilityLabel={label}
                        >
                          <Text
                            style={[
                              styles.typeChipTxt,
                              on && styles.typeChipTxtOn,
                            ]}
                          >
                            {d === "food" ? "🍎" : "🧴"} {label}
                          </Text>
                        </TouchableOpacity>
                      );
                    })}
                  </View>
                </View>
              )}

              {/* Pozele: fata produsului si lista de ingrediente. Destule singure
                  pentru un produs nerecunoscut — voluntarii OFF completeaza restul. */}
              {/* Photos: the product's front and the ingredients list. Enough on their
                  own for an unrecognized product — OFF volunteers fill in the rest. */}
              <View style={styles.field}>
                <Text style={styles.label}>
                  {t("contribPhotos")}{" "}
                  {!ingrMode && (
                    <Text style={styles.optional}>{t("contribOptional")}</Text>
                  )}
                </Text>
                {!ingrMode && (
                  <Text style={styles.photoHint}>{t("contribPhotosHint")}</Text>
                )}
                <View style={styles.photoRow}>
                  {(
                    (ingrMode
                      ? ["ingredients"]
                      : ["front", "ingredients"]) as PhotoKind[]
                  ).map((k) => {
                    const ph = photos[k];
                    const title =
                      k === "front"
                        ? t("contribPhotoFront")
                        : t("contribPhotoIngr");
                    return (
                      <View
                        key={k}
                        style={[styles.photoSlot, ph && styles.photoSlotOn]}
                      >
                        <Text style={styles.photoTitle} numberOfLines={2}>
                          {title}
                        </Text>
                        {ph ? (
                          <View style={styles.photoImgWrap}>
                            <Image
                              source={{ uri: ph.uri }}
                              style={styles.photoImg}
                              resizeMode="cover"
                            />
                            <TouchableOpacity
                              style={styles.photoRemove}
                              onPress={() => removePhoto(k)}
                              accessibilityRole="button"
                              accessibilityLabel={`${t("contribRemovePhoto")}: ${title}`}
                            >
                              <Ionicons name="close" size={16} color="#fff" />
                            </TouchableOpacity>
                          </View>
                        ) : (
                          <>
                            <TouchableOpacity
                              style={styles.photoBtn}
                              onPress={() => addPhoto(k, "camera")}
                              accessibilityRole="button"
                              accessibilityLabel={`${t("contribTakePhoto")}: ${title}`}
                            >
                              <Ionicons
                                name="camera-outline"
                                size={17}
                                color={colors.primary}
                              />
                              <Text style={styles.photoBtnTxt}>
                                {t("contribTakePhoto")}
                              </Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                              style={styles.photoBtn}
                              onPress={() => addPhoto(k, "library")}
                              accessibilityRole="button"
                              accessibilityLabel={`${t("contribPickPhoto")}: ${title}`}
                            >
                              <Ionicons
                                name="images-outline"
                                size={17}
                                color={colors.primary}
                              />
                              <Text style={styles.photoBtnTxt}>
                                {t("contribPickPhoto")}
                              </Text>
                            </TouchableOpacity>
                          </>
                        )}
                      </View>
                    );
                  })}
                </View>
                {camDenied && (
                  <Text style={styles.photoWarn}>{t("contribCamDenied")}</Text>
                )}
              </View>

              {!ingrMode && (
                <>
                  <View style={styles.field}>
                    <Text style={styles.label}>
                      {t("contribName")}
                      {hasPhoto && (
                        <Text style={styles.optional}>
                          {" "}
                          {t("contribOptional")}
                        </Text>
                      )}
                    </Text>
                    <TextInput
                      style={styles.input}
                      value={name}
                      onChangeText={setName}
                      placeholder={t("contribNamePh")}
                      placeholderTextColor={colors.textFaint}
                      autoCapitalize="sentences"
                      accessibilityLabel={t("contribName")}
                    />
                  </View>

                  <View style={styles.field}>
                    <Text style={styles.label}>
                      {t("contribBrand")}{" "}
                      <Text style={styles.optional}>
                        {t("contribOptional")}
                      </Text>
                    </Text>
                    <TextInput
                      style={styles.input}
                      value={brand}
                      onChangeText={setBrand}
                      placeholder={t("contribBrandPh")}
                      placeholderTextColor={colors.textFaint}
                      autoCapitalize="words"
                      accessibilityLabel={t("contribBrand")}
                    />
                  </View>
                </>
              )}

              <View style={styles.field}>
                <Text style={styles.label}>
                  {t("contribIngredients")}{" "}
                  <Text style={styles.optional}>{t("contribOptional")}</Text>
                </Text>
                {ingrMode && (
                  <Text style={styles.photoHint}>
                    {t("contribIngrTextHint")}
                  </Text>
                )}
                <TextInput
                  style={[styles.input, styles.inputMulti]}
                  value={ingredients}
                  onChangeText={setIngredients}
                  placeholder={t("contribIngredientsPh")}
                  placeholderTextColor={colors.textFaint}
                  multiline
                  numberOfLines={5}
                  textAlignVertical="top"
                  accessibilityLabel={t("contribIngredients")}
                />
              </View>

              {errKind && (
                <View style={styles.errBox}>
                  <Ionicons
                    name="alert-circle-outline"
                    size={18}
                    color="#b3261e"
                  />
                  <Text style={styles.errTxt}>{errorText(errKind)}</Text>
                </View>
              )}

              <TouchableOpacity
                style={[styles.primaryBtn, !canSend && styles.primaryBtnOff]}
                onPress={submit}
                disabled={!canSend}
                accessibilityRole="button"
                accessibilityLabel={
                  ingrMode ? t("contribIngrTitle") : t("contribSubmit")
                }
              >
                {sending ? (
                  <>
                    <ActivityIndicator color="#fff" size="small" />
                    <Text style={styles.primaryBtnTxt}>
                      {t("contribSending")}
                    </Text>
                  </>
                ) : (
                  <Text style={styles.primaryBtnTxt}>
                    {ingrMode ? t("contribIngrTitle") : t("contribSubmit")}
                  </Text>
                )}
              </TouchableOpacity>
            </>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const makeStyles = (c: ThemeColors) =>
  StyleSheet.create({
    screen: { flex: 1, backgroundColor: c.bg },
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingTop: 50,
      paddingBottom: 14,
      paddingHorizontal: 16,
      backgroundColor: c.navbarBg,
      borderBottomWidth: 1,
      borderBottomColor: c.border,
    },
    headerDesktop: { paddingTop: 18 },
    iconTile: {
      width: 42,
      height: 42,
      borderRadius: 14,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: c.surface,
      borderWidth: 1,
      borderColor: c.border,
      ...(isWeb
        ? ({ boxShadow: "0 6px 14px rgba(20,48,31,0.12)" } as any)
        : { elevation: 3 }),
    },
    iconTileGhost: { width: 42, height: 42 },
    headerTitle: { fontSize: 19, fontWeight: "800", color: c.text },

    scroll: { padding: 16, gap: 14, paddingBottom: 140 },
    scrollDesktop: { maxWidth: 620, alignSelf: "center", width: "100%" },

    introCard: {
      backgroundColor: c.surface,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: c.border,
      padding: 14,
      gap: 10,
    },
    intro: { fontSize: 14, lineHeight: 20, color: c.text },
    privacyRow: { flexDirection: "row", alignItems: "center", gap: 6 },
    privacy: { fontSize: 12, color: c.textMuted, flex: 1 },

    field: { gap: 6 },
    label: { fontSize: 13, fontWeight: "700", color: c.text },
    optional: { fontWeight: "500", color: c.textFaint },
    input: {
      backgroundColor: c.inputBg,
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: 12,
      paddingHorizontal: 14,
      paddingVertical: 12,
      fontSize: 15,
      color: c.text,
    },
    inputMulti: { minHeight: 110 },

    photoHint: { fontSize: 12.5, lineHeight: 18, color: c.textMuted },
    photoRow: { flexDirection: "row", gap: 10 },
    photoSlot: {
      flex: 1,
      gap: 8,
      padding: 10,
      borderRadius: 14,
      borderWidth: 1.5,
      borderStyle: "dashed",
      borderColor: c.border,
      backgroundColor: c.surface,
    },
    photoSlotOn: { borderStyle: "solid", borderColor: c.primary },
    photoTitle: {
      fontSize: 13,
      fontWeight: "700",
      color: c.text,
      textAlign: "center",
      minHeight: 34,
    },
    photoBtn: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 6,
      paddingVertical: 9,
      paddingHorizontal: 8,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: c.border,
      backgroundColor: c.inputBg,
    },
    photoBtnTxt: { fontSize: 13, fontWeight: "700", color: c.primary },
    photoImgWrap: { position: "relative" },
    photoImg: {
      width: "100%",
      height: 130,
      borderRadius: 10,
      backgroundColor: c.surfaceAlt,
    },
    photoRemove: {
      position: "absolute",
      top: 6,
      right: 6,
      width: 28,
      height: 28,
      borderRadius: 14,
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "rgba(0,0,0,0.6)",
    },
    photoWarn: { fontSize: 12.5, color: "#b3261e", fontWeight: "600" },

    typeRow: { flexDirection: "row", gap: 8, flexWrap: "wrap" },
    typeChip: {
      flexGrow: 1,
      alignItems: "center",
      backgroundColor: c.inputBg,
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: 12,
      paddingHorizontal: 12,
      paddingVertical: 11,
    },
    typeChipOn: { backgroundColor: c.primary, borderColor: c.primary },
    typeChipTxt: { fontSize: 14, fontWeight: "700", color: c.text },
    typeChipTxtOn: { color: "#fff" },

    readonlyBox: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      backgroundColor: c.surfaceAlt,
      borderWidth: 1,
      borderColor: c.border,
      borderRadius: 12,
      paddingHorizontal: 14,
      paddingVertical: 12,
    },
    readonlyTxt: {
      fontSize: 15,
      fontWeight: "700",
      color: c.textMuted,
      letterSpacing: 0.5,
    },

    errBox: {
      flexDirection: "row",
      alignItems: "center",
      gap: 8,
      backgroundColor: "rgba(179,38,30,0.10)",
      borderRadius: 12,
      padding: 12,
    },
    errTxt: { flex: 1, fontSize: 13, color: "#b3261e", fontWeight: "600" },

    primaryBtn: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: 10,
      backgroundColor: c.primary,
      borderRadius: 14,
      paddingVertical: 15,
      marginTop: 4,
    },
    primaryBtnOff: { opacity: 0.45 },
    primaryBtnTxt: { color: "#fff", fontSize: 16, fontWeight: "800" },

    okCard: {
      backgroundColor: c.surface,
      borderRadius: 18,
      borderWidth: 1,
      borderColor: c.border,
      padding: 22,
      alignItems: "center",
      gap: 10,
      marginTop: 20,
    },
    okIcon: { fontSize: 44 },
    okTitle: {
      fontSize: 20,
      fontWeight: "800",
      color: c.text,
      textAlign: "center",
    },
    okHint: {
      fontSize: 14,
      lineHeight: 20,
      color: c.textMuted,
      textAlign: "center",
      marginBottom: 6,
    },
  });
