// Ruthless validator for Goethe-Zertifikat A1–C2 Exam Walkthroughs (75 Teile across 6 levels).
// Verifies exact official Teil counts, exact 1x/2x audio play rules, verbatim ordered mark offsets,
// complete answer keys & per-option explanations, zero Devanagari in German, plain EN, natural Kathmandu NE.

import { EXAM_LEVELS } from '../src/content/exam/catalog.js'
import { loadExamWalkthrough } from '../src/content/exam/walkthroughs/index.js'

const DEVANAGARI_RX = /[\u0900-\u097F]/
const LEGACY_RX = /\b(Asha|Gurung)\b/i
const BANNED_NE = [
  'सप्ताहन्त', 'अन्तर्वार्ता', 'विद्यालय', 'विश्वविद्यालय', 'अभिवादन', 'शुभ प्रभात',
  'किराया', 'खरीदारी', 'दोस्त', 'वक्त', 'पसंद', 'मुश्किल', 'जरूरी', 'ज्यादा',
  'इंतजार', 'शुक्रिया', 'आसान', 'लेकिन', 'क्योंकि', 'मगर', 'शायद', 'इम्तिहान',
  'तत्पश्चात्', 'यद्यपि', 'तथापि', 'अतः',
]
const BANNED_EN_RX = /\b(utilize|facilitate|aforementioned|syntactic|morphological|lexical item|interlocutor|utterance|epistemic|deontic|collocation|pragmatic|nominalization)\b/i
const VALID_KINDS = new Set(['trap', 'clue', 'answer'])

const levelArgIdx = process.argv.indexOf('--level')
const onlyLevel = levelArgIdx >= 0 ? process.argv[levelArgIdx + 1]?.toLowerCase() : null

const errors = []
let totalTeile = 0
let totalQuestions = 0

function checkBilingual(where, obj) {
  if (!obj || typeof obj.en !== 'string' || !obj.en.trim()) {
    errors.push(`${where}: missing en`)
  } else {
    if (BANNED_EN_RX.test(obj.en)) errors.push(`${where}: stiff EN jargon in "${obj.en.slice(0, 70)}"`)
    if (LEGACY_RX.test(obj.en)) errors.push(`${where}: legacy Asha/Gurung in EN`)
  }
  if (!obj || typeof obj.ne !== 'string' || !obj.ne.trim()) {
    errors.push(`${where}: missing ne`)
  } else {
    for (const w of BANNED_NE) {
      if (obj.ne.includes(w)) errors.push(`${where}: banned NE term "${w}" in "${obj.ne.slice(0, 70)}"`)
    }
  }
}

function checkGerman(where, text) {
  if (typeof text !== 'string' || !text.trim()) {
    errors.push(`${where}: missing German text`)
    return
  }
  if (DEVANAGARI_RX.test(text)) errors.push(`${where}: Devanagari leaked inside German text`)
  if (LEGACY_RX.test(text)) errors.push(`${where}: legacy Asha/Gurung in German text`)
}

function checkMarks(where, text, marks) {
  if (!marks) return
  if (!Array.isArray(marks)) {
    errors.push(`${where}: marks must be an array`)
    return
  }
  let cursor = 0
  marks.forEach((m, i) => {
    if (!Array.isArray(m) || m.length < 2) {
      errors.push(`${where}.marks[${i}]: must be [phrase, kind]`)
      return
    }
    const [phrase, kind] = m
    if (!VALID_KINDS.has(kind)) errors.push(`${where}.marks[${i}]: invalid kind "${kind}"`)
    if (!phrase || typeof phrase !== 'string') {
      errors.push(`${where}.marks[${i}]: empty phrase`)
      return
    }
    const idx = text.indexOf(phrase, cursor)
    if (idx < 0) {
      errors.push(`${where}.marks[${i}]: phrase "${phrase}" NOT found in order inside text`)
    } else {
      cursor = idx + phrase.length
    }
  })
}

function checkProtocol(where, protocol) {
  if (!Array.isArray(protocol) || protocol.length !== 3) {
    errors.push(`${where}: protocol must have exactly 3 steps`)
    return
  }
  protocol.forEach((p, i) => {
    checkBilingual(`${where}.protocol[${i}].label`, p.label)
    checkBilingual(`${where}.protocol[${i}]`, p)
  })
}

