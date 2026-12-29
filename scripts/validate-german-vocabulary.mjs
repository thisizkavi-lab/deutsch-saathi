#!/usr/bin/env node
// Strict automated validator for German Illustrated Vocabulary (40 topics + 3D flip spoken backs).
// Usage:
//   node scripts/validate-german-vocabulary.mjs [--batch 1..8] [--strict-style]

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { countryPracticeGroups } from '../src/web/vocabularyCountryPractice.js'
import { numberGroups } from '../src/web/vocabularyLesson02.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')

const org = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/web/vocabularyOrganized.json'), 'utf8'))
const bp = JSON.parse(fs.readFileSync(path.join(ROOT, '.cache/research/vocabulary_blueprint.json'), 'utf8'))
const orgByNum = new Map(org.lessons.map((l) => [l.sourceLesson, l]))

const BAD_NEPALI_PATTERNS = [
  { re: /कृपया\s+ध्यान\s+दिनुहोस्/, label: 'bookish Nepali' },
  { re: /तत्पश्चात्|यद्यपि|तथापि|अतः|किन्तु|परन्तु|सर्वप्रथम|सप्ताहन्त|अन्तर्वार्ता|विश्वविद्यालय|विद्यालय|अभिवादन/, label: 'heavy Sanskrit word' },
  { re: /क्योंकि|लेकिन|मगर|शायद|ज़्यादा|किराया|खरीदारी|दोस्त|पसंद|मुश्किल|जरूरत|बहुत\s+अच्छा|ठीक\s+है/, label: 'Hindi-ism' },
]

