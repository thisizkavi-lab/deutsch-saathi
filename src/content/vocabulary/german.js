// German vocabulary across 40 curated Artico illustrated topics (A1 to B2/C1).
// Each batch module holds 5 topics:
//   'English key': ['German headword (nouns with der/die/das)', 'plural ("" if none)', 'Nepali meaning', 'optional clean English gloss']

import { vocabBatch as batch01 } from './batches/batch01.js'
import { vocabBatch as batch02 } from './batches/batch02.js'
import { vocabBatch as batch03 } from './batches/batch03.js'
import { vocabBatch as batch04 } from './batches/batch04.js'
import { vocabBatch as batch05 } from './batches/batch05.js'
import { vocabBatch as batch06 } from './batches/batch06.js'
import { vocabBatch as batch07 } from './batches/batch07.js'
import { vocabBatch as batch08 } from './batches/batch08.js'

export const germanVocabulary = {
  ...batch01,
  ...batch02,
  ...batch03,
  ...batch04,
  ...batch05,
  ...batch06,
  ...batch07,
  ...batch08,
}

const ARTICLE = /^(der|die|das) /

export function germanTopic(topic) {
  return germanVocabulary[Number(topic)] ?? null
}

/** German entry for an Artico English term in a topic: { de, plural, ne, en, article } or null. */
export function germanWord(topic, term) {
  const row = germanVocabulary[Number(topic)]?.words?.[term]
  if (!row) return null
  const [de, plural, ne, enOverride] = row
  const article = de.match(ARTICLE)?.[1] ?? null
  const en = enOverride || term.replace(/\s*\(.*?\)\s*/g, ' ').split(' / ')[0].trim()
  return { de, plural, ne, en, article }
}

export const germanTopicNumbers = Object.keys(germanVocabulary).map(Number).sort((a, b) => a - b)

/** German strings that may be spoken directly (topic titles and headwords). */
export const germanSpeakable = new Set([
  ...Object.values(germanVocabulary).map((t) => t.title.de),
  ...Object.values(germanVocabulary).flatMap((t) => Object.values(t.words).map(([de]) => de)),
])

/** Every German headword (for the audio generator). */
export const germanVocabularyLines = [...germanSpeakable].map((de) => de.replace(/ \/ /g, '. '))