function checkQuestions(where, questions) {
  if (!Array.isArray(questions) || questions.length < 1) {
    errors.push(`${where}: must have >= 1 question`)
    return
  }
  questions.forEach((q, qi) => {
    totalQuestions += 1
    const qPath = `${where}.q[${qi}]`
    checkGerman(`${qPath}.prompt`, q.prompt)
    if (!Array.isArray(q.options) || q.options.length < 2) {
      errors.push(`${qPath}: need >= 2 options`)
      return
    }
    const keys = q.options.map((o) => o.key)
    if (!keys.includes(q.answer)) {
      errors.push(`${qPath}: answer "${q.answer}" not in options [${keys.join(', ')}]`)
    }
    if (!q.trapTag?.de || !q.trapTag?.en || !q.trapTag?.ne) {
      errors.push(`${qPath}: missing trapTag {de, en, ne}`)
    } else {
      checkGerman(`${qPath}.trapTag.de`, q.trapTag.de)
      checkBilingual(`${qPath}.trapTag`, q.trapTag)
    }
    for (const k of keys) {
      if (!q.whyOptions?.[k]) errors.push(`${qPath}: missing whyOptions["${k}"]`)
      else checkBilingual(`${qPath}.whyOptions["${k}"]`, q.whyOptions[k])
    }
    if (q.evidence) checkGerman(`${qPath}.evidence`, q.evidence)
  })
}

