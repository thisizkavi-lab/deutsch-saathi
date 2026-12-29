// Shared deterministic multi-speaker voice & acoustic style assignment for Goethe-Zertifikat
// Hören clips and Sprechen dialogues (Vertex AI gemini-3.8-flash-tts, de-DE Hochdeutsch).
//
// Rules:
// - Lakshmi (20yo learner) ALWAYS uses 'Leda' (youthful, warm 20yo female voice).
// - Every distinct speaker within a clip/dialogue gets a distinct, consistent native German
//   voice so multi-speaker conversations and 3-speaker B1/B2/C1 radio debates ("Wer sagt was?")
//   sound authentic and easy to tell apart just like the real Goethe exam.

export const FEMALE_VOICES = ['Leda', 'Kore', 'Aoede']
export const MALE_VOICES = ['Puck', 'Orus', 'Charon']

const MALE_SPEAKER_RX = /\b(herr|moderator(?!in)|sprecher(?!in)|prüfer(?!in)|arzt(?!in)|leiter(?!in)|meister|vater|bruder|sohn|onkel|mann|kunde(?!in)|chef(?!in))\b/i
const FEMALE_SPEAKER_RX = /\b(frau|moderatorin|sprecherin|prüferin|ärztin|leiterin|mutter|schwester|tochter|tante|kundin|chefin|lakshmi)\b/i

export function inferTurnGender(turn) {
  if (turn?.gender === 'male' || turn?.gender === 'female') return turn.gender
  const sp = String(turn?.speaker || '')
  if (FEMALE_SPEAKER_RX.test(sp)) return 'female'
  if (MALE_SPEAKER_RX.test(sp)) return 'male'
  return 'female'
}

/**
 * Assigns a deterministic Gemini 3.8 TTS voiceName to every turn in a clip or dialogue.
 * Preserves the same voice whenever the same speaker talks again in that clip.
 */
export function assignExamVoices(turns = []) {
  const speakerMap = new Map()
  let fIdx = 0
  let mIdx = 0

  // Reserve 'Leda' first if Lakshmi appears anywhere in this list
  const hasLakshmi = turns.some((t) => /lakshmi/i.test(String(t?.speaker || '')))
  if (hasLakshmi) {
    fIdx = 1 // Other female speakers start at 'Kore' so Lakshmi uniquely owns 'Leda'
  }

  return turns.map((turn) => {
    const speaker = String(turn?.speaker || 'Sprecherin').trim()
    const gender = inferTurnGender(turn)
    const key = `${gender}:${speaker.toLowerCase()}`

    let voiceName = speakerMap.get(key)
    if (!voiceName) {
      if (/lakshmi/i.test(speaker)) {
        voiceName = 'Leda'
      } else if (gender === 'male') {
        voiceName = MALE_VOICES[mIdx % MALE_VOICES.length]
        mIdx += 1
      } else {
        voiceName = FEMALE_VOICES[fIdx % FEMALE_VOICES.length]
        fIdx += 1
      }
      speakerMap.set(key, voiceName)
    }

    return {
      ...turn,
      voiceGender: gender,
      voiceName,
    }
  })
}

export function inferExamStyleKey({ partTitle = '', clipLabel = '', speaker = '', isSpeaking = false } = {}) {
  if (isSpeaking && /lakshmi/i.test(speaker)) return 'lakshmi'
  const ctx = `${partTitle} ${clipLabel} ${speaker}`.toLowerCase()
  if (/durchsage|ansage|bahnhof|flughafen|kaufhaus|lautsprecher|gleis/.test(ctx)) return 'announcement'
  if (/anrufbeantworter|telefon|mailbox|nachricht/.test(ctx)) return 'voicemail'
  if (/radio|diskussion|interview|podcast|rezension|beitrag|moderator/.test(ctx)) return 'radio'
  if (/führung|vortrag|information|museum|briefing|studie/.test(ctx)) return 'lecture'
  if (isSpeaking) return 'speaking'
  return 'dialogue'
}
