#!/usr/bin/env node
// Generate natural 20-year-old female German audio (Vertex AI Gemini 3.8 Flash TTS · voice: Leda)
// across EVERY track in deutsch-saathi: Level Zero, Vocabulary (front + 3D flip backs),
// Essential Grammar, Social Fluency, and Exam Courses (A1–C2 Core, Redemittel, Shadowing, Goethe Hören/Sprechen).
//
// Features:
//   - Verified <long pause> multi-clip batching (10–14× faster under Vertex AI RPM limits)
//     with triple-lock silence-span + per-item duration verification and automatic half/single fallback.
//   - Paced token-bucket scheduler (--rpm 18) with adaptive 429 backoff (zero thundering herd).
//   - Auto-refreshing gcloud ADC OAuth token (every 35m + on 401).
//   - Live resumable checkpointing to durations.json, lesson-NNN.json, and public/audio/de/manifest.json.
//
// Usage:
//   npm run audio -- --dry-run
//   npm run audio -- --track foundations
//   npm run audio -- --track vocab --limit 40
//   npm run audio -- --track all --rpm 18

import { createHash, randomBytes } from 'node:crypto'
import { execFile, execSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, unlinkSync, writeFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { promisify } from 'node:util'
import { fileURLToPath, pathToFileURL } from 'node:url'

const execFileAsync = promisify(execFile)

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const LESSONS = path.join(ROOT, 'public/social-fluency/lessons')
const COURSE = path.join(ROOT, 'public/audio/artico-course/v1')
const TEXT_DIR = path.join(ROOT, 'public/audio/de')
const TEXT_MANIFEST = path.join(TEXT_DIR, 'manifest.json')
const DURATIONS = path.join(COURSE, 'durations.json')

const args = process.argv.slice(2)
const flag = (n) => args.includes(`--${n}`)
const opt = (n, d) => {
  const i = args.indexOf(`--${n}`)
  return i >= 0 ? args[i + 1] : d
}
const DRY = flag('dry-run')
const FORCE = flag('force')
const NO_BATCH = flag('no-batch')
const TRACK = opt('track', 'all') // foundations | vocab | grammar | social | exam | all
const LIMIT = Number(opt('limit', Infinity))
const RPM = Math.max(1, Number(opt('rpm', 18)))
const CONCURRENCY = Math.max(1, Number(opt('concurrency', 4)))

const envFile = path.join(ROOT, '.env')
if (existsSync(envFile)) {
  for (const line of readFileSync(envFile, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/)
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '')
  }
}

const PROJECT_ID = process.env.GOOGLE_CLOUD_PROJECT || 'shadowing-app-468606'
const MODEL = 'gemini-3.8-flash-tts'
const VOICE = 'Leda'
const ENDPOINT = `https://aiplatform.googleapis.com/v1/projects/${PROJECT_ID}/locations/global/publishers/google/models/${MODEL}:generateContent`

const SINGLE_STYLES = {
  letter:
    'Youthful, crisp, clear 20-year-old native German young woman pronouncing a single German alphabet letter name cleanly in standard Hochdeutsch.',
  word:
    'Youthful, clear, friendly 20-year-old native German young woman pronouncing a German vocabulary word or short phrase naturally in standard Hochdeutsch.',
  twister:
    'Youthful, bright, highly articulate 20-year-old native German young woman reciting a German tongue twister clearly at a steady, rhythmic pace.',
  sentence:
    'Youthful, warm, natural 20-year-old native German young woman speaking contemporary everyday standard German (Hochdeutsch) at a friendly, relaxed conversational pace.',
}

const BATCH_STYLES = {
  word:
    'Youthful, clear, friendly 20-year-old native German young woman pronouncing separate German vocabulary entries cleanly in standard Hochdeutsch, pausing completely silently between each separate entry.',
  twister:
    'Youthful, bright, articulate 20-year-old native German young woman reciting separate German tongue twisters clearly at a steady pace, keeping each item fluid inside and pausing silently between separate items.',
  sentence:
    'Youthful, warm, natural 20-year-old native German young woman speaking separate contemporary German items in natural Hochdeutsch; keep any internal punctuation quick and continuous within an item, and leave a full silent pause only where marked between separate items.',
}