for (const exam of EXAM_LEVELS) {
  if (onlyLevel && exam.id !== onlyLevel) continue
  const data = await loadExamWalkthrough(exam.id)
  if (!data) {
    errors.push(`${exam.id}: failed to load walkthrough file`)
    continue
  }

  // 1. Hören
  const expH = exam.skills.hoeren.parts
  if (!Array.isArray(data.hoeren) || data.hoeren.length !== expH.length) {
    errors.push(`${exam.id}.hoeren: expected ${expH.length} Teile, got ${data.hoeren?.length ?? 0}`)
  } else {
    data.hoeren.forEach((part, idx) => {
      totalTeile += 1
      const pPath = `${exam.id}.hoeren.T${part.teil}`
      const expectedPlays = expH[idx].plays === '1×' ? 1 : 2
      if (part.plays !== expectedPlays) {
        errors.push(`${pPath}: plays=${part.plays} does not match official ${expectedPlays}×`)
      }
      checkGerman(`${pPath}.directionsDe`, part.directionsDe)
      if (part.scenario) {
        checkGerman(`${pPath}.scenario.de`, part.scenario.de)
        checkBilingual(`${pPath}.scenario`, part.scenario)
      }
      if (!Array.isArray(part.turns) || part.turns.length < 1) {
        errors.push(`${pPath}: missing turns`)
      } else {
        part.turns.forEach((t, ti) => {
          checkGerman(`${pPath}.turns[${ti}]`, t.de)
          checkMarks(`${pPath}.turns[${ti}]`, t.de, t.marks)
        })
      }
      checkQuestions(pPath, part.questions)
      checkProtocol(pPath, part.protocol)
    })
  }

  // 2. Lesen
  const expL = exam.skills.lesen.parts
  if (!Array.isArray(data.lesen) || data.lesen.length !== expL.length) {
    errors.push(`${exam.id}.lesen: expected ${expL.length} Teile, got ${data.lesen?.length ?? 0}`)
  } else {
    data.lesen.forEach((part) => {
      totalTeile += 1
      const pPath = `${exam.id}.lesen.T${part.teil}`
      checkGerman(`${pPath}.directionsDe`, part.directionsDe)
      const doc = part.document
      if (!doc) errors.push(`${pPath}: missing document`)
      else if (doc.docType === 'ads' || doc.docType === 'opinions') {
        if (!Array.isArray(doc.cards) || doc.cards.length < 3) errors.push(`${pPath}: need >= 3 cards`)
        else doc.cards.forEach((c, ci) => {
          checkGerman(`${pPath}.cards[${ci}]`, c.de)
          checkMarks(`${pPath}.cards[${ci}]`, c.de, c.marks)
        })
      } else {
        if (!Array.isArray(doc.paragraphs) || doc.paragraphs.length < 1) errors.push(`${pPath}: need >= 1 paragraph`)
        else doc.paragraphs.forEach((p, pi) => {
          checkGerman(`${pPath}.paragraphs[${pi}]`, p.de)
          checkMarks(`${pPath}.paragraphs[${pi}]`, p.de, p.marks)
        })
      }
      checkQuestions(pPath, part.questions)
      checkProtocol(pPath, part.protocol)
    })
  }

  // 3. Schreiben
  const expW = exam.skills.schreiben.parts
  if (!Array.isArray(data.schreiben) || data.schreiben.length !== expW.length) {
    errors.push(`${exam.id}.schreiben: expected ${expW.length} Teile, got ${data.schreiben?.length ?? 0}`)
  } else {
    data.schreiben.forEach((part) => {
      totalTeile += 1
      const pPath = `${exam.id}.schreiben.T${part.teil}`
      checkGerman(`${pPath}.directionsDe`, part.directionsDe)
      if (part.taskType === 'form') {
        checkGerman(`${pPath}.scenario`, part.scenario?.de)
        checkMarks(`${pPath}.scenario`, part.scenario?.de || '', part.scenario?.marks)
        if (!Array.isArray(part.fields) || part.fields.length !== 5) errors.push(`${pPath}: form must have 5 fields`)
        else part.fields.forEach((f, fi) => checkBilingual(`${pPath}.fields[${fi}].why`, f.why))
      } else if (part.taskType === 'paraphrase') {
        if (!Array.isArray(part.passages) || part.passages.length < 3) errors.push(`${pPath}: paraphrase needs >= 3 passages`)
        else part.passages.forEach((p, pi) => {
          checkGerman(`${pPath}.passages[${pi}].original`, p.original)
          checkMarks(`${pPath}.passages[${pi}]`, p.original, p.marks)
          checkGerman(`${pPath}.passages[${pi}].model`, p.model)
          checkBilingual(`${pPath}.passages[${pi}].why`, p.why)
        })
      } else {
        if (!Array.isArray(part.bullets) || part.bullets.length < 2) errors.push(`${pPath}: need >= 2 bullets`)
        else part.bullets.forEach((b, bi) => { checkGerman(`${pPath}.bullets[${bi}].de`, b.de); checkBilingual(`${pPath}.bullets[${bi}]`, b) })
        if (!part.model100?.text || !part.model65?.text) errors.push(`${pPath}: missing model100 or model65`)
        else {
          checkGerman(`${pPath}.model100`, part.model100.text)
          checkMarks(`${pPath}.model100`, part.model100.text, part.model100.marks)
          checkBilingual(`${pPath}.model100.why`, part.model100.why)
          checkGerman(`${pPath}.model65`, part.model65.text)
          checkMarks(`${pPath}.model65`, part.model65.text, part.model65.marks)
          checkBilingual(`${pPath}.model65.why`, part.model65.why)
        }
      }
      checkProtocol(pPath, part.protocol)
    })
  }

  // 4. Sprechen
  const expS = exam.skills.sprechen.parts
  if (!Array.isArray(data.sprechen) || data.sprechen.length !== expS.length) {
    errors.push(`${exam.id}.sprechen: expected ${expS.length} Teile, got ${data.sprechen?.length ?? 0}`)
  } else {
    data.sprechen.forEach((part) => {
      totalTeile += 1
      const pPath = `${exam.id}.sprechen.T${part.teil}`
      checkGerman(`${pPath}.directionsDe`, part.directionsDe)
      checkBilingual(`${pPath}.modeLabel`, part.modeLabel)
      if (!Array.isArray(part.cards) || part.cards.length < 2) errors.push(`${pPath}: need >= 2 cards`)
      if (!Array.isArray(part.modelTurns) || part.modelTurns.length < 1) errors.push(`${pPath}: missing modelTurns`)
      else part.modelTurns.forEach((t, ti) => {
        checkGerman(`${pPath}.modelTurns[${ti}]`, t.de)
        checkMarks(`${pPath}.modelTurns[${ti}]`, t.de, t.marks)
      })
      if (part.partnerCues) {
        part.partnerCues.forEach((c, ci) => {
          checkGerman(`${pPath}.partnerCues[${ci}]`, c.de)
          checkBilingual(`${pPath}.partnerCues[${ci}]`, c)
        })
      }
      if (part.examinerWatch) checkBilingual(`${pPath}.examinerWatch`, part.examinerWatch)
      checkProtocol(pPath, part.protocol)
    })
  }
}

console.log(`Validated exam walkthroughs: ${totalTeile} Teile · ${totalQuestions} decoded questions · Errors: ${errors.length}`)
if (errors.length) {
  console.error(errors.slice(0, 60).join('\n'))
  process.exit(1)
}
