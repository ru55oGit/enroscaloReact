import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import {
  Translation,
  translations,
  SupportedLanguage,
  getLanguageByCountry,
} from "./translations";

interface LanguageContextType {
  currentLanguage: SupportedLanguage;
  setLanguage: (language: SupportedLanguage) => void;
  t: Translation;
  availableLanguages: Array<{
    code: SupportedLanguage;
    name: string;
    flag: string;
  }>;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

const LANGUAGE_STORAGE_KEY = "emojinalo_language";

export const availableLanguages = [
  { code: "es" as SupportedLanguage, name: "Español", flag: "🇦🇷" },
  { code: "en" as SupportedLanguage, name: "English", flag: "🇺🇸" },
  { code: "pt" as SupportedLanguage, name: "Português", flag: "🇧🇷" },
  // fr/de ocultos del selector (siguen soportados en `translations`, solo no se ofrecen en la UI)
  // { code: "fr" as SupportedLanguage, name: "Français", flag: "🇫🇷" },
  // { code: "de" as SupportedLanguage, name: "Deutsch", flag: "🇩🇪" },
];

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({
  children,
}) => {
  const [currentLanguage, setCurrentLanguage] =
    useState<SupportedLanguage>("es");
  const [hasInitialized, setHasInitialized] = useState(false);

  // Initialize language when component mounts
  useEffect(() => {
    if (hasInitialized) return;

    // El hub pasa el idioma elegido por query param al linkear a cada
    // juego (?lang=xx) — tiene prioridad sobre lo guardado localmente.
    const urlLang = new URLSearchParams(window.location.search).get(
      "lang",
    ) as SupportedLanguage;
    if (urlLang && translations[urlLang]) {
      setCurrentLanguage(urlLang);
      localStorage.setItem(LANGUAGE_STORAGE_KEY, urlLang);
      setHasInitialized(true);
      return;
    }

    // Check if user has previously selected a language
    const savedLanguage = localStorage.getItem(
      LANGUAGE_STORAGE_KEY,
    ) as SupportedLanguage;

    if (savedLanguage && translations[savedLanguage]) {
      setCurrentLanguage(savedLanguage);
    } else {
      // Default to Spanish for now
      setCurrentLanguage("es");
    }
    setHasInitialized(true);
  }, [hasInitialized]);

  const setLanguage = (language: SupportedLanguage) => {
    setCurrentLanguage(language);
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  };

  // El <title>/<meta name="description"> de index.html quedan fijos en
  // español (es lo único que ve un crawler que no espere a que React
  // hidrate) — sin esto, alguien que entra con ?lang=en (ej. el landing de
  // una campaña de ads en EE.UU.) seguía viendo la pestaña en español
  // mientras jugaba, pese a que el resto de la UI sí cambiaba de idioma.
  useEffect(() => {
    if (!hasInitialized) return;
    const t = translations[currentLanguage];
    document.title = t.pageTitle;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.pageDescription);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", t.pageTitle);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", t.pageDescription);
  }, [currentLanguage, hasInitialized]);

  const contextValue: LanguageContextType = {
    currentLanguage,
    setLanguage,
    t: translations[currentLanguage],
    availableLanguages,
  };

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
