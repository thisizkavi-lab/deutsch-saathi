// German lines spoken by the Exam track (A1–C2):
// Core Course dialogues, grammar examples, chapter vocabulary, Redemittel,
// Exam Shadowing phrases, and Goethe Hören / Sprechen walkthrough audio turns.
import { A1_LESSONS } from '../exam/lessons/a1.js'
import { A2_LESSONS } from '../exam/lessons/a2.js'
import { B1_LESSONS } from '../exam/lessons/b1.js'
import { B2_LESSONS } from '../exam/lessons/b2.js'
import { C1_LESSONS } from '../exam/lessons/c1.js'
import { C2_LESSONS } from '../exam/lessons/c2.js'
import { A1_SHADOWING } from '../exam/shadowing/a1.js'
import { A2_SHADOWING } from '../exam/shadowing/a2.js'
import { B1_SHADOWING } from '../exam/shadowing/b1.js'
import { B2_SHADOWING } from '../exam/shadowing/b2.js'
import { C1_SHADOWING } from '../exam/shadowing/c1.js'
import { C2_SHADOWING } from '../exam/shadowing/c2.js'
import { EXAM_REDEMITTEL } from '../exam/redemittel.js'
import { WALKTHROUGH_A1 } from '../exam/walkthroughs/a1.js'
import { WALKTHROUGH_A2 } from '../exam/walkthroughs/a2.js'
import { WALKTHROUGH_B1 } from '../exam/walkthroughs/b1.js'
import { WALKTHROUGH_B2 } from '../exam/walkthroughs/b2.js'
import { WALKTHROUGH_C1 } from '../exam/walkthroughs/c1.js'
import { WALKTHROUGH_C2 } from '../exam/walkthroughs/c2.js'

const items = []
const add = (text, style = 'sentence') => {
  if (typeof text === 'string' && text.trim()) items.push({ text: text.trim(), style, track: 'exam' })
}

for (const levelLessons of [A1_LESSONS, A2_LESSONS, B1_LESSONS, B2_LESSONS, C1_LESSONS, C2_LESSONS]) {
  for (const ch of Object.values(levelLessons ?? {})) {
    for (const d of ch.dialogues ?? []) {
      for (const t of d.turns ?? []) add(t.de, 'sentence')
    }
    for (const g of ch.grammar ?? []) {
      for (const ex of g.examples ?? []) add(ex.de, 'sentence')
    }
    for (const v of ch.vocabulary ?? []) {
      add(v.de, 'word')
    }
  }
}

for (const levelMap of Object.values(EXAM_REDEMITTEL ?? {})) {
  for (const secs of Object.values(levelMap ?? {})) {
    for (const sec of secs ?? []) {
      for (const phrase of sec.phrases ?? []) add(phrase, 'sentence')
    }
  }
}

for (const levelShadow of [A1_SHADOWING, A2_SHADOWING, B1_SHADOWING, B2_SHADOWING, C1_SHADOWING, C2_SHADOWING]) {
  for (const ch of Object.values(levelShadow ?? {})) {
    for (const p of ch.phrases ?? []) add(p.de, 'sentence')
  }
}

for (const wt of [WALKTHROUGH_A1, WALKTHROUGH_A2, WALKTHROUGH_B1, WALKTHROUGH_B2, WALKTHROUGH_C1, WALKTHROUGH_C2]) {
  for (const part of wt?.hoeren ?? []) {
    for (const t of part.turns ?? []) add(t.de, 'sentence')
  }
  for (const part of wt?.sprechen ?? []) {
    for (const c of part.partnerCues ?? []) add(c.de, 'sentence')
    for (const m of part.modelTurns ?? []) add(m.de, 'sentence')
  }
}

export default items
