// Strict Official-Spec Validator for all 22 Full Goethe-Zertifikat A1–C2 Examinations.
// Enforces exact official item counts per Teil & total (A1: 15/15, A2: 20/20, B1-C2: 30/30),
// sequential numbering 1..N, exact 1x/2x audio play rules, B1 Lesen Teil 3 "0" no-match trap,
// verbatim ordered marks, plain EN, natural Kathmandu NE, and zero Asha/Gurung/Devanagari leaks.

import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { MOCK_CATALOG, loadExamMock } from '../src/content/exam/mocks/index.js'

const OFFICIAL_COUNTS = {
  a1: {
    hoeren: { minutes: 20, transferMin: 5, parts: [6, 4, 5], plays: [2, 1, 2] },
    lesen: { minutes: 25, parts: [5, 5, 5] },
    schreiben: { minutes: 20, count: 2 },
    sprechen: { prepMin: 0, count: 3 },
  },
  a2: {
    hoeren: { minutes: 30, transferMin: 3, parts: [5, 5, 5, 5], plays: [2, 1, 1, 2] },
    lesen: { minutes: 30, parts: [5, 5, 5, 5] },
    schreiben: { minutes: 30, count: 2 },
    sprechen: { prepMin: 0, count: 3 },
  },
  b1: {
    hoeren: { minutes: 40, transferMin: 5, parts: [10, 5, 7, 8], plays: [2, 1, 1, 2] },
    lesen: { minutes: 65, parts: [6, 6, 7, 7, 4] },
    schreiben: { minutes: 60, count: 3 },
    sprechen: { prepMin: 15, count: 3 },
  },
  b2: {
    hoeren: { minutes: 40, transferMin: 5, parts: [10, 6, 6, 8], plays: [1, 2, 1, 2] },
    lesen: { minutes: 65, parts: [9, 6, 6, 6, 3] },
    schreiben: { minutes: 75, count: 2 },
    sprechen: { prepMin: 15, count: 2 },
  },
  c1: {
    hoeren: { minutes: 40, transferMin: 3, parts: [6, 9, 8, 7], plays: [1, 2, 1, 2] },
    lesen: { minutes: 65, parts: [8, 7, 8, 7] },
    schreiben: { minutes: 75, count: 2 },
    sprechen: { prepMin: 20, count: 2 },
  },
  c2: {
    hoeren: { minutes: 35, transferMin: 3, parts: [15, 5, 10], plays: [1, 1, 2] },
    lesen: { minutes: 80, parts: [10, 6, 6, 8] },
    schreiben: { minutes: 80, count: 2 },
    sprechen: { prepMin: 15, count: 2 },
  },
}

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

const idArgIdx = process.argv.indexOf('--id')
const onlyId = idArgIdx >= 0 ? process.argv[idArgIdx + 1]?.toLowerCase() : null
const lvArgIdx = process.argv.indexOf('--level')
const onlyLevel = lvArgIdx >= 0 ? process.argv[lvArgIdx + 1]?.toLowerCase() : null
const fileArgIdx = process.argv.indexOf('--file')
const onlyFile = fileArgIdx >= 0 ? process.argv[fileArgIdx + 1] : null

const errors = []
let mocksChecked = 0
let totalHItems = 0
let totalLItems = 0
let totalWTasks = 0
let totalSParts = 0

function checkGerman(where, text) {
  if (typeof text !== 'string' || !text.trim()) {
    errors.push(`${where}: empty German text`)
    return
  }
  if (DEVANAGARI_RX.test(text)) errors.push(`${where}: Devanagari inside German`)
  if (LEGACY_RX.test(text)) errors.push(`${where}: legacy Asha/Gurung in German`)
}

