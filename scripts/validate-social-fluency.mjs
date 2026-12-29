#!/usr/bin/env node
// Strict automated validator for all 50 Contemporary German Social Fluency chapters (sf-01..sf-50).
// Usage:
//   node scripts/validate-social-fluency.mjs [--batch 1..10] [--strict-style]

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { cast } from '../src/content/cast.js'
import { allChapterEntries } from '../src/content/course.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')

const bp = JSON.parse(fs.readFileSync(path.join(ROOT, '.cache/research/social_fluency_blueprint.json'), 'utf8'))
const VALID_SCENES = new Set(bp.validSpotScenes)
const CAST_KEYS = new Set(Object.keys(cast))
const KINDS = new Set(['text', 'why', 'watch', 'say', 'try', 'know', 'nepali'])
const ARTICLES = new Set(['der', 'die', 'das'])
const POS = new Set(['noun', 'verb', 'adj', 'adv', 'phrase', 'other'])
const REGISTERS = new Set(['formal', 'informal', 'neutral'])
const DEVANAGARI = /[\u0900-\u097F]/

const BANNED_NEPALI = [
  'शुभ प्रभात', 'शुभ रात्रि', 'विद्यालय', 'विश्वविद्यालय', 'अभिवादन', 'सम्प्रदान',
  'क्रियापद', 'अल्पविराम', 'सप्ताहन्त', 'परहेज', 'अन्तर्वार्ता', 'व्यङ्ग्य',
  'उखानटुक्का', 'सहानुभूति', 'शुक्रिया', 'दोस्त', 'जिन्दगी', 'मुश्किल',
  'जरूरत', 'वक्त', 'पसंद', 'इंतजार', 'किराया', 'खरीदारी',
  'तत्पश्चात्', 'यद्यपि', 'तथापि', 'अतः', 'किन्तु', 'परन्तु', 'सर्वप्रथम',
  'क्योंकि', 'लेकिन', 'मगर', 'शायद',
]

const BAD_ENGLISH = [
  { re: /\bAsha\b/, label: 'legacy character Asha (use Lakshmi)' },
  { re: /\bGurung\b/, label: 'legacy family name Gurung (use Shrestha)' },
  { re: /\b(?:heretofore|aforementioned|utilize|commence)\b/i, label: 'stiff English' },
]

const args = process.argv.slice(2)
let onlyBatch = null
let strictStyle = false
for (let i = 0; i < args.length; i += 1) {
  if (args[i] === '--batch' && args[i + 1]) {
    onlyBatch = Number(args[i + 1])
    i += 1
  } else if (args[i] === '--strict-style') {
    strictStyle = true
  }
}

const entries = allChapterEntries()
const targetEntries = onlyBatch
  ? entries.slice((onlyBatch - 1) * 5, onlyBatch * 5)
  : entries

const errors = []
const warnings = []
const err = (ctx, msg) => errors.push(`[${ctx}] ${msg}`)
const warn = (ctx, msg) => warnings.push(`[${ctx}] ${msg}`)

function checkTextStyle(ctx, field, val) {
  if (!val || typeof val !== 'object') {
    err(ctx, `${field} must be { en, ne }`)
    return
  }
  if (typeof val.en !== 'string' || !val.en.trim()) err(ctx, `${field}.en empty`)
  if (typeof val.ne !== 'string' || !val.ne.trim()) err(ctx, `${field}.ne empty`)
  else if (!DEVANAGARI.test(val.ne)) err(ctx, `${field}.ne has no Devanagari`)

  if (typeof val.en === 'string') {
    for (const { re, label } of BAD_ENGLISH) {
      if (re.test(val.en)) warn(ctx, `${field}.en has ${label}`)
    }
  }
  if (typeof val.ne === 'string') {
    if (val.ne.includes('आशा') || val.ne.includes('गुरुङ')) {
      warn(ctx, `${field}.ne has legacy name आशा/गुरुङ (use लक्ष्मी/श्रेष्ठ)`)
    }
    for (const term of BANNED_NEPALI) {
      if (val.ne.includes(term)) warn(ctx, `${field}.ne has banned Nepali term "${term}"`)
    }
  }
}

function checkDe(ctx, field, s) {
  if (typeof s !== 'string' || !s.trim()) err(ctx, `${field} missing`)
  else {
    if (DEVANAGARI.test(s)) err(ctx, `${field} contains Devanagari`)
    if (/\bAsha\b|\bGurung\b/.test(s)) err(ctx, `${field} contains legacy name Asha/Gurung`)
  }
}

const globalPhraseIds = new Set()
const globalVocabIds = new Set()
let chaptersChecked = 0
let totalDialogues = 0
let totalPhrases = 0
let totalVocab = 0