const normalize = (raw) =>
  String(raw ?? '')
    .replace(/\*\([^)]*\)\*/g, '')
    .replace(/[*`]/g, '')
    .replace(/\s+/g, ' ')
    .trim()

const clipPath = (voice, text) => {
  const h = createHash('sha256').update(`${MODEL}|${voice}|${text}`).digest('hex')
  return `clips/${h.slice(0, 2)}/${h.slice(2, 26)}-${h.slice(26, 38)}.mp3`
}

// ---------- collect ----------
if (!existsSync(LESSONS)) {
  console.error('No compiled lessons. Run: npm run compile')
  process.exit(1)
}

const jobs = new Map() // asset → { voice, text, style, track, asset }
const groupClips = {} // group → { id: [text, asset] }
const textEntries = {} // `0|${text}` → asset
const trackCounts = {}

const addJob = (text, style = 'sentence', track = 'social') => {
  const asset = clipPath(VOICE, text)
  if (!jobs.has(asset)) {
    jobs.set(asset, { voice: VOICE, text, style, track, asset })
    trackCounts[track] = (trackCounts[track] ?? 0) + 1
  }
  return asset
}

const addText = (raw, style = 'sentence', track = 'social') => {
  const text = normalize(raw ?? '')
  if (!text) return null
  const asset = addJob(text, style, track)
  textEntries[`0|${text}`] = asset
  return asset
}

function walk(value, onString, key = '') {
  if (Array.isArray(value)) value.forEach((v) => walk(v, onString, key))
  else if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) walk(v, onString, k)
  } else if (typeof value === 'string') onString(key, value)
}

const SPOKEN_KEYS = new Set(['spokenText', 'replySpokenText', 'exampleSpokenText', 'vocabWordSpoken'])
for (const file of readdirSync(LESSONS).filter((f) => f.endsWith('.json'))) {
  const lesson = JSON.parse(readFileSync(path.join(LESSONS, file), 'utf8'))
  const group = `lesson-${String(lesson.lessonNumber).padStart(3, '0')}`
  for (const section of lesson.sections ?? []) {
    for (const block of section.blocks ?? []) {
      if (block.kind === 'conversation') {
        for (const turn of block.turns ?? []) {
          const text = normalize(turn.spokenText)
          if (!text) continue
          const asset = addJob(text, 'sentence', 'social')
          ;(groupClips[group] ??= {})[turn.id] = [text, asset]
          textEntries[`0|${text}`] = asset
        }
      }
      if (block.kind === 'phrase-clusters') {
        for (const cl of block.clusters ?? []) {
          ;(cl.prompts ?? []).forEach((p) => addText(p.spokenText, 'sentence', 'social'))
          ;(cl.replies ?? []).forEach((r) => addText(r.spokenText, 'sentence', 'social'))
        }
      }
    }
  }
  walk(lesson, (key, s) => {
    if (SPOKEN_KEYS.has(key)) addText(s, key === 'vocabWordSpoken' ? 'word' : 'sentence', 'social')
  })
  for (const q of lesson.situationalQuestions ?? []) {
    for (const o of q.options ?? []) addText(o, 'sentence', 'social')
  }
  for (const p of lesson.practicePhrases ?? []) {
    if (p.coupledReply?.spokenText) addText(p.coupledReply.spokenText, 'sentence', 'social')
  }
}

const EXTRAS = path.join(ROOT, 'src/content/speech-extras')
if (existsSync(EXTRAS)) {
  for (const file of readdirSync(EXTRAS).filter((f) => f.endsWith('.js')).sort()) {
    const mod = await import(pathToFileURL(path.join(EXTRAS, file)).href)
    const fallbackTrack = path.basename(file, '.js')
    for (const item of mod.default ?? []) {
      if (typeof item === 'string') addText(item, 'sentence', fallbackTrack)
      else if (item?.text) addText(item.text, item.style ?? 'sentence', item.track ?? fallbackTrack)
    }
  }
}

// Track ordering so Lakshmi's core learning tracks finish first when --track all
const TRACK_ORDER = { foundations: 0, vocab: 1, grammar: 2, social: 3, exam: 4 }
const allJobs = [...jobs.values()].sort(
  (a, b) => (TRACK_ORDER[a.track] ?? 9) - (TRACK_ORDER[b.track] ?? 9),
)
const filteredJobs = TRACK === 'all' ? allJobs : allJobs.filter((j) => j.track === TRACK)
const missing = filteredJobs.filter((j) => FORCE || !existsSync(path.join(COURSE, j.asset))).slice(0, LIMIT)
const chars = missing.reduce((n, j) => n + j.text.length, 0)

console.log(`Model: ${MODEL} · Voice: ${VOICE} (20yo female de-DE) · Project: ${PROJECT_ID} · RPM: ${RPM}`)
console.log(`Track: ${TRACK} · Breakdown:`, trackCounts)
console.log(
  `Recordings (${TRACK}): ${filteredJobs.length} · present: ${filteredJobs.length - missing.length} · missing: ${missing.length} · chars: ${chars.toLocaleString()}`,
)

function writeIndexes(durationsMap) {
  mkdirSync(path.join(COURSE, 'index'), { recursive: true })
  for (const [group, clips] of Object.entries(groupClips)) {
    const out = {}
    let complete = true
    for (const [id, [text, asset]] of Object.entries(clips)) {
      if (existsSync(path.join(COURSE, asset)) && durationsMap[asset]) {
        out[id] = [text, asset, durationsMap[asset]]
      } else {
        complete = false
      }
    }
    writeFileSync(path.join(COURSE, 'index', `${group}.json`), JSON.stringify({ schema: 1, complete, clips: out }))
  }
  const files = {}
  for (const [key, asset] of Object.entries(textEntries)) {
    if (existsSync(path.join(COURSE, asset))) files[key] = `../artico-course/v1/${asset}`
  }
  mkdirSync(TEXT_DIR, { recursive: true })
  writeFileSync(TEXT_MANIFEST, JSON.stringify({ files }))
  return Object.keys(files).length
}

const durations = existsSync(DURATIONS) ? JSON.parse(readFileSync(DURATIONS, 'utf8')) : {}

if (DRY || !missing.length) {
  const n = writeIndexes(durations)
  console.log(DRY ? 'Dry run — no API calls.' : `Nothing to synthesise. Indexed ${n} text recordings.`)
  process.exit(0)
}

// ---------- ADC token manager ----------
let cachedToken = ''
let tokenFetchedAt = 0
function getAccessToken(forceRefresh = false) {
  const now = Date.now()
  if (!forceRefresh && cachedToken && now - tokenFetchedAt < 35 * 60 * 1000) return cachedToken
  cachedToken = execSync('gcloud auth application-default print-access-token', {
    stdio: ['ignore', 'pipe', 'ignore'],
  })
    .toString()
    .trim()
  tokenFetchedAt = now
  return cachedToken
}
try {
  getAccessToken(true)
} catch {
  console.error('\nNo gcloud ADC credentials found. Run: gcloud auth application-default login\n')
  process.exit(1)
}

// ---------- Global smooth RPM pacer ----------
const baseIntervalMs = Math.ceil(60_000 / RPM)
let minIntervalMs = baseIntervalMs
let nextLaunchAt = Date.now()
let globalCooldownUntil = 0

async function acquireSlot() {
  while (true) {
    const now = Date.now()
    const target = Math.max(nextLaunchAt, globalCooldownUntil)
    if (now >= target) {
      nextLaunchAt = now + minIntervalMs
      return
    }
    const wait = target - now
    nextLaunchAt = target + minIntervalMs
    await new Promise((r) => setTimeout(r, wait))
    return
  }
}

function noteRateLimit() {
  globalCooldownUntil = Math.max(globalCooldownUntil, Date.now() + 8000)
  minIntervalMs = Math.min(5500, Math.round(minIntervalMs * 1.08))
}

function noteSuccess() {
  if (minIntervalMs > baseIntervalMs) {
    minIntervalMs = Math.max(baseIntervalMs, Math.round(minIntervalMs * 0.985))
  }
}

let totalInputTokens = 0
let totalAudioTokens = 0
let apiCalls = 0

async function callGeminiTts(text, stylePrompt, attempt = 1) {
  await acquireSlot()
  apiCalls++
  const token = getAccessToken(attempt > 1)
  const body = {
    contents: [
      {
        role: 'user',
        parts: [{ text, speechMetadata: { style: stylePrompt } }],
      },
    ],
    generationConfig: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        languageCode: 'de-DE',
        voiceConfig: { prebuiltVoiceConfig: { voiceName: VOICE } },
      },
    },
  }

  let res
  try {
    res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'x-goog-user-project': PROJECT_ID,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(95_000),
    })
  } catch (netErr) {
    if (attempt <= 5) {
      await new Promise((r) => setTimeout(r, 1500 * attempt + Math.random() * 800))
      return callGeminiTts(text, stylePrompt, attempt + 1)
    }
    throw netErr
  }

  if (res.status === 401 && attempt <= 3) {
    getAccessToken(true)
    return callGeminiTts(text, stylePrompt, attempt + 1)
  }
  if ((res.status === 429 || res.status >= 500) && attempt <= 7) {
    if (res.status === 429) noteRateLimit()
    const backoff = Math.min(35_000, 2000 * 2 ** Math.min(attempt, 4)) + Math.random() * 1200
    await new Promise((r) => setTimeout(r, backoff))
    return callGeminiTts(text, stylePrompt, attempt + 1)
  }
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: ${(await res.text()).slice(0, 320)}`)
  }

  const data = await res.json()
  const parts = data?.candidates?.[0]?.content?.parts ?? []
  const audioPart = parts.find((p) => p?.inlineData?.data)
  if (!audioPart) {
    if (attempt <= 3) {
      await new Promise((r) => setTimeout(r, 1500 * attempt))
      return callGeminiTts(text, stylePrompt, attempt + 1)
    }
    throw new Error(`No inlineData audio (finishReason=${data?.candidates?.[0]?.finishReason})`)
  }
  const wavBuf = Buffer.from(audioPart.inlineData.data, 'base64')
  if (wavBuf.length < 1000) {
    if (attempt <= 3) return callGeminiTts(text, stylePrompt, attempt + 1)
    throw new Error(`Tiny WAV payload: ${wavBuf.length}B`)
  }
  const usage = data?.usageMetadata
  if (usage) {
    totalInputTokens += Number(usage.promptTokenCount ?? 0)
    totalAudioTokens += Number(usage.candidatesTokenCount ?? 0)
  }
  noteSuccess()
  return wavBuf
}

