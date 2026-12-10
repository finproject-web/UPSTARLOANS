import { useLanguage } from './LanguageContext'
import { en } from './en'
import { es } from './es'

const translations = { en, es }

export const useTranslation = () => {
  const { language } = useLanguage()
  const t = (key) => {
    return translations[language]?.[key] || translations.en[key] || key
  }
  return { t, language }
}