const BAD_ENGLISH_PATTERNS = [
  { re: /\bAsha\b/, label: 'legacy character Asha (use Lakshmi)' },
  { re: /\b(?:heretofore|aforementioned|utilize|commence)\b/i, label: 'stiff English jargon' },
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

function validKeysForTopic(n) {
  if (n === 1) {
    return {
      groupCount: countryPracticeGroups().length,
      keys: new Set(countryPracticeGroups().flatMap((g) => g.items.map((it) => it.term))),
    }
  }
  if (n === 2) {
    return {
      groupCount: numberGroups.length,
      keys: new Set(numberGroups.flatMap((g) => g.items.map((it) => it.term))),
    }
  }
  const lesson = orgByNum.get(n)
  if (!lesson) return { groupCount: 0, keys: new Set() }
  const keys = new Set()
  lesson.groups.forEach((g, idx) => {
    g.items.forEach(([term]) => {
      if (n === 5 && idx === 0 && term === 'colors') return
      if (n === 14 && idx === 0 && term === 'body, parts of') return
      keys.add(term)
    })
    if (n === 5 && idx === 0) keys.add('white')
  })
  return { groupCount: lesson.groups.length, keys }
}

const errors = []
const warnings = []
const err = (ctx, msg) => errors.push(`[${ctx}] ${msg}`)
const warn = (ctx, msg) => warnings.push(`[${ctx}] ${msg}`)

const batches = onlyBatch ? [onlyBatch] : [1, 2, 3, 4, 5, 6, 7, 8]
let totalTopics = 0
let totalWords = 0
let totalUsageBacks = 0

for (const b of batches) {
  const pad = String(b).padStart(2, '0')
  const expectedSlice = bp.topics.slice((b - 1) * 5, b * 5)
  const vocabPath = path.join(ROOT, `src/content/vocabulary/batches/batch${pad}.js`)
  const usagePath = path.join(ROOT, `src/content/vocabulary/usage/batch${pad}.js`)

  let vMod, uMod
  try {
    vMod = await import(`file://${vocabPath}?t=${Date.now()}`)
  } catch (e) {
    err(`batch${pad}`, `Failed to import ${vocabPath}: ${e.message}`)
    continue
  }
  try {
    uMod = await import(`file://${usagePath}?t=${Date.now()}`)
  } catch (e) {
    err(`batch${pad}`, `Failed to import ${usagePath}: ${e.message}`)
    continue
  }

  const vBatch = vMod.vocabBatch || {}
  const uBatch = uMod.usageBatch || {}

  for (const exp of expectedSlice) {
    const n = exp.sourceLesson
    const ctx = `topic-${String(n).padStart(2, '0')}`
    totalTopics += 1
    const topic = vBatch[n]
    const usageTopic = uBatch[n]

    if (!topic) {
      err(ctx, `Missing topic ${n} (${exp.deTitle}) in batch${pad}.js`)
      continue
    }
    if (!usageTopic) {
      err(ctx, `Missing spoken usage map for topic ${n} in usage/batch${pad}.js`)
    }

    if (!topic.title?.de?.trim() || !topic.title?.en?.trim() || !topic.title?.ne?.trim()) {
      err(ctx, 'title must have non-empty { de, en, ne }')
    }
    if (topic.title?.ne && !/[\u0900-\u097F]/.test(topic.title.ne)) {
      err(ctx, 'title.ne missing Devanagari')
    }

    const { groupCount, keys: validKeys } = validKeysForTopic(n)
    if (!Array.isArray(topic.groups) || topic.groups.length !== groupCount) {
      err(ctx, `groups length (${topic.groups?.length}) must match Artico groups (${groupCount})`)
    } else {
      topic.groups.forEach((g, gi) => {
        if (!g?.de?.trim() || !g?.en?.trim() || !g?.ne?.trim()) {
          err(ctx, `groups[${gi}] missing de/en/ne`)
        }
      })
    }

    const words = topic.words || {}
    const wordKeys = Object.keys(words)
    if (wordKeys.length < 18) {
      err(ctx, `Too few curated words (${wordKeys.length}); expected at least 18 (target ${exp.targetWordCount})`)
    }

    for (const key of wordKeys) {
      totalWords += 1
      if (!validKeys.has(key)) {
        err(ctx, `Word key "${key}" does NOT exist in Artico source topic ${n}!`)
      }
      const row = words[key]
      if (!Array.isArray(row) || row.length < 3) {
        err(ctx, `words["${key}"] must be [de, plural, ne, enOverride?]`)
        continue
      }
      const [de, plural, ne, enOverride] = row
      if (typeof de !== 'string' || !de.trim()) err(ctx, `words["${key}"][0] German empty`)
      else if (/[\u0900-\u097F]/.test(de)) err(ctx, `words["${key}"][0] Devanagari leaked into German: "${de}"`)
      if (typeof plural !== 'string') err(ctx, `words["${key}"][1] plural must be string ("" if none)`)
      if (typeof ne !== 'string' || !ne.trim() || !/[\u0900-\u097F]/.test(ne)) {
        err(ctx, `words["${key}"][2] Nepali missing Devanagari`)
      }
      if (enOverride !== undefined && (typeof enOverride !== 'string' || !enOverride.trim())) {
        err(ctx, `words["${key}"][3] enOverride must be non-empty string if present`)
      }
      for (const { re, label } of BAD_NEPALI_PATTERNS) {
        if (typeof ne === 'string' && re.test(ne)) warn(ctx, `words["${key}"].ne has ${label}`)
      }

      // Verify 3D flip spoken usage back exists for EVERY single mapped word!
      const u = usageTopic?.[key]
      if (!u) {
        err(ctx, `Missing 3D flip spoken usage entry for "${key}" in usage/batch${pad}.js`)
      } else {
        totalUsageBacks += 1
        if (typeof u.de !== 'string' || u.de.trim().length < 8) {
          err(ctx, `usage["${key}"].de missing or too short`)
        } else if (/[\u0900-\u097F]/.test(u.de)) {
          err(ctx, `usage["${key}"].de Devanagari leaked into German: "${u.de}"`)
        }
        if (typeof u.highlight !== 'string' || !u.highlight.trim()) {
          err(ctx, `usage["${key}"].highlight missing`)
        } else if (typeof u.de === 'string' && !u.de.toLowerCase().includes(u.highlight.toLowerCase())) {
          err(ctx, `usage["${key}"].highlight "${u.highlight}" not found inside de "${u.de}"`)
        }
        if (typeof u.cue !== 'string' || !u.cue.trim()) {
          err(ctx, `usage["${key}"].cue missing`)
        }
        if (typeof u.en !== 'string' || !u.en.trim()) {
          err(ctx, `usage["${key}"].en missing`)
        }
        if (typeof u.ne !== 'string' || !u.ne.trim() || !/[\u0900-\u097F]/.test(u.ne)) {
          err(ctx, `usage["${key}"].ne missing Devanagari`)
        }
        for (const { re, label } of BAD_ENGLISH_PATTERNS) {
          if (typeof u.en === 'string' && re.test(u.en)) warn(ctx, `usage["${key}"].en has ${label}`)
          if (typeof u.de === 'string' && re.test(u.de)) warn(ctx, `usage["${key}"].de has ${label}`)
        }
        for (const { re, label } of BAD_NEPALI_PATTERNS) {
          if (typeof u.ne === 'string' && re.test(u.ne)) warn(ctx, `usage["${key}"].ne has ${label}`)
        }
      }
    }
  }
}

console.log(
  `Validated German Vocabulary: ${totalTopics} topics · ${totalWords} illustrated cards · ${totalUsageBacks} 3D flip spoken backs · ${errors.length} errors · ${warnings.length} style warnings`,
)

if (warnings.length > 0) {
  console.log('\nStyle warnings:')
  for (const w of warnings.slice(0, 40)) console.log(`  WARN  ${w}`)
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