async function probeDuration(filePath) {
  const { stdout } = await execFileAsync('ffprobe', [
    '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', filePath,
  ])
  return Math.round(Number(stdout.trim()) * 1000) / 1000
}

async function encodeSlice(srcWav, destMp3, startSec = null, endSec = null) {
  const tmpMp3 = `${destMp3}.${randomBytes(4).toString('hex')}.tmp.mp3`
  mkdirSync(path.dirname(destMp3), { recursive: true })
  const ffArgs = ['-y', '-v', 'error']
  if (startSec !== null) ffArgs.push('-ss', startSec.toFixed(3))
  if (endSec !== null) ffArgs.push('-to', endSec.toFixed(3))
  ffArgs.push('-i', srcWav, '-codec:a', 'libmp3lame', '-b:a', '64k', '-ar', '24000', '-ac', '1', '-f', 'mp3', tmpMp3)
  try {
    await execFileAsync('ffmpeg', ffArgs)
    const dur = await probeDuration(tmpMp3)
    if (!Number.isFinite(dur) || dur < 0.15) throw new Error(`Invalid duration ${dur}s`)
    renameSync(tmpMp3, destMp3)
    return dur
  } finally {
    try { if (existsSync(tmpMp3)) unlinkSync(tmpMp3) } catch {}
  }
}

