"use client"

import React, { createContext, useContext, useEffect, useState } from "react"
import en from "@/locales/en.json"
import ar from "@/locales/ar.json"

export type Locale = "en" | "ar"
export type Direction = "ltr" | "rtl"

type Translations = typeof en

interface LanguageContextType {
  locale: Locale
  dir: Direction
  setLocale: (locale: Locale) => void
  toggleLanguage: () => void
  t: (path: string) => string
}

const dictionaries: Record<Locale, Translations> = { en, ar: ar as Translations }

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en")

  useEffect(() => {
    const savedLocale = localStorage.getItem("app_lang") as Locale
    if (savedLocale === "ar" || savedLocale === "en") {
      setLocaleState(savedLocale)
      applyDirection(savedLocale)
    }
  }, [])

  const applyDirection = (lang: Locale) => {
    const direction: Direction = lang === "ar" ? "rtl" : "ltr"
    document.documentElement.dir = direction
    document.documentElement.lang = lang
  }

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale)
    localStorage.setItem("app_lang", newLocale)
    document.cookie = `NEXT_LOCALE=${newLocale}; path=/; max-age=31536000`
    applyDirection(newLocale)
  }

  const toggleLanguage = () => {
    setLocale(locale === "en" ? "ar" : "en")
  }

  const t = (path: string): string => {
    const keys = path.split(".")
    let current: any = dictionaries[locale] || dictionaries.en

    for (const key of keys) {
      if (current && typeof current === "object" && key in current) {
        current = current[key]
      } else {
        // Fallback to English if missing
        let fallback: any = dictionaries.en
        for (const k of keys) {
          if (fallback && typeof fallback === "object" && k in fallback) {
            fallback = fallback[k]
          } else {
            return path
          }
        }
        return typeof fallback === "string" ? fallback : path
      }
    }

    return typeof current === "string" ? current : path
  }

  const dir: Direction = locale === "ar" ? "rtl" : "ltr"

  return (
    <LanguageContext.Provider
      value={{
        locale,
        dir,
        setLocale,
        toggleLanguage,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

export function useTranslation() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useTranslation must be used within a LanguageProvider")
  }
  return context
}
