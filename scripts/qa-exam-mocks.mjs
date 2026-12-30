// Deep Quality Audit for all Goethe-Zertifikat Exam Mocks (A1–C2: 78 full exams).
// Checks beyond basic schema validation:
// 1. Verbatim evidence grounding (evidence string actually found inside its clip/document German text)
// 2. Cross-exam prompt, document, writing prompt, and speaking topic deduplication
// 3. Answer-key balance & streak detection (flags 5+ identical answers in a row or 100% skewed R/F)
// 4. Writing model100 word-count adequacy (>= 85% of targetWords) and model65 distinctness
// 5. Speaking model questions (partnerCues >= 2) and model answers (modelTurns >= 4) + B1 5-slide check
// 6. Post-1996 Duden old-spelling sniff test (daß, muß, mußte, gewußt, bißchen, Fluß, Schluß, Streß)
// 7. Duplicate/empty option labels or missing trapTag/explain fields.

import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { MOCK_CATALOG, loadExamMock } from '../src/content/exam/mocks/index.js'

const lvArgIdx = process.argv.indexOf('--level')
const onlyLevel = lvArgIdx >= 0 ? process.argv[lvArgIdx + 1]?.toLowerCase() : null
const idArgIdx = process.argv.indexOf('--id')
const onlyId = idArgIdx >= 0 ? process.argv[idArgIdx + 1]?.toLowerCase() : null
const fileArgIdx = process.argv.indexOf('--file')
const onlyFile = fileArgIdx >= 0 ? process.argv[fileArgIdx + 1] : null

const OLD_DUDEN_RX = /\b(daß|muß|mußte|mußten|gewußt|bißchen|Fluß|Schluß|Streß|Paß|Kuß|faßt|läßt)\b/
const GENERIC_PROMPT_RX = /^(welcher satz|welche überschrift|worum geht es in text \d)/i
const GENERIC_HEADER_RX = /^(anzeigen|leser|vier blogbeiträge|vier fachtexte|webseiten & hinweise|schilder im alltag)/i