function checkBilingual(where, obj) {
  if (!obj || typeof obj.en !== 'string' || !obj.en.trim()) {
    errors.push(`${where}: missing en`)
  } else {
    if (BANNED_EN_RX.test(obj.en)) errors.push(`${where}: stiff EN jargon in "${obj.en.slice(0, 60)}"`)
    if (LEGACY_RX.test(obj.en)) errors.push(`${where}: legacy Asha/Gurung in EN`)
  }
  if (!obj || typeof obj.ne !== 'string' || !obj.ne.trim()) {
    errors.push(`${where}: missing ne`)
  } else {
    for (const w of BANNED_NE) {
      if (obj.ne.includes(w)) errors.push(`${where}: banned NE "${w}"`)
    }
  }
}

function checkMarks(where, text, marks) {
  if (!marks) return
  if (!Array.isArray(marks)) {
    errors.push(`${where}: marks must be array`)
    return
  }
  let cursor = 0
  marks.forEach((m, i) => {
    if (!Array.isArray(m) || m.length < 2) {
      errors.push(`${where}.marks[${i}]: malformed`)
      return
    }
    const [phrase, kind] = m
    if (!VALID_KINDS.has(kind)) errors.push(`${where}.marks[${i}]: bad kind "${kind}"`)
    if (!phrase || typeof phrase !== 'string') {
      errors.push(`${where}.marks[${i}]: empty phrase`)
      return
    }
    const idx = text.indexOf(phrase, cursor)
    if (idx < 0) errors.push(`${where}.marks[${i}]: "${phrase}" not found in order`)
    else cursor = idx + phrase.length
  })
}

function validateQuestion(where, q, expectedNum) {
  if (q.num !== expectedNum) errors.push(`${where}: expected num ${expectedNum}, got ${q.num}`)
  checkGerman(`${where}.prompt`, q.prompt)
  if (!Array.isArray(q.options) || q.options.length < 2) {
    errors.push(`${where}: need >= 2 options`)
    return
  }
  const keys = q.options.map((o) => o.key)
  if (!keys.includes(q.answer)) {
    errors.push(`${where}: answer "${q.answer}" not in [${keys.join(',')}]`)
  }
  if (q.trapTag) {
    checkGerman(`${where}.trapTag.de`, q.trapTag.de)
    checkBilingual(`${where}.trapTag`, q.trapTag)
  }
  if (!q.explain && !q.whyOptions) {
    errors.push(`${where}: missing explain or whyOptions`)
  }
  if (q.explain) checkBilingual(`${where}.explain`, q.explain)
  if (q.evidence) checkGerman(`${where}.evidence`, q.evidence)
}

const targets = []
if (onlyFile) {
  const abs = path.resolve(onlyFile)
  const mod = await import(pathToFileURL(abs).href)
  const mock = mod.default || Object.values(mod)[0]
  if (!mock || !mock.level || !mock.id) {
    console.error(`Invalid mock file: ${onlyFile}`)
    process.exit(1)
  }
  targets.push({ level: String(mock.level).toLowerCase(), meta: { id: mock.id }, loaded: mock })
} else {
  for (const [level, list] of Object.entries(MOCK_CATALOG)) {
    if (onlyLevel && level !== onlyLevel) continue
    for (const meta of list) {
      if (onlyId && meta.id !== onlyId) continue
      targets.push({ level, meta, loaded: null })
    }
  }
}

