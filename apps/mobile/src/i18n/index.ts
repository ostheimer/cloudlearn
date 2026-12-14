import { Platform, Settings } from "react-native";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { resources } from "./resources";

// iOS startet die App nach einer Sprachänderung neu. Die App-Präferenz
// steht vor der Gerätesprache. Das Regionsformat ist nur ein Rückfallwert.
function startupLanguage(): "de" | "en" {
  if (Platform.OS !== "ios") return "de";
  const languages: unknown = Settings.get("AppleLanguages");
  const preferences = Array.isArray(languages) && languages.length
    ? languages
    : [Settings.get("AppleLocale")];
  for (const tag of preferences) {
    if (typeof tag !== "string") continue;
    const language = tag.split(/[-_]/, 1)[0]?.toLowerCase();
    if (language === "de" || language === "en") return language;
  }
  return "de";
}

export function initializeI18n(language = startupLanguage()) {
  if (!i18n.isInitialized) {
    void i18n.use(initReactI18next).init({
      resources,
      lng: language,
      fallbackLng: "de",
      interpolation: {
        escapeValue: false
      }
    });
  } else {
    void i18n.changeLanguage(language);
  }
}

export { i18n };