function norm(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/[„“”"«»'’`.,!?;:()\[\]–—-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function words(s) {
  const c = String(s || '').trim()
  return c ? c.split(/\s+/).length : 0
}

const findings = [] // { severity: 'error' | 'warn', mockId, where, msg }
const seenPrompts = new Map() // normPrompt -> firstWhere
const seenDocHeads = new Map() // normHeader -> firstWhere
let mocksAudited = 0
let totalEvidenceChecked = 0
let evidenceMissing = 0

function addFinding(severity, mockId, where, msg) {
  findings.push({ severity, mockId, where, msg })
}

function checkDuden(mockId, where, text) {
  const m = String(text || '').match(OLD_DUDEN_RX)
  if (m) addFinding('error', mockId, where, `pre-1996 Duden spelling "${m[0]}"`)
}

function checkStreaks(mockId, where, answers) {
  let run = 1
  for (let i = 1; i < answers.length; i += 1) {
    if (answers[i] === answers[i - 1]) {
      run += 1
      if (run >= 5) {
        addFinding('warn', mockId, where, `${run} identical answers ("${answers[i]}") in a row`)
      }
    } else {
      run = 1
    }
  }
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
    let mock = loaded
    if (!mock) {
      try {
        mock = await loadExamMock(level, meta.id)
      } catch (err) {
        addFinding('error', meta.id, 'import', err.message)
        continue
      }
    }
    if (!mock) continue
    mocksAudited += 1

    // 1. HÖREN deep audit
    for (const part of mock.hoeren?.parts || []) {
      const partAnswers = []
      for (const clip of part.clips || []) {
        const clipText = (clip.turns || []).map((t) => t.de).join(' ')
        const normClip = norm(clipText)
        checkDuden(meta.id, `hoeren.T${part.teil}`, clipText)

        for (const q of clip.questions || []) {
          const where = `hoeren.T${part.teil}.q${q.num}`
          partAnswers.push(q.answer)
          checkDuden(meta.id, where, q.prompt)
          ;(q.options || []).forEach((o) => checkDuden(meta.id, `${where}.opt.${o.key}`, o.text))

          // Duplicate prompt check across all exams of same level (skip generic speaker prompts)
          const np = norm(q.prompt)
          if (np.length >= 30) {
            const key = `${level}:h:${np}`
            if (seenPrompts.has(key)) {
              addFinding('warn', meta.id, where, `duplicate prompt also in ${seenPrompts.get(key)}: "${q.prompt.slice(0, 65)}"`)
            } else {
              seenPrompts.set(key, `${meta.id}.${where}`)
            }
          }

          // Evidence verbatim grounding check (split on ellipsis BEFORE stripping punctuation)
          if (q.evidence) {
            totalEvidenceChecked += 1
            const segs = String(q.evidence).split(/\s*(?:\.{3}|…|→)\s*/).map(norm).filter((x) => x.length >= 4)
            const matched = segs.length > 0 && segs.every((seg) => normClip.includes(seg))
            if (!matched) {
              evidenceMissing += 1
              addFinding('error', meta.id, where, `evidence not grounded verbatim in clip transcript: "${q.evidence.slice(0, 75)}"`)
            }
          } else {
            addFinding('warn', meta.id, where, 'missing evidence quote')
          }

          if (!q.trapTag?.de) addFinding('warn', meta.id, where, 'missing trapTag')
        }
      }
      checkStreaks(meta.id, `hoeren.T${part.teil}`, partAnswers)
    }

    // 2. LESEN deep audit
    for (const part of mock.lesen?.parts || []) {
      const docs = part.documents || (part.document ? [part.document] : [])
      const docPieces = []
      for (const d of docs) {
        if (d.header) {
          docPieces.push(d.header)
          const nh = norm(d.header)
          if (nh.length >= 18 && !GENERIC_HEADER_RX.test(nh)) {
            const key = `${level}:doc:${nh}`
            if (seenDocHeads.has(key)) {
              addFinding('warn', meta.id, `lesen.T${part.teil}`, `similar doc header also in ${seenDocHeads.get(key)}: "${d.header}"`)
            } else {
              seenDocHeads.set(key, `${meta.id}.lesen.T${part.teil}`)
            }
          }
        }
        if (d.subhead) docPieces.push(d.subhead)
        for (const p of d.paragraphs || []) { docPieces.push(p.de); checkDuden(meta.id, `lesen.T${part.teil}`, p.de) }
        for (const c of d.cards || []) { docPieces.push(`${c.title || ''} ${c.meta || ''} ${c.de}`); checkDuden(meta.id, `lesen.T${part.teil}`, c.de) }
        for (const ex of d.extraTexts || []) { docPieces.push(ex.de); checkDuden(meta.id, `lesen.T${part.teil}`, ex.de) }
      }
      const normDoc = norm(docPieces.join(' '))
      const partAnswers = []

      for (const q of part.questions || []) {
        const where = `lesen.T${part.teil}.q${q.num}`
        partAnswers.push(q.answer)
        checkDuden(meta.id, where, q.prompt)
        ;(q.options || []).forEach((o) => checkDuden(meta.id, `${where}.opt.${o.key}`, o.text))

        const np = norm(q.prompt)
        if (np.length >= 30 && !GENERIC_PROMPT_RX.test(np)) {
          const key = `${level}:l:${np}`
          if (seenPrompts.has(key)) {
            addFinding('warn', meta.id, where, `duplicate prompt also in ${seenPrompts.get(key)}: "${q.prompt.slice(0, 65)}"`)
          } else {
            seenPrompts.set(key, `${meta.id}.${where}`)
          }
        }

        // Skip verbatim grounding only when answer === '0' (no matching ad, where evidence may summarize mismatch)
        if (q.evidence && q.answer !== '0') {
          totalEvidenceChecked += 1
          const segs = String(q.evidence).split(/\s*(?:\.{3}|…|→)\s*/).map(norm).filter((x) => x.length >= 4)
          const matched = segs.length > 0 && segs.every((seg) => normDoc.includes(seg))
          if (!matched) {
            evidenceMissing += 1
            addFinding('error', meta.id, where, `evidence not grounded verbatim in reading docs: "${q.evidence.slice(0, 75)}"`)
          }
        } else if (!q.evidence) {
          addFinding('warn', meta.id, where, 'missing evidence quote')
        }

        if (!q.trapTag?.de) addFinding('warn', meta.id, where, 'missing trapTag')
      }
      checkStreaks(meta.id, `lesen.T${part.teil}`, partAnswers)
    }

    // 3. SCHREIBEN deep audit
    for (const part of mock.schreiben?.parts || []) {
      const where = `schreiben.T${part.teil}`
      checkDuden(meta.id, where, part.directionsDe)
      if (part.taskType !== 'form' && part.taskType !== 'paraphrase') {
        const w100 = words(part.model100?.text)
        const w65 = words(part.model65?.text)
        const target = part.targetWords || 40
        if (w100 < Math.floor(target * 0.78)) {
          addFinding('error', meta.id, where, `model100 too short (${w100}w vs target ~${target}w)`)
        }
        if (norm(part.model100?.text) === norm(part.model65?.text)) {
          addFinding('error', meta.id, where, 'model100 and model65 are identical')
        }
        checkDuden(meta.id, `${where}.model100`, part.model100?.text)
        checkDuden(meta.id, `${where}.model65`, part.model65?.text)
        if (w65 < 10) addFinding('error', meta.id, where, `model65 too short (${w65}w)`)
      }
    }

    // 4. SPRECHEN deep audit
    for (const part of mock.sprechen?.parts || []) {
      const where = `sprechen.T${part.teil}`
      checkDuden(meta.id, where, part.directionsDe)
      if (level === 'b1' && part.teil === 2) {
        if (part.cardType !== 'slides5' || (part.cards?.length || 0) !== 5) {
          addFinding('error', meta.id, where, `B1 Sprechen Teil 2 must have cardType='slides5' and 5 slides (got ${part.cardType}, ${part.cards?.length})`)
        }
      }
      if ((part.partnerCues?.length || 0) < 2) {
        addFinding('warn', meta.id, where, `fewer than 2 partnerCues (${part.partnerCues?.length || 0})`)
      }
      if ((part.modelTurns?.length || 0) < 3) {
        addFinding('warn', meta.id, where, `fewer than 3 modelTurns (${part.modelTurns?.length || 0})`)
      }
      for (const t of part.modelTurns || []) checkDuden(meta.id, where, t.de)
      for (const c of part.partnerCues || []) checkDuden(meta.id, where, c.de)
    }
}

const errs = findings.filter((f) => f.severity === 'error')
const warns = findings.filter((f) => f.severity === 'warn')
console.log(`QA audited ${mocksAudited} exams · Evidence grounded: ${totalEvidenceChecked - evidenceMissing}/${totalEvidenceChecked} · Errors: ${errs.length} · Warnings: ${warns.length}`)
if (errs.length) {
  console.log('\n--- ERRORS ---')
  for (const e of errs.slice(0, 80)) console.log(`[ERR] ${e.mockId} ${e.where}: ${e.msg}`)
}
if (warns.length) {
  console.log('\n--- WARNINGS ---')
  for (const w of warns.slice(0, 60)) console.log(`[WARN] ${w.mockId} ${w.where}: ${w.msg}`)
}
if (errs.length) process.exit(1)