for (const { level, meta, loaded } of targets) {
  const spec = OFFICIAL_COUNTS[level]
  if (!spec) {
    errors.push(`${meta.id}: unknown level "${level}"`)
    continue
  }
  let mock = loaded
  if (!mock) {
    try {
      mock = await loadExamMock(level, meta.id)
    } catch (err) {
      errors.push(`${meta.id}: failed to import (${err.message})`)
      continue
    }
  }
  if (!mock) {
    errors.push(`${meta.id}: missing default/named export`)
    continue
  }
  mocksChecked += 1

    // 1. HÖREN
    const h = mock.hoeren
    if (!h || !Array.isArray(h.parts) || h.parts.length !== spec.hoeren.parts.length) {
      errors.push(`${meta.id}.hoeren: expected ${spec.hoeren.parts.length} parts, got ${h?.parts?.length ?? 0}`)
    } else {
      let qCursor = 1
      h.parts.forEach((p, pi) => {
        const pPath = `${meta.id}.hoeren.T${p.teil}`
        if (p.plays !== spec.hoeren.plays[pi]) {
          errors.push(`${pPath}: plays=${p.plays}, expected ${spec.hoeren.plays[pi]}`)
        }
        checkGerman(`${pPath}.directionsDe`, p.directionsDe)
        if (!Array.isArray(p.clips) || p.clips.length < 1) {
          errors.push(`${pPath}: missing clips`)
          return
        }
        let partQCount = 0
        p.clips.forEach((c, ci) => {
          if (!Array.isArray(c.turns) || c.turns.length < 1) errors.push(`${pPath}.clip[${ci}]: missing turns`)
          else c.turns.forEach((t, ti) => {
            checkGerman(`${pPath}.clip[${ci}].turn[${ti}]`, t.de)
            checkMarks(`${pPath}.clip[${ci}].turn[${ti}]`, t.de, t.marks)
          })
          ;(c.questions || []).forEach((q) => {
            validateQuestion(`${pPath}.q${q.num}`, q, qCursor)
            qCursor += 1
            partQCount += 1
            totalHItems += 1
          })
        })
        if (partQCount !== spec.hoeren.parts[pi]) {
          errors.push(`${pPath}: expected EXACTLY ${spec.hoeren.parts[pi]} items, got ${partQCount}`)
        }
      })
    }

    // 2. LESEN
    const l = mock.lesen
    if (!l || !Array.isArray(l.parts) || l.parts.length !== spec.lesen.parts.length) {
      errors.push(`${meta.id}.lesen: expected ${spec.lesen.parts.length} parts, got ${l?.parts?.length ?? 0}`)
    } else {
      let qCursor = 1
      l.parts.forEach((p, pi) => {
        const pPath = `${meta.id}.lesen.T${p.teil}`
        checkGerman(`${pPath}.directionsDe`, p.directionsDe)
        const docs = p.documents || (p.document ? [p.document] : [])
        if (!docs.length) errors.push(`${pPath}: missing documents`)
        docs.forEach((d, di) => {
          if (d.cards?.length) {
            d.cards.forEach((c, ci) => {
              checkGerman(`${pPath}.doc[${di}].card[${ci}]`, c.de)
              checkMarks(`${pPath}.doc[${di}].card[${ci}]`, c.de, c.marks)
            })
          } else if (d.paragraphs?.length) {
            d.paragraphs.forEach((pr, pri) => {
              checkGerman(`${pPath}.doc[${di}].p[${pri}]`, pr.de)
              checkMarks(`${pPath}.doc[${di}].p[${pri}]`, pr.de, pr.marks)
            })
          } else {
            errors.push(`${pPath}.doc[${di}]: empty document`)
          }
        })
        const qs = p.questions || []
        if (qs.length !== spec.lesen.parts[pi]) {
          errors.push(`${pPath}: expected EXACTLY ${spec.lesen.parts[pi]} items, got ${qs.length}`)
        }
        qs.forEach((q) => {
          validateQuestion(`${pPath}.q${q.num}`, q, qCursor)
          qCursor += 1
          totalLItems += 1
        })
        // Official B1 Lesen Teil 3 rule: exactly ONE '0' (no match) situation
        if (level === 'b1' && p.teil === 3) {
          const zeros = qs.filter((q) => q.answer === '0').length
          if (zeros !== 1) errors.push(`${pPath}: B1 Lesen Teil 3 must have EXACTLY 1 answer === '0', got ${zeros}`)
        }
      })
    }

    // 3. SCHREIBEN
    const w = mock.schreiben
    if (!w || !Array.isArray(w.parts) || w.parts.length !== spec.schreiben.count) {
      errors.push(`${meta.id}.schreiben: expected ${spec.schreiben.count} tasks, got ${w?.parts?.length ?? 0}`)
    } else {
      w.parts.forEach((p) => {
        totalWTasks += 1
        const pPath = `${meta.id}.schreiben.T${p.teil}`
        checkGerman(`${pPath}.directionsDe`, p.directionsDe)
        if (p.taskType === 'form') {
          checkGerman(`${pPath}.scenario`, p.scenario?.de)
          checkMarks(`${pPath}.scenario`, p.scenario?.de || '', p.scenario?.marks)
          if (!Array.isArray(p.fields) || p.fields.length !== 5) errors.push(`${pPath}: A1 form must have 5 fields`)
          else p.fields.forEach((f, fi) => checkBilingual(`${pPath}.field[${fi}].why`, f.why))
        } else if (p.taskType === 'paraphrase') {
          if (!Array.isArray(p.passages) || p.passages.length !== 10) errors.push(`${pPath}: C2 paraphrase must have 10 passages (got ${p.passages?.length ?? 0})`)
          else p.passages.forEach((ps, psi) => {
            checkGerman(`${pPath}.passage[${psi}].original`, ps.original)
            checkMarks(`${pPath}.passage[${psi}]`, ps.original, ps.marks)
            checkGerman(`${pPath}.passage[${psi}].model`, ps.model)
            checkBilingual(`${pPath}.passage[${psi}].why`, ps.why)
          })
        } else {
          if (!Array.isArray(p.bullets) || p.bullets.length < 2) errors.push(`${pPath}: need >= 2 bullets`)
          else p.bullets.forEach((b, bi) => { checkGerman(`${pPath}.b[${bi}]`, b.de); checkBilingual(`${pPath}.b[${bi}]`, b) })
          if (!p.model100?.text || !p.model65?.text) errors.push(`${pPath}: missing model100 or model65`)
          else {
            checkGerman(`${pPath}.model100`, p.model100.text)
            checkMarks(`${pPath}.model100`, p.model100.text, p.model100.marks)
            checkBilingual(`${pPath}.model100.why`, p.model100.why)
            checkGerman(`${pPath}.model65`, p.model65.text)
            checkMarks(`${pPath}.model65`, p.model65.text, p.model65.marks)
            checkBilingual(`${pPath}.model65.why`, p.model65.why)
          }
        }
      })
    }

    // 4. SPRECHEN
    const s = mock.sprechen
    if (!s || !Array.isArray(s.parts) || s.parts.length !== spec.sprechen.count) {
      errors.push(`${meta.id}.sprechen: expected ${spec.sprechen.count} parts, got ${s?.parts?.length ?? 0}`)
    } else {
      s.parts.forEach((p) => {
        totalSParts += 1
        const pPath = `${meta.id}.sprechen.T${p.teil}`
        checkGerman(`${pPath}.directionsDe`, p.directionsDe)
        checkBilingual(`${pPath}.modeLabel`, p.modeLabel)
        if (!Array.isArray(p.cards) || p.cards.length < 2) errors.push(`${pPath}: need >= 2 cards`)
        if (!Array.isArray(p.modelTurns) || p.modelTurns.length < 1) errors.push(`${pPath}: missing modelTurns`)
        else p.modelTurns.forEach((t, ti) => {
          checkGerman(`${pPath}.modelTurn[${ti}]`, t.de)
          checkMarks(`${pPath}.modelTurn[${ti}]`, t.de, t.marks)
        })
        if (p.partnerCues) {
          p.partnerCues.forEach((c, ci) => {
            checkGerman(`${pPath}.cue[${ci}]`, c.de)
            checkBilingual(`${pPath}.cue[${ci}]`, c)
          })
        }
      })
    }
}

console.log(`Validated ${mocksChecked} full Goethe exams: ${totalHItems} Hören · ${totalLItems} Lesen · ${totalWTasks} Schreiben · ${totalSParts} Sprechen · Errors: ${errors.length}`)
if (errors.length) {
  console.error(errors.slice(0, 60).join('\n'))
  process.exit(1)
}
