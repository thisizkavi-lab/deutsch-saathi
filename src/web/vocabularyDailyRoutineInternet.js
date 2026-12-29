import manifest from './vocabularyDailyRoutineSources.json'

// Original Artico illustrations take precedence for the requested Daily Routines cards.
// "wash the dishes" is an editorial alias of "do the dishes", so both use one scene.
const articoScenes = {
  'run errands': 'run-errands-artico-v3.webp',
  'clear the table': 'clear-the-table-artico-v1.webp',
  'dishes': 'dishes-artico-v1.webp',
  'do the dishes': 'do-the-dishes-artico-v1.webp',
  'do the laundry': 'do-laundry-artico-v1.webp',
}

// saathi: artwork that is referenced but not present in public/vocabulary-curated-04/ → falls through to vocabularyDailyRoutineExtra / vocabularyAiScene.
const MISSING_ART = new Set([
  'shower.webp', 'take-a-shower-have-a-shower-also-common-in-uk.webp',
  'make-the-bed.webp', 'take-out-the-trash.webp', 'call-your-family.webp',
  'go-to-bed.webp', 'read-a-newspaper.webp',
])

export function vocabularyDailyRoutineInternet(term, chapter) {
  if (chapter !== 4) return null
  const key = String(term).toLocaleLowerCase('en').trim()
  const original = manifest.aliases[key] || key
  const illustration = articoScenes[original]
  if (illustration) {
    return {
      type: 'png',
      src: import.meta.env.BASE_URL + 'vocabulary-curated-04/' + illustration,
    }
  }
  const photo = manifest.entries[original]
  if (!photo) return null
  const artFile = photo.file + '.webp'
  if (MISSING_ART.has(artFile)) return null
  return {
    type: 'png',
    src: import.meta.env.BASE_URL + 'vocabulary-curated-04/' + artFile,
  }
}
