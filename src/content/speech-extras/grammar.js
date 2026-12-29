// German lines spoken by Essential Grammar (100 chapters: heroes, more examples, and dialogues).
// Uses the exact same normalization as src/web/grammar/grammarAudio.ts.
import { chapters as s01 } from '../../web/grammar/sections/section01.js'
import { chapters as s02 } from '../../web/grammar/sections/section02.js'
import { chapters as s03 } from '../../web/grammar/sections/section03.js'
import { chapters as s04 } from '../../web/grammar/sections/section04.js'
import { chapters as s05 } from '../../web/grammar/sections/section05.js'
import { chapters as s06 } from '../../web/grammar/sections/section06.js'
import { chapters as s07 } from '../../web/grammar/sections/section07.js'
import { chapters as s08 } from '../../web/grammar/sections/section08.js'
import { chapters as s09 } from '../../web/grammar/sections/section09.js'
import { chapters as s10 } from '../../web/grammar/sections/section10.js'

function normalizeGrammarSpeech(text) {
  return String(text ?? '')
    .replace(/\s*(?:->|→|↔|<->)\s*/g, '. ')
    .replace(/\s*\/\s*/g, ', ')
    .replace(/\s+/g, ' ')
    .trim()
}

const allChapters = [...s01, ...s02, ...s03, ...s04, ...s05, ...s06, ...s07, ...s08, ...s09, ...s10]
const items = []

for (const ch of allChapters) {
  for (const pt of ch.points ?? []) {
    for (const h of pt.heroes ?? []) {
      const text = normalizeGrammarSpeech((h.parts ?? []).map((p) => p.text).join(''))
      if (text) items.push({ text, style: 'sentence', track: 'grammar' })
    }
    for (const m of pt.moreExamples ?? []) {
      const text = normalizeGrammarSpeech((m.parts ?? []).map((p) => p.text).join(''))
      if (text) items.push({ text, style: 'sentence', track: 'grammar' })
    }
    for (const d of pt.dialogue ?? []) {
      const text = normalizeGrammarSpeech((d.parts ?? []).map((p) => p.text).join(''))
      if (text) items.push({ text, style: 'sentence', track: 'grammar' })
    }
  }
}

export default items