async function detectSpeechSpans(wavPath, totalDur, minSilenceSec) {
  const { stderr } = await execFileAsync('ffmpeg', [
    '-i', wavPath, '-af', `silencedetect=noise=-38dB:d=${minSilenceSec.toFixed(2)}`, '-f', 'null', '-',
  ])
  const starts = [...stderr.matchAll(/silence_start:\s*([0-9.]+)/g)].map((m) => Number(m[1]))
  const ends = [...stderr.matchAll(/silence_end:\s*([0-9.]+)/g)].map((m) => Number(m[1]))
  const silences = []
  for (let i = 0; i < starts.length; i++) {
    silences.push([starts[i], ends[i] ?? totalDur])
  }
  const spans = []
  let cur = 0
  for (const [s, e] of silences) {
    if (s - cur > 0.14) spans.push({ start: cur, end: s, dur: s - cur })
    cur = e
  }
  if (totalDur - cur > 0.14) spans.push({ start: cur, end: totalDur, dur: totalDur - cur })
  return spans
}

function durationPlausible(text, dur) {
  const words = text.split(/\s+/).filter(Boolean).length
  const minDur = Math.max(0.22, words * 0.13)
  const maxDur = Math.max(4.5, text.length * 0.24 + 3.2)
  return dur >= minDur && dur <= maxDur
}

