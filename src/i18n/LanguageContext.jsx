import React, { createContext, useContext, useState, useEffect } from 'react'

const LanguageContext = createContext()

export const LANGUAGES = {
  en: { code: 'en', name: 'English', flag: '🇺🇸' },
  es: { code: 'es', name: 'Español', flag: '🇪🇸' }
}

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('appLanguage')
    return saved && LANGUAGES[saved] ? saved : 'en'
  })

  useEffect(() => {
    localStorage.setItem('appLanguage', language)
    document.documentElement.lang = language
  }, [language])

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'es' : 'en')
  }

  const value = {
    language,
    setLanguage,
    toggleLanguage,
    isSpanish: language === 'es',
    t: (key) => key // placeholder - will be replaced by useTranslation
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
