export const LANGUAGE_KEY = 'saathi.explanation-language.v1'
export const SUPPORT_LANGUAGE_KEY = 'saathi.support-language.v1'
// saathi: Nepali is the explanation language; English is the alternative.
export const DEFAULT_SUPPORT_LANGUAGE = 'ne'
export const DEFAULT_LANGUAGE = 'ne'

export const supportLanguages = [
  { id: 'ne', label: 'नेपाली', english: 'Nepali' },
]

export const languages = [
  ...supportLanguages,
  { id: 'en', label: 'English', english: 'English' },
]

export const isSupportLanguage = (value) =>
  supportLanguages.some((item) => item.id === value)

export const isLanguage = (value) =>
  value === 'en' || isSupportLanguage(value)

export const getSupportLanguageOption = (value) =>
  supportLanguages.find((item) => item.id === value) ?? supportLanguages[0]

export function readSupportLanguage(storage) {
  try {
    const saved = storage.getItem(SUPPORT_LANGUAGE_KEY)
    if (isSupportLanguage(saved)) return saved
    const active = storage.getItem(LANGUAGE_KEY)
    if (isSupportLanguage(active)) return active
    return DEFAULT_SUPPORT_LANGUAGE
  } catch {
    return DEFAULT_SUPPORT_LANGUAGE
  }
}

export function readLanguage(storage) {
  try {
    const value = storage.getItem(LANGUAGE_KEY)
    if (isLanguage(value)) return value
    return readSupportLanguage(storage)
  } catch {
    return DEFAULT_LANGUAGE
  }
}

export function translate(messages, key, values = {}) {
  // Personalized German course for Lakshmi.
  return (messages[key] ?? key ?? '').replace(/\bartico\b/g, 'German').replace(
    /\{(\w+)\}/g,
    (match, name) => values[name] ?? match,
  )
}