async function synthSingle(job, attempt = 1) {
  const stylePrompt = SINGLE_STYLES[job.style] ?? SINGLE_STYLES.sentence
  const wavBuf = await callGeminiTts(job.text, stylePrompt)
  const tmpWav = path.join(os.tmpdir(), `ds-1-${process.pid}-${randomBytes(5).toString('hex')}.wav`)
  try {
    writeFileSync(tmpWav, wavBuf)
    const destMp3 = path.join(COURSE, job.asset)
    const dur = await encodeSlice(tmpWav, destMp3)
    const maxReasonableSec = Math.max(8, job.text.length * 0.28 + 6)
    if (dur > maxReasonableSec && attempt <= 2) {
      try { unlinkSync(destMp3) } catch {}
      return synthSingle(job, attempt + 1)
    }
    durations[job.asset] = dur
  } finally {
    try { unlinkSync(tmpWav) } catch {}
  }
}

// Returns true if batch succeeded cleanly, false if it needs split/single fallback.
async function trySynthBatch(batch) {
  const style = batch[0].style
  const isWord = style === 'word'
  const sep = isWord ? ' <long pause> <long pause> ' : ' <long pause> <long pause> <long pause> '
  const transcript = batch.map((j) => j.text).join(sep)
  const wavBuf = await callGeminiTts(transcript, BATCH_STYLES[style] ?? BATCH_STYLES.sentence)
  const tmpWav = path.join(os.tmpdir(), `ds-b-${process.pid}-${randomBytes(5).toString('hex')}.wav`)
  try {
    writeFileSync(tmpWav, wavBuf)
    const totalDur = await probeDuration(tmpWav)
    const thresholds = isWord ? [0.90, 0.75, 0.60, 0.50] : [1.20, 1.00, 0.85, 0.70]
    let matched = null
    for (const d of thresholds) {
      const spans = await detectSpeechSpans(tmpWav, totalDur, d)
      if (spans.length === batch.length) {
        const allOk = spans.every((sp, i) => durationPlausible(batch[i].text, sp.dur))
        if (allOk) {
          matched = spans
          break
        }
      }
    }
    if (!matched) return false

    // Slice every verified span with clean padding clamped to adjacent silence midpoints.
    for (let i = 0; i < batch.length; i++) {
      const sp = matched[i]
      const prevEnd = i > 0 ? matched[i - 1].end : 0
      const nextStart = i + 1 < matched.length ? matched[i + 1].start : totalDur
      const padPre = Math.min(0.05, (sp.start - prevEnd) * 0.4)
      const padPost = Math.min(0.07, (nextStart - sp.end) * 0.4)
      const s = Math.max(0, sp.start - padPre)
      const e = Math.min(totalDur, sp.end + padPost)
      const destMp3 = path.join(COURSE, batch[i].asset)
      const dur = await encodeSlice(tmpWav, destMp3, s, e)
      durations[batch[i].asset] = dur
    }
    return true
  } finally {
    try { unlinkSync(tmpWav) } catch {}
  }
}

// ---------- build smart task queue ----------
const MULTI_RX = /[.!?]\s+\S|—|–|\.\.\./
function buildBatches(items) {
  if (NO_BATCH) return items.map((j) => [j])
  const batchedTasks = []
  const singleTasks = []
  // Group consecutively by (track, bucket) so tracks finish in clean priority order (vocab -> grammar -> social -> exam)
  const groups = new Map()
  for (const j of items) {
    if (j.style === 'letter' || j.text.length > 180) {
      singleTasks.push([j])
      continue
    }
    const isMulti = MULTI_RX.test(j.text)
    const key = `${j.track}|${j.style}|${isMulti ? 'multi' : 'single'}`
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key).push(j)
  }
  for (const [key, list] of groups.entries()) {
    const [, style, kind] = key.split('|')
    const maxItems = style === 'word' ? 16 : kind === 'multi' ? 6 : 12
    const maxChars = style === 'word' ? 440 : kind === 'multi' ? 560 : 760
    let cur = []
    let curChars = 0
    for (const j of list) {
      if (cur.length >= maxItems || (cur.length > 0 && curChars + j.text.length > maxChars)) {
        batchedTasks.push(cur)
        cur = []
        curChars = 0
      }
      cur.push(j)
      curChars += j.text.length
    }
    if (cur.length) batchedTasks.push(cur)
  }
  // Run fast multi-clip batches first (vocab -> grammar -> social -> exam), then long singletons at the end.
  return [...batchedTasks, ...singleTasks]
}

