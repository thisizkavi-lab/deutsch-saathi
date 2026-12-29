// saathi: German tongue twisters (Zungenbrecher) for Level Zero Study and Practice.
// Source text, meaning and focus come from src/content/foundations/twisters.js; this file adds
// practice chunks (buildSteps), a short sound label and everyday transfer phrases.
// Audio: Google recordings by text when generated (npm run audio), otherwise the browser's German voice.
import twisterContent from '../content/foundations/twisters.js'
import extra from '../content/foundations/twisterPractice.js'
import { germanClipUrl } from './social-fluency/lib/speech'


export const twisterLevels = [
  { number: 1, de: 'Aufwärmen & Grundlaute', en: 'Warm-up & core mouth positions', ne: 'वार्म-अप र आधारभूत मुखको आकार', ja: 'Warm-up & core mouth positions' },
  { number: 2, de: 'Lautkontraste & Beweglichkeit', en: 'Sound contrasts & agility', ne: 'मिल्दाजुल्दा आवाजको स्पष्टता', ja: 'Sound contrasts & agility' },
  { number: 3, de: 'Konsonanten & volle Kontrolle', en: 'Full mouth control & clusters', ne: 'कठिन संयुक्त व्यञ्जन र पूर्ण नियन्त्रण', ja: 'Full mouth control & clusters' },
]

export const twisterCards = twisterContent.items.map((item, i) => {
  const x = extra[item.id] ?? { title: item.id, target: '', buildSteps: [], transfer: [] }
  const buildSteps = [...x.buildSteps.filter((s) => s !== item.de), item.de]
  return {
    id: item.id,
    title: x.title,
    level: item.level,
    phrase: item.de,
    number: String(i + 1).padStart(2, '0'),
    optional: false,
    target: x.target,
    transfer: x.transfer,
    buildSteps,
    meaning: { en: item.en, ne: item.ne },
    meaningJa: item.en,
    why: { en: item.focus.en, ne: item.focus.ne },
    whyEn: item.focus.en,
    whyJa: item.focus.en,
  }
})

// Focus units: the short chunks before the full line (words/short phrases to drill).
const focusUnits = (item) => item.buildSteps.slice(0, -1).map((text, i) => ({ assetId: `${item.id}-f${i + 1}`, text }))
const transferUnits = (item) => item.transfer.map((text, i) => ({ assetId: `${item.id}-t${i + 1}`, text }))

export function twisterAudioClip(item, selection = { kind: 'study' }) {
  if (!item || !selection) return null
  let text = null
  if (selection.kind === 'study') text = item.phrase
  else if (selection.kind === 'practice') text = item.buildSteps[selection.step] ?? null
  else if (selection.kind === 'focus') text = focusUnits(item)[selection.index]?.text ?? null
  else if (selection.kind === 'transfer') text = transferUnits(item)[selection.index]?.text ?? null
  if (!text) return null
  const slow = selection.kind === 'practice' && selection.delivery !== 'natural'
  return { assetId: `${item.id}:${selection.kind}`, src: germanClipUrl(text), text, delivery: slow ? 'careful' : 'natural', status: 'generated' }
}

export const twisterAudioSource = (item, step = null, delivery = 'careful') =>
  twisterAudioClip(item, step === null ? { kind: 'study' } : { kind: 'practice', step, delivery })?.src ?? null

export const twisterAudioGroups = (item) => ({ focusUnits: focusUnits(item), transfer: transferUnits(item) })

// Every German line spoken here (for the audio generator).
export const twisterSpeechLines = twisterCards.flatMap((c) => [c.phrase, ...c.buildSteps, ...c.transfer])
