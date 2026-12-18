"use client";

import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useSyncExternalStore } from "react";
import { LANG_STORAGE_KEY } from "@/data/site";
import { ui, type UIStrings } from "@/data/ui";
import type { Lang } from "@/lib/types";

const DEFAULT_LANG: Lang = "ar";

// Tiny external store over localStorage, with an in-memory fallback when storage is unavailable.
const listeners = new Set<() => void>();
let memoryLang: Lang | null = null;

function readLang(): Lang {
  try {
    const stored = localStorage.getItem(LANG_STORAGE_KEY);
    if (stored === "ar" || stored === "en") return stored;
  } catch {
    /* storage blocked */
  }
  return memoryLang ?? DEFAULT_LANG;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === LANG_STORAGE_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function writeLang(lang: Lang) {
  memoryLang = lang;
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    /* storage blocked */
  }
  listeners.forEach((l) => l());
}

/** Applies lang/dir to <html>. Mirrors LANG_BOOT_SCRIPT (src/lib/lang-boot.ts), which handles first paint. */
function applyDocumentLang(lang: Lang) {
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";
}

interface LanguageContextValue {
  lang: Lang;
  t: UIStrings;
  isRTL: boolean;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribe, readLang, () => DEFAULT_LANG);

  useLayoutEffect(() => {
    applyDocumentLang(lang);
  }, [lang]);

  const setLang = useCallback((next: Lang) => writeLang(next), []);
  const toggleLang = useCallback(() => writeLang(readLang() === "ar" ? "en" : "ar"), []);

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, t: ui[lang], isRTL: lang === "ar", setLang, toggleLang }),
    [lang, setLang, toggleLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside <LanguageProvider>");
  return ctx;
}