for (const entry of targetEntries) {
  const filePath = path.join(ROOT, 'src/content/chapters', `${entry.id}.js`)
  const ctx = entry.id
  if (!fs.existsSync(filePath)) {
    err(ctx, `Missing chapter file ${filePath}`)
    continue
  }
  let mod
  try {
    mod = await import(`file://${filePath}?t=${Date.now()}`)
  } catch (e) {
    err(ctx, `Failed to import ${filePath}: ${e.message}`)
    continue
  }
  const c = mod.default
  if (!c || typeof c !== 'object') {
    err(ctx, 'default export missing')
    continue
  }
  chaptersChecked += 1

  if (c.id !== entry.id) err(ctx, `id "${c.id}" !== "${entry.id}"`)
  if (c.unit !== entry.unit) err(ctx, `unit "${c.unit}" !== "${entry.unit}"`)
  if (c.status !== 'ready') err(ctx, `status must be "ready", got "${c.status}"`)
  if (c.scene && !VALID_SCENES.has(c.scene)) err(ctx, `invalid chapter scene "${c.scene}"`)
  checkDe(ctx, 'title.de', c.title?.de)
  checkTextStyle(ctx, 'title', c.title)
  checkTextStyle(ctx, 'situation', c.situation)
  checkTextStyle(ctx, 'mission', c.mission)

  if (!Array.isArray(c.canDo) || c.canDo.length < 2) err(ctx, 'canDo needs >= 2 items')
  else c.canDo.forEach((g, i) => checkTextStyle(ctx, `canDo[${i}]`, g))

  const lineIds = new Set()
  if (!Array.isArray(c.dialogues) || c.dialogues.length < 2) {
    err(ctx, `dialogues needs 2 or 3 dialogues (found ${c.dialogues?.length ?? 0})`)
  } else {
    c.dialogues.forEach((d, di) => {
      totalDialogues += 1
      const dCtx = `${ctx}.${d.id || `d${di + 1}`}`
      checkTextStyle(dCtx, 'title', d.title)
      checkTextStyle(dCtx, 'setting', d.setting)
      if (!['formal', 'informal'].includes(d.register)) err(dCtx, `register must be formal | informal (got ${d.register})`)
      if (d.scene && !VALID_SCENES.has(d.scene)) err(dCtx, `invalid dialogue scene "${d.scene}"`)
      if (!Array.isArray(d.lines) || d.lines.length < 4) {
        err(dCtx, 'dialogue needs >= 4 lines')
      } else {
        let lakshmiLines = 0
        d.lines.forEach((l) => {
          const lCtx = `${dCtx}.${l.id}`
          if (!l.id || lineIds.has(l.id)) err(lCtx, 'missing or duplicate line id')
          else lineIds.add(l.id)
          if (!CAST_KEYS.has(l.speaker)) err(lCtx, `unknown speaker "${l.speaker}"`)
          if (l.speaker === 'lakshmi') lakshmiLines += 1
          checkDe(lCtx, 'de', l.de)
          if (l.spoken != null) checkDe(lCtx, 'spoken', l.spoken)
          checkTextStyle(lCtx, 'gloss', l)
          for (const f of l.focus ?? []) {
            if (typeof l.de === 'string' && !l.de.includes(f)) {
              err(lCtx, `focus "${f}" not found in de "${l.de}"`)
            }
          }
          if (typeof l.de === 'string' && l.de.split(/\s+/).length > 16) {
            warn(lCtx, `line has ${l.de.split(/\s+/).length} words (keep <= 16 words for crisp shadowing)`)
          }
        })
        if (lakshmiLines === 0) err(dCtx, 'dialogue must include at least 1 line spoken by "lakshmi"')
      }
    })
  }

  if (!Array.isArray(c.phrases) || c.phrases.length < 8) {
    err(ctx, `phrases needs >= 8 phrases (found ${c.phrases?.length ?? 0})`)
  } else {
    c.phrases.forEach((p) => {
      totalPhrases += 1
      const pCtx = `${ctx}.phrase.${p.id}`
      if (!p.id?.startsWith(`${entry.id}-`)) err(pCtx, `phrase id "${p.id}" must start with "${entry.id}-"`)
      if (globalPhraseIds.has(p.id)) err(pCtx, `duplicate phrase id "${p.id}"`)
      globalPhraseIds.add(p.id)
      checkDe(pCtx, 'de', p.de)
      if (p.spoken != null) checkDe(pCtx, 'spoken', p.spoken)
      checkTextStyle(pCtx, 'gloss', p)
      if (p.note) checkTextStyle(pCtx, 'note', p.note)
      if (p.register && !REGISTERS.has(p.register)) err(pCtx, `bad register "${p.register}"`)
    })
  }

  if (!Array.isArray(c.theory) || c.theory.length < 2) {
    err(ctx, `theory needs >= 2 pragmatic/spoken-German cards (found ${c.theory?.length ?? 0})`)
  } else {
    c.theory.forEach((t, ti) => {
      const tCtx = `${ctx}.theory[${ti}]`
      if (!KINDS.has(t.kind)) err(tCtx, `invalid kind "${t.kind}"`)
      checkTextStyle(tCtx, 'title', t.title)
      checkTextStyle(tCtx, 'body', t.body)
      ;(t.examples ?? []).forEach((e, ei) => {
        checkDe(`${tCtx}.ex[${ei}]`, 'de', e.de)
        checkTextStyle(`${tCtx}.ex[${ei}]`, 'gloss', e)
      })
      if (t.table) {
        if (t.table.caption) checkTextStyle(`${tCtx}.table`, 'caption', t.table.caption)
        ;(t.table.rows ?? []).forEach((row, ri) => {
          if (row.length !== t.table.head.length) {
            err(`${tCtx}.table.row[${ri}]`, `row length ${row.length} !== head length ${t.table.head.length}`)
          }
        })
      }
    })
  }

  if (!Array.isArray(c.realTalk) || c.realTalk.length < 3) {
    err(ctx, `realTalk needs >= 3 textbook-vs-spoken contrasts (found ${c.realTalk?.length ?? 0})`)
  } else {
    c.realTalk.forEach((r, ri) => {
      const rCtx = `${ctx}.realTalk[${ri}]`
      checkDe(rCtx, 'textbook', r.textbook)
      checkDe(rCtx, 'spoken', r.spoken)
      checkTextStyle(rCtx, 'note', r.note)
    })
  }

  if (!Array.isArray(c.vocabulary) || c.vocabulary.length < 8) {
    err(ctx, `vocabulary needs >= 8 key words (found ${c.vocabulary?.length ?? 0})`)
  } else {
    c.vocabulary.forEach((v) => {
      totalVocab += 1
      const vCtx = `${ctx}.vocab.${v.id}`
      if (!v.id?.startsWith(`${entry.id}-`)) err(vCtx, `vocab id "${v.id}" must start with "${entry.id}-"`)
      if (globalVocabIds.has(v.id)) err(vCtx, `duplicate vocab id "${v.id}"`)
      globalVocabIds.add(v.id)
      checkDe(vCtx, 'de', v.de)
      checkTextStyle(vCtx, 'gloss', v)
      if (!POS.has(v.pos)) err(vCtx, `invalid pos "${v.pos}"`)
      if (v.pos === 'noun') {
        if (!ARTICLES.has(v.article)) err(vCtx, `noun needs article der|die|das (got ${v.article})`)
        if (typeof v.plural !== 'string' || !v.plural.trim()) err(vCtx, 'noun needs plural (or "—")')
        if (/^(der|die|das)\s/i.test(v.de)) err(vCtx, 'noun de must not include article')
      }
      if (v.example) {
        checkDe(`${vCtx}.example`, 'de', v.example.de)
        checkTextStyle(`${vCtx}.example`, 'gloss', v.example)
      }
    })
  }

  if (!Array.isArray(c.practice) || c.practice.filter((p) => p.type === 'respond').length < 3) {
    err(ctx, 'practice needs >= 3 "respond" shadowing prompt-reply items')
  } else {
    c.practice.forEach((p, pi) => {
      const qCtx = `${ctx}.practice[${pi}]`
      checkTextStyle(qCtx, 'prompt', p.prompt)
      if (p.explain) checkTextStyle(qCtx, 'explain', p.explain)
      if (p.type === 'respond') {
        checkDe(qCtx, 'cue.de', p.cue?.de)
        if (!CAST_KEYS.has(p.cue?.speaker)) err(qCtx, `unknown cue.speaker "${p.cue?.speaker}"`)
        checkDe(qCtx, 'model.de', p.model?.de)
        if (!CAST_KEYS.has(p.model?.speaker)) err(qCtx, `unknown model.speaker "${p.model?.speaker}"`)
      } else if (p.type === 'choose' || p.type === 'gap') {
        if (!Array.isArray(p.options) || p.options.length < 2) err(qCtx, 'needs >= 2 options')
        if (!(Number.isInteger(p.answer) && p.answer >= 0 && p.answer < p.options.length)) err(qCtx, 'answer index invalid')
        if (p.type === 'gap' && !p.de?.includes('___')) err(qCtx, 'gap needs ___')
      } else if (p.type === 'order') {
        checkDe(qCtx, 'de', p.de)
      } else {
        err(qCtx, `unknown practice type "${p.type}"`)
      }
    })
  }
}

console.log(
  `Validated Social Fluency: ${chaptersChecked} chapters · ${totalDialogues} dialogues · ${totalPhrases} phrases · ${totalVocab} vocab cards · ${errors.length} errors · ${warnings.length} style warnings`,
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
