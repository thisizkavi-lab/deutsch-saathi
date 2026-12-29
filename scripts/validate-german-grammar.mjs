#!/usr/bin/env node
// Strict automated validator for German Essential Grammar (10 sections, 100 atomic chapters).
// Usage:
//   node scripts/validate-german-grammar.mjs [--section 1..10] [--strict-style]

import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { GRAMMAR_SECTIONS, GRAMMAR_CHAPTERS } from '../src/web/grammar/curriculum.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')

const VALID_SCENES = new Set([
  'hello-wave', 'reunion-smile', 'self-intro-handshake', 'group-intro-three',
  'listening-nod', 'thinking-pause', 'pardon-lean-in', 'favor-empty-chair',
  'offer-carry-box', 'choice-coffee-tea', 'opinion-table-chat', 'thank-you-cup',
  'compliment-smile', 'excuse-vs-sorry', 'goodbye-doorway-wave', 'personality-trip-plan',
  'otc-aisle-consult', 'rx-pickup-window',
  'morning-street', 'afternoon-park', 'evening-night', 'group-gathering', 'reunion-hug',
  'cafe-counter', 'restaurant-table', 'kitchen-cooking', 'grocery-checkout',
  'office-desk', 'meeting-board', 'video-call', 'phone-call', 'texting-email',
  'transit-train', 'airport-hotel', 'directions-map', 'doctor-clinic', 'pharmacy-wellness',
  'gym-outdoors', 'home-living', 'home-repair', 'bank-post-desk', 'classroom-campus',
  'job-interview', 'celebration-gift', 'weather-elements', 'apology-spill',
  'thinking-choice', 'support-comfort',
])

// Natural Kathmandu Nepali style guard: catch stiff Sanskrit or Hindi-isms
const BAD_NEPALI_PATTERNS = [
  { re: /कृपया\s+ध्यान\s+दिनुहोस्/, label: 'bookish "कृपया ध्यान दिनुहोस्"' },
  { re: /अध्ययन\s+गर्नुहोस्/, label: 'stiff "अध्ययन गर्नुहोस्"' },
  { re: /अवश्य\s+नै/, label: 'stiff "अवश्य नै"' },
  { re: /नमस्ते\s+जी/, label: 'Hindi-ism "जी"' },
  { re: /क्या\s+बात|बहुत\s+अच्छा|ठीक\s+है|समझ\s+गए|बिल्कुल\s+सही/, label: 'Hindi phrase' },
  { re: /क्योंकि|लेकिन|मगर|शायद|ज़्यादा|किराया|खरीदारी|दोस्त|पसंद|मुश्किल|जरूरत/, label: 'Hindi word' },
  { re: /तत्पश्चात्|यद्यपि|तथापि|अतः|किन्तु|परन्तु|सर्वप्रथम|सप्ताहन्त|अन्तर्वार्ता|विश्वविद्यालय|विद्यालय|अभिवादन/, label: 'heavy Sanskrit word' },
]

// Plain everyday English guard: catch stiff textbook jargon where plain words belong
const BAD_ENGLISH_PATTERNS = [
  { re: /\b(?:heretofore|aforementioned|utilize|utilizes|utilizing|commence|subsequently|consequently\s+thereof)\b/i, label: 'stiff English jargon' },
  { re: /\bAsha\b/, label: 'legacy character Asha (use Lakshmi)' },
]

function normalizeAnswer(raw) {
  return String(raw ?? '')
    .trim()
    .toLowerCase()
    .replace(/[\u2018\u2019`]/g, "'")
    .replace(/[.!?,;:]+$/g, '')
    .replace(/\s+/g, ' ')
}

function isTransformCorrect(input, accepted) {
  const clean = normalizeAnswer(input)
  if (!clean) return false
  return accepted.some((ans) => normalizeAnswer(ans) === clean)
}

function evaluateYourTurn(rule, raw) {
  const text = String(raw ?? '').trim().replace(/[\u2018\u2019`]/g, "'")
  if (!text) return 'empty'
  const minWords = rule.minWords ?? 4
  const words = text.split(/\s+/).filter(Boolean)
  if (words.length < minWords) return 'too-short'
  for (const group of rule.groups) {
    const matched = group.some((pattern) => new RegExp(pattern, 'i').test(text))
    if (!matched) return `missed-group:${JSON.stringify(group)}`
  }
  return 'good'
}

