import { useEffect, useState } from "react";
import { messages } from "./messages.js";
import LanguageContext from "./language-context.js";
const STORAGE_KEY = "thomas-portfolio-language";

function getInitialLanguage() {
  try {
    const savedLanguage = window.localStorage.getItem(STORAGE_KEY);
    if (savedLanguage === "id" || savedLanguage === "en") return savedLanguage;
  } catch {
    // Keep the site usable when browser storage is unavailable.
  }

  return "id";
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // The selected language still applies for the current session.
    }
  }, [language]);

  function setLanguage(nextLanguage) {
    if (nextLanguage === "id" || nextLanguage === "en") {
      setLanguageState(nextLanguage);
    }
  }

  function t(key) {
    const value = key
      .split(".")
      .reduce((current, part) => current?.[part], messages[language]);
    return value ?? key;
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}
