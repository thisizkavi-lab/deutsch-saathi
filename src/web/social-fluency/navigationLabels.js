// saathi: navigation labels are derived from the compiled German course (catalog.json).
import catalogData from './catalog.json'

const labels = (en, ja, ne, zh, ko) => ({ en, ja, ne, zh, ko })
const fromGloss = (g) => labels(g?.en ?? '', g?.en ?? '', g?.ne ?? g?.en ?? '', g?.en ?? '', g?.en ?? '')

export const unitGermanLabels = Object.fromEntries(
  catalogData.units.map((unit) => [unit.roman, unit.summary || unit.title]),
)

export const unitLabels = Object.fromEntries(
  catalogData.units.map((unit) => [unit.roman, fromGloss(unit.localizedTitle)]),
)

export const topicLabels = Object.fromEntries(
  catalogData.units.flatMap((unit) =>
    unit.subunits.map((sub) => [`${unit.roman}.${sub.letter}`, fromGloss(sub.localizedTitle)]),
  ),
)

export const chapterGermanLabels = Object.fromEntries(
  catalogData.units.flatMap((unit) =>
    unit.subunits.flatMap((sub) =>
      sub.lessons.map((lesson) => [lesson.lessonNumber, lesson.localizedTitle.en]),
    ),
  ),
)

export const chapterSupportLabels = Object.fromEntries(
  catalogData.units.flatMap((unit) =>
    unit.subunits.flatMap((sub) =>
      sub.lessons.map((lesson) => [lesson.lessonNumber, fromGloss(lesson.label)]),
    ),
  ),
)

// Chapter labels show the German title first, with its meaning in the explanation language.
export const chapterLabels = Object.fromEntries(
  catalogData.units.flatMap((unit) =>
    unit.subunits.flatMap((sub) =>
      sub.lessons.map((lesson) => [
        lesson.lessonNumber,
        fromGloss({
          en: `${lesson.localizedTitle.en} · ${lesson.label.en}`,
          ne: `${lesson.localizedTitle.ne} · ${lesson.label.ne}`,
        }),
      ]),
    ),
  ),
)

export function socialChapterGermanTitle(id) {
  return chapterGermanLabels[Number(id)] ?? ''
}

export function socialChapterSupportTitle(id, lang = 'en') {
  const entry = chapterSupportLabels[Number(id)]
  return entry?.[lang] ?? entry?.en ?? ''
}

export function socialChapterTitle(id, lang = 'en') {
  const entry = chapterLabels[Number(id)]
  return entry?.[lang] ?? entry?.en ?? ''
}

export function socialUnitGermanTitle(roman) {
  return unitGermanLabels[roman] ?? ''
}

export function socialUnitSupportTitle(roman, lang = 'en') {
  const entry = unitLabels[roman]
  return entry?.[lang] ?? entry?.en ?? ''
}

export function socialUnitTitle(roman, lang = 'en') {
  const de = socialUnitGermanTitle(roman)
  const support = socialUnitSupportTitle(roman, lang)
  return support && support !== de ? `${de} · ${support}` : de || support
}

// "Part" is a learner-facing label. Roman keys still identify the underlying
// course groups, exercise metadata, and bookmarks.
export const partIds = ['I', 'II', 'III', 'IV', 'V']
// saathi: course parts are CEFR levels (A1, A2, B1) plus the Goethe exam.
const partShort = (n, lang) => catalogData.units[n-1]?.short?.[lang] ?? catalogData.units[n-1]?.short?.en ?? String(n)
const localPartFormats = {
  en: n => partShort(n, 'en'),
  ja: n => partShort(n, 'en'),
  ne: n => partShort(n, 'ne'),
  zh: n => partShort(n, 'en'),
  ko: n => partShort(n, 'en'),
}
export const socialPartsName = labels('Levels', 'Levels', 'तहहरू', 'Levels', 'Levels')

export function socialPartLabel(roman, lang = 'en') {
  const number = partIds.indexOf(roman) + 1
  const format = Object.hasOwn(localPartFormats, lang) ? localPartFormats[lang] : localPartFormats.en
  return number ? format(number) : ''
}

export function socialPartAliases(roman) {
  const aliases = Object.keys(localPartFormats).map(lang => socialPartLabel(roman, lang))
  const number = partIds.indexOf(roman) + 1
  return number ? [...aliases, partShort(number, 'en')] : []
}