const args = process.argv.slice(2)
let onlySection = null
let strictStyle = false
for (let i = 0; i < args.length; i += 1) {
  if (args[i] === '--section' && args[i + 1]) {
    onlySection = Number(args[i + 1])
    i += 1
  } else if (args[i] === '--strict-style') {
    strictStyle = true
  }
}

const errors = []
const warnings = []

function err(ctx, msg) {
  errors.push(`[${ctx}] ${msg}`)
}
function warn(ctx, msg) {
  warnings.push(`[${ctx}] ${msg}`)
}

function checkBilingual(ctx, field, val, checkStyle = true) {
  if (!val || typeof val !== 'object') {
    err(ctx, `${field} must be { en, ne } object`)
    return
  }
  if (typeof val.en !== 'string' || !val.en.trim()) err(ctx, `${field}.en missing or empty`)
  if (typeof val.ne !== 'string' || !val.ne.trim()) err(ctx, `${field}.ne missing or empty`)
  if (typeof val.ne === 'string' && !/[\u0900-\u097F]/.test(val.ne)) {
    err(ctx, `${field}.ne contains no Devanagari script: "${val.ne}"`)
  }
  if (checkStyle) {
    for (const { re, label } of BAD_ENGLISH_PATTERNS) {
      if (typeof val.en === 'string' && re.test(val.en)) warn(ctx, `${field}.en has ${label}: "${val.en}"`)
    }
    for (const { re, label } of BAD_NEPALI_PATTERNS) {
      if (typeof val.ne === 'string' && re.test(val.ne)) warn(ctx, `${field}.ne has ${label}: "${val.ne}"`)
    }
  }
}

function checkParts(ctx, parts, requireTone = false) {
  if (!Array.isArray(parts) || parts.length === 0) {
    err(ctx, 'parts must be a non-empty array')
    return ''
  }
  let full = ''
  let hasTone = false
  for (let i = 0; i < parts.length; i += 1) {
    const p = parts[i]
    if (!p || typeof p.text !== 'string' || p.text.length === 0) {
      err(ctx, `parts[${i}].text missing`)
      continue
    }
    full += p.text
    if (p.tone) {
      if (p.tone !== 'a' && p.tone !== 'b') err(ctx, `parts[${i}].tone invalid: ${p.tone}`)
      else hasTone = true
    }
    if (p.arrow) {
      checkBilingual(`${ctx}.parts[${i}]`, 'arrow', p.arrow)
      if (p.align && !['left', 'center', 'right'].includes(p.align)) {
        err(ctx, `parts[${i}].align invalid: ${p.align}`)
      }
      if (p.pos && !['top', 'bottom'].includes(p.pos)) {
        err(ctx, `parts[${i}].pos invalid: ${p.pos}`)
      }
    }
  }
  if (requireTone && !hasTone) err(ctx, 'must have at least one tone ("a" or "b") highlight')
  if (/[\u0900-\u097F]/.test(full)) err(ctx, `Devanagari script leaked into German line: "${full}"`)
  if (/\bAsha\b/.test(full)) warn(ctx, 'legacy name "Asha" found in German line')
  return full
}

const targetSections = onlySection
  ? GRAMMAR_SECTIONS.filter((s) => s.id === onlySection)
  : GRAMMAR_SECTIONS

if (targetSections.length === 0) {
  console.error(`Invalid section: ${onlySection}`)
  process.exit(1)
}

let totalChaptersValidated = 0
let totalPoints = 0
let totalWorksheetItems = 0