const workQueue = buildBatches(missing)
const totalClipsTarget = missing.length
console.log(`Planned ${workQueue.length} initial task(s) for ${totalClipsTarget} clips (avg ${(totalClipsTarget / Math.max(1, workQueue.length)).toFixed(1)} clips/call).`)

let clipsDone = 0
let clipsFailed = 0
let batchHits = 0
let batchSplits = 0
const failedList = []
const startedAt = Date.now()
let lastCheckpointAt = Date.now()

function checkpoint() {
  mkdirSync(COURSE, { recursive: true })
  writeFileSync(DURATIONS, JSON.stringify(durations))
  writeIndexes(durations)
  lastCheckpointAt = Date.now()
}

process.on('SIGINT', () => {
  console.log('\nInterrupted — saving checkpoint...')
  checkpoint()
  process.exit(130)
})

function logProgress() {
  const elapsedSec = Math.max(1, (Date.now() - startedAt) / 1000)
  const rate = clipsDone / elapsedSec
  const remaining = Math.max(0, totalClipsTarget - clipsDone - clipsFailed)
  const etaMin = rate > 0 ? (remaining / rate / 60).toFixed(1) : '?'
  const estUsd = ((totalInputTokens * 0.5 + totalAudioTokens * 9.0) / 1_000_000).toFixed(2)
  console.log(
    `[${clipsDone}/${totalClipsTarget}] failed=${clipsFailed} calls=${apiCalls} batches=${batchHits} splits=${batchSplits} · ${rate.toFixed(1)} clips/s · ETA ${etaMin}m · ~$${estUsd}`,
  )
}

async function worker() {
  while (workQueue.length) {
    const batch = workQueue.shift()
    if (!batch || !batch.length) continue
    // Skip any clips already produced (defensive)
    const pending = batch.filter((j) => FORCE || !existsSync(path.join(COURSE, j.asset)))
    if (!pending.length) continue

    if (pending.length === 1) {
      const job = pending[0]
      try {
        await synthSingle(job)
        clipsDone++
      } catch (e) {
        clipsFailed++
        failedList.push({ track: job.track, text: job.text, error: e.message })
        console.error(`\n✗ [${job.track}] "${job.text.slice(0, 60)}": ${e.message}`)
        if (/HTTP 403/.test(e.message)) {
          console.error('Permission/billing error — stopping.')
          workQueue.length = 0
        }
      }
    } else {
      try {
        const ok = await trySynthBatch(pending)
        if (ok) {
          batchHits++
          clipsDone += pending.length
        } else {
          batchSplits++
          if (pending.length <= 4) {
            for (const j of pending) workQueue.push([j])
          } else {
            const mid = Math.ceil(pending.length / 2)
            workQueue.push(pending.slice(0, mid), pending.slice(mid))
          }
        }
      } catch (e) {
        if (/HTTP 403/.test(e.message)) {
          console.error(`\nPermission/billing error — stopping: ${e.message}`)
          workQueue.length = 0
          break
        }
        // Fallback: split into single items so no transient batch error loses clips
        batchSplits++
        for (const j of pending) workQueue.push([j])
      }
    }

    if (Date.now() - lastCheckpointAt > 20_000 || clipsDone === totalClipsTarget) {
      checkpoint()
      logProgress()
    }
  }
}

await Promise.all(Array.from({ length: Math.min(CONCURRENCY, Math.max(1, workQueue.length)) }, worker))
checkpoint()
const indexed = writeIndexes(durations)
const estUsd = ((totalInputTokens * 0.5 + totalAudioTokens * 9.0) / 1_000_000).toFixed(2)
console.log(
  `\nFinished: ${clipsDone} new clip(s), ${clipsFailed} failed, ${apiCalls} API call(s) (batches=${batchHits}, splits=${batchSplits}). ${indexed} total text lines indexed. Tokens: in=${totalInputTokens.toLocaleString()}, audio=${totalAudioTokens.toLocaleString()} (~$${estUsd}).`,
)
if (failedList.length) {
  mkdirSync(path.join(ROOT, '.cache'), { recursive: true })
  writeFileSync(path.join(ROOT, '.cache/audio_failed.json'), JSON.stringify(failedList, null, 2))
  process.exit(1)
}