for (const sec of targetSections) {
  const secFile = path.join(ROOT, 'src/web/grammar/sections', `section${String(sec.id).padStart(2, '0')}.js`)
  let mod
  try {
    mod = await import(`file://${secFile}?t=${Date.now()}`)
  } catch (e) {
    err(`section${sec.id}`, `Failed to import ${secFile}: ${e.message}`)
    continue
  }

  const chapters = mod.chapters
  if (!Array.isArray(chapters)) {
    err(`section${sec.id}`, 'export const chapters must be an array')
    continue
  }

  const expectedMetas = GRAMMAR_CHAPTERS.filter((c) => c.sectionId === sec.id)
  if (chapters.length !== expectedMetas.length) {
    err(`section${sec.id}`, `Expected ${expectedMetas.length} chapters (${sec.rangeStart}-${sec.rangeEnd}), found ${chapters.length}`)
  }

  const seenIds = new Set()
  for (let ci = 0; ci < chapters.length; ci += 1) {
    const ch = chapters[ci]
    const ctx = `ch-${ch?.id ?? `sec${sec.id}[${ci}]`}`
    totalChaptersValidated += 1

    const meta = expectedMetas.find((m) => m.id === ch?.id)
    if (!meta) {
      err(ctx, `Chapter id "${ch?.id}" does not match section ${sec.id} curriculum`)
      continue
    }
    if (seenIds.has(ch.id)) err(ctx, 'Duplicate chapter id')
    seenIds.add(ch.id)

    for (const k of ['number', 'sectionId', 'cefr', 'deTitle', 'enTitle', 'neTitle', 'enSubtitle', 'neSubtitle', 'patternPreview']) {
      if (ch[k] === undefined || ch[k] === '') err(ctx, `Missing required metadata field "${k}"`)
    }
    if (ch.number !== meta.number || ch.sectionId !== meta.sectionId) {
      err(ctx, `Mismatch with curriculum number/sectionId (${ch.number}/${ch.sectionId} vs ${meta.number}/${meta.sectionId})`)
    }

    // Color key
    if (!ch.colorKey) {
      err(ctx, 'Missing colorKey')
    } else {
      checkBilingual(ctx, 'colorKey.aLabel', ch.colorKey.aLabel)
      checkBilingual(ctx, 'colorKey.bLabel', ch.colorKey.bLabel)
    }

    // Points (2 to 3 atomic cards)
    if (!Array.isArray(ch.points) || ch.points.length < 2 || ch.points.length > 3) {
      err(ctx, `points must have 2 or 3 items (found ${ch.points?.length ?? 0})`)
    } else {
      ch.points.forEach((pt, pi) => {
        const pCtx = `${ctx}.p${pi + 1}`
        totalPoints += 1
        if (pt.number !== pi + 1) err(pCtx, `point.number should be ${pi + 1}, got ${pt.number}`)
        if (!pt.title || !pt.title.de?.trim()) err(pCtx, 'title.de missing')
        else if (/[\u0900-\u097F]/.test(pt.title.de)) err(pCtx, `Devanagari script leaked into title.de: "${pt.title.de}"`)
        checkBilingual(pCtx, 'title', pt.title)
        checkBilingual(pCtx, 'explain', pt.explain)

        if (!pt.scene || !VALID_SCENES.has(pt.scene)) {
          err(pCtx, `scene "${pt.scene}" is not a valid SpotArtwork SpotSceneKey`)
        }
        if (pt.sceneTone && pt.sceneTone !== 'a' && pt.sceneTone !== 'b') {
          err(pCtx, `sceneTone invalid: ${pt.sceneTone}`)
        }

        if (!Array.isArray(pt.heroes) || pt.heroes.length < 1 || pt.heroes.length > 2) {
          err(pCtx, 'heroes must have 1 or 2 sentences')
        } else {
          let arrowCount = 0
          pt.heroes.forEach((h, hi) => {
            checkParts(`${pCtx}.hero[${hi}]`, h.parts, true)
            checkBilingual(`${pCtx}.hero[${hi}]`, 'gloss', h.gloss)
            if (Array.isArray(h.parts)) {
              arrowCount += h.parts.filter((part) => part?.arrow).length
            }
          })
          if (arrowCount === 0) err(pCtx, 'point heroes must include at least 1 curved micro-arrow annotation')
        }

        if (pt.build) {
          if (!Array.isArray(pt.build.headers) || pt.build.headers.length < 2) {
            err(pCtx, 'build.headers must have at least 2 columns')
          } else {
            pt.build.headers.forEach((h, hi) => checkBilingual(`${pCtx}.build.h[${hi}]`, 'label', h.label))
          }
          if (pt.build.caption) checkBilingual(`${pCtx}.build`, 'caption', pt.build.caption)
          if (!Array.isArray(pt.build.rows) || pt.build.rows.length < 2) {
            err(pCtx, 'build.rows must have at least 2 rows')
          } else {
            pt.build.rows.forEach((row, ri) => {
              if (!Array.isArray(row) || row.length !== pt.build.headers.length) {
                err(pCtx, `build.rows[${ri}] column count (${row?.length}) != headers (${pt.build.headers.length})`)
              } else {
                row.forEach((cell, ci2) => {
                  if (!cell || typeof cell.text !== 'string' || !cell.text.trim()) {
                    err(pCtx, `build.rows[${ri}][${ci2}].text missing`)
                  }
                })
              }
            })
          }
        }

        if (pt.memo) checkBilingual(pCtx, 'memo', pt.memo)

        if (!Array.isArray(pt.moreExamples) || pt.moreExamples.length < 2 || pt.moreExamples.length > 4) {
          err(pCtx, `moreExamples must have 2 to 4 items (found ${pt.moreExamples?.length ?? 0})`)
        } else {
          pt.moreExamples.forEach((ex, ei) => {
            checkParts(`${pCtx}.more[${ei}]`, ex.parts, true)
            checkBilingual(`${pCtx}.more[${ei}]`, 'gloss', ex.gloss)
          })
        }

        if (!Array.isArray(pt.dialogue) || pt.dialogue.length < 2 || pt.dialogue.length > 4) {
          err(pCtx, `dialogue must have 2 to 4 turns (found ${pt.dialogue?.length ?? 0})`)
        } else {
          pt.dialogue.forEach((line, di) => {
            if (line.speaker !== 'A' && line.speaker !== 'B') {
              err(pCtx, `dialogue[${di}].speaker must be "A" or "B"`)
            }
            checkParts(`${pCtx}.dlg[${di}]`, line.parts, false)
            checkBilingual(`${pCtx}.dlg[${di}]`, 'gloss', line.gloss)
          })
        }
      })
    }

    // Recap
    if (!ch.recap || !Array.isArray(ch.recap.en) || !Array.isArray(ch.recap.ne)) {
      err(ctx, 'recap must be { en: string[], ne: string[] }')
    } else {
      if (ch.recap.en.length < 2 || ch.recap.en.length > 3) err(ctx, 'recap.en must have 2 or 3 takeaways')
      if (ch.recap.ne.length !== ch.recap.en.length) err(ctx, 'recap.ne count must match recap.en count')
      ch.recap.ne.forEach((line, ri) => {
        if (!/[\u0900-\u097F]/.test(line)) err(ctx, `recap.ne[${ri}] missing Devanagari`)
        for (const { re, label } of BAD_NEPALI_PATTERNS) {
          if (re.test(line)) warn(ctx, `recap.ne[${ri}] has ${label}`)
        }
      })
      ch.recap.en.forEach((line, ri) => {
        for (const { re, label } of BAD_ENGLISH_PATTERNS) {
          if (re.test(line)) warn(ctx, `recap.en[${ri}] has ${label}`)
        }
      })
    }

    // Worksheet sections
    const itemIds = new Set()
    if (!Array.isArray(ch.worksheetSections) || ch.worksheetSections.length < 2 || ch.worksheetSections.length > 3) {
      err(ctx, `worksheetSections must have 2 or 3 sections (found ${ch.worksheetSections?.length ?? 0})`)
    } else {
      ch.worksheetSections.forEach((ws, wi) => {
        const wCtx = `${ctx}.ws${wi + 1}`
        checkBilingual(wCtx, 'heading', ws.heading)
        checkBilingual(wCtx, 'instruction', ws.instruction)
        if (ws.kind !== 'slash' && ws.kind !== 'transform') {
          err(wCtx, `invalid worksheet kind: ${ws.kind}`)
          return
        }
        if (!ws.example || ws.example.kind !== ws.kind) {
          err(wCtx, `example.kind must match section kind (${ws.kind})`)
        } else if (ws.kind === 'slash') {
          if (!Array.isArray(ws.example.options) || !ws.example.options.includes(ws.example.circled)) {
            err(wCtx, `example.circled "${ws.example.circled}" must be in example.options`)
          }
        } else {
          if (!ws.example.cue?.trim() || !ws.example.answer?.trim()) {
            err(wCtx, 'transform example needs cue and answer')
          }
        }

        if (ws.kind === 'slash') {
          if (!Array.isArray(ws.slashItems) || ws.slashItems.length < 3 || ws.slashItems.length > 6) {
            err(wCtx, `slashItems must have 3 to 6 items (found ${ws.slashItems?.length ?? 0})`)
          } else {
            ws.slashItems.forEach((it, ii) => {
              totalWorksheetItems += 1
              if (!it.id?.startsWith(`${ch.id}-`)) err(wCtx, `slashItems[${ii}].id "${it.id}" must start with "${ch.id}-"`)
              if (itemIds.has(it.id)) err(wCtx, `duplicate worksheet item id "${it.id}"`)
              itemIds.add(it.id)
              if (!Array.isArray(it.options) || it.options.length < 2 || it.options.length > 3) {
                err(wCtx, `slashItems[${ii}] must have 2 or 3 options`)
              } else {
                if (new Set(it.options).size !== it.options.length) err(wCtx, `slashItems[${ii}] has duplicate options`)
                if (!it.options.includes(it.correct)) {
                  err(wCtx, `slashItems[${ii}].correct "${it.correct}" not found in options ${JSON.stringify(it.options)}`)
                }
              }
            })
          }
        } else {
          if (!Array.isArray(ws.transformItems) || ws.transformItems.length < 3 || ws.transformItems.length > 6) {
            err(wCtx, `transformItems must have 3 to 6 items (found ${ws.transformItems?.length ?? 0})`)
          } else {
            ws.transformItems.forEach((it, ii) => {
              totalWorksheetItems += 1
              if (!it.id?.startsWith(`${ch.id}-`)) err(wCtx, `transformItems[${ii}].id "${it.id}" must start with "${ch.id}-"`)
              if (itemIds.has(it.id)) err(wCtx, `duplicate worksheet item id "${it.id}"`)
              itemIds.add(it.id)
              if (!it.cue?.trim()) err(wCtx, `transformItems[${ii}].cue empty`)
              if (!Array.isArray(it.accepted) || it.accepted.length === 0) {
                err(wCtx, `transformItems[${ii}].accepted must be non-empty`)
              } else if (!isTransformCorrect(it.displayAnswer, it.accepted)) {
                err(wCtx, `transformItems[${ii}].displayAnswer "${it.displayAnswer}" does not match accepted ${JSON.stringify(it.accepted)}`)
              }
            })
          }
        }
      })
    }

    // Your Turn + live self-test of regex against example
    if (!ch.yourTurn) {
      err(ctx, 'missing yourTurn')
    } else {
      const yt = ch.yourTurn
      if (!yt.id?.startsWith(`${ch.id}-`)) err(ctx, `yourTurn.id "${yt.id}" must start with "${ch.id}-"`)
      checkBilingual(`${ctx}.yourTurn`, 'cue', yt.cue)
      checkBilingual(`${ctx}.yourTurn`, 'placeholder', yt.placeholder)
      if (!yt.example?.trim()) err(ctx, 'yourTurn.example empty')
      if (!yt.checkRule || !Array.isArray(yt.checkRule.groups) || yt.checkRule.groups.length === 0) {
        err(ctx, 'yourTurn.checkRule.groups missing or empty')
      } else {
        checkBilingual(`${ctx}.yourTurn.checkRule`, 'hint', yt.checkRule.hint)
        if (yt.checkRule.success) checkBilingual(`${ctx}.yourTurn.checkRule`, 'success', yt.checkRule.success)
        let regexOk = true
        for (const grp of yt.checkRule.groups) {
          if (!Array.isArray(grp) || grp.length === 0) {
            err(ctx, 'yourTurn.checkRule group empty')
            regexOk = false
          } else {
            for (const pat of grp) {
              try {
                new RegExp(pat, 'i')
              } catch (e) {
                err(ctx, `yourTurn invalid regex "${pat}": ${e.message}`)
                regexOk = false
              }
            }
          }
        }
        if (regexOk && yt.example?.trim()) {
          const evalResult = evaluateYourTurn(yt.checkRule, yt.example)
          if (evalResult !== 'good') {
            err(ctx, `yourTurn.example "${yt.example}" FAILED its own checkRule (${evalResult})`)
          }
        }
      }
    }
  }
}

console.log(
  `Validated German Essential Grammar: ${totalChaptersValidated} chapters · ${totalPoints} atomic cards · ${totalWorksheetItems} worksheet items · ${errors.length} errors · ${warnings.length} style warnings`,
)

if (warnings.length > 0) {
  console.log('\nStyle warnings:')
  for (const w of warnings.slice(0, 40)) console.log(`  WARN  ${w}`)
  if (warnings.length > 40) console.log(`  ... and ${warnings.length - 40} more warnings`)
}

if (errors.length > 0) {
  console.error('\nValidation errors:')
  for (const e of errors.slice(0, 60)) console.error(`  ERR   ${e}`)
  if (errors.length > 60) console.error(`  ... and ${errors.length - 60} more errors`)
  process.exit(1)
}

if (strictStyle && warnings.length > 0) {
  console.error(`\nFailed --strict-style with ${warnings.length} style warnings.`)
  process.exit(1)
}
