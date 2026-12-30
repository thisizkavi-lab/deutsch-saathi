#!/usr/bin/env node
// Generate authentic multi-speaker native German audio (Vertex AI gemini-3.8-flash-tts, de-DE)
// for all 44 full official Goethe-Zertifikat A1–C2 exams + 75 Exam Walkthroughs.
//
// Voices:
//   - Lakshmi & primary female: 'Leda' (youthful 20yo female Hochdeutsch — identical to rest of app)
//   - Secondary/tertiary female speakers: 'Kore', 'Aoede'
//   - Male speakers (dialogues, debates, announcements): 'Puck', 'Orus', 'Charon'
//
// Features:
//   - Verified <long pause> multi-clip batching grouped by (voice, style) for ~8-10x speed.
//   - Triple-lock ffmpeg silencedetect + per-item duration plausibility + automatic split/single fallback.
//   - Non-destructive merge into public/audio/de/manifest.json (`${voice}|${clean}` + fallback `0|`/`1|`)
//     and public/audio/artico-course/v1/durations.json — preserves all existing 12,206 course clips!
//
// Usage:
//   node scripts/generate-exam-audio.mjs --dry-run
//   node scripts/generate-exam-audio.mjs --levels b1,a2 --rpm 22 --concurrency 6
//   node scripts/generate-exam-audio.mjs --levels all --rpm 22 --concurrency 6

import { createHash, randomBytes } from 'node:crypto'
import { execFile, execSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, renameSync, unlinkSync, writeFileSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { promisify } from 'node:util'
import { fileURLToPath } from 'node:url'
import { MOCK_CATALOG, loadExamMock } from '../src/content/exam/mocks/index.js'
import { WALKTHROUGH_A1 } from '../src/content/exam/walkthroughs/a1.js'
import { WALKTHROUGH_A2 } from '../src/content/exam/walkthroughs/a2.js'
import { WALKTHROUGH_B1 } from '../src/content/exam/walkthroughs/b1.js'
import { WALKTHROUGH_B2 } from '../src/content/exam/walkthroughs/b2.js'
import { WALKTHROUGH_C1 } from '../src/content/exam/walkthroughs/c1.js'
import { WALKTHROUGH_C2 } from '../src/content/exam/walkthroughs/c2.js'
import { assignExamVoices, inferExamStyleKey } from '../src/web/exam-prep/examVoices.js'

const execFileAsync = promisify(execFile)

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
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
const LEVELS_RAW = opt('levels', 'all').toLowerCase()
const INCLUDE_WT = !flag('no-walkthroughs')
const RPM = Math.max(1, Number(opt('rpm', 22)))
const CONCURRENCY = Math.max(1, Number(opt('concurrency', 6)))
const BITRATE = opt('bitrate', '32k')
const LIMIT = Number(opt('limit', Infinity))

const envFile = path.join(ROOT, '.env')
if (existsSync(envFile)) {
  for (const line of readFileSync(envFile, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/)
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '')
  }
}

const PROJECT_ID = process.env.GOOGLE_CLOUD_PROJECT || 'shadowing-app-468606'
const MODEL = 'gemini-3.8-flash-tts'
const ENDPOINT = `https://aiplatform.googleapis.com/v1/projects/${PROJECT_ID}/locations/global/publishers/google/models/${MODEL}:generateContent`

const SINGLE_STYLES = {
  lakshmi:
    'Youthful, warm, natural 20-year-old native German young woman speaking clear contemporary Hochdeutsch at a confident, natural pace.',
  announcement:
    'Clear, crisp native German public-address announcer reading a station, airport, or store announcement (Durchsage) distinctly in standard Hochdeutsch.',
  voicemail:
    'Natural native German speaker leaving a clear, realistic voicemail or phone message in everyday standard Hochdeutsch.',
  radio:
    'Articulate, natural native German radio host or discussion guest speaking smoothly in clear broadcast Hochdeutsch.',
  lecture:
    'Clear, calm, well-paced native German speaker delivering an informative tour, briefing, or academic talk in standard Hochdeutsch.',
  speaking:
    'Warm, natural native German speaker in a clear Goethe oral exam exchange in standard Hochdeutsch.',
  dialogue:
    'Natural, warm native German speaker in an everyday conversation in clear contemporary Hochdeutsch.',
}

const BATCH_STYLES = {
  lakshmi:
    'Youthful, warm, natural 20-year-old native German young woman speaking separate contemporary German items in clear Hochdeutsch; keep internal sentences brisk and continuous inside each item, and hold a full 3-second silent pause ONLY at each <long pause> marker between separate items.',
  announcement:
    'Clear, crisp native German public-address announcer reading separate short German announcements in standard Hochdeutsch; keep internal sentences brisk and continuous inside each item, and hold a full 3-second silent pause ONLY at each <long pause> marker between separate items.',
  voicemail:
    'Natural native German speaker recording separate realistic German phone messages in clear Hochdeutsch; keep internal sentences brisk and continuous inside each item, and hold a full 3-second silent pause ONLY at each <long pause> marker between separate items.',
  radio:
    'Articulate native German radio speaker delivering separate broadcast lines in clear Hochdeutsch; keep internal sentences brisk and continuous inside each item, and hold a full 3-second silent pause ONLY at each <long pause> marker between separate items.',
  lecture:
    'Clear, calm native German speaker delivering separate informative presentation lines in standard Hochdeutsch; keep internal sentences brisk and continuous inside each item, and hold a full 3-second silent pause ONLY at each <long pause> marker between separate items.',
  speaking:
    'Warm, natural native German speaker delivering separate oral-exam dialogue lines in clear Hochdeutsch; keep internal sentences brisk and continuous inside each item, and hold a full 3-second silent pause ONLY at each <long pause> marker between separate items.',
  dialogue:
    'Natural native German speaker delivering separate everyday German conversation lines in clear Hochdeutsch; keep internal sentences brisk and continuous inside each item, and hold a full 3-second silent pause ONLY at each <long pause> marker between separate items.',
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

// Priority order: B2 first (primary target exam), B1 & A2 next, then A1, C1, C2
const PRIORITY_LEVELS = ['b2', 'b1', 'a2', 'a1', 'c1', 'c2']
const selectedLevels =
  LEVELS_RAW === 'all'
    ? PRIORITY_LEVELS
    : LEVELS_RAW.split(',').map((s) => s.trim()).filter(Boolean)

const jobs = new Map() // asset -> { voice, gender, text, style, level, asset }
const manifestAdditions = [] // { voice, gender, text, asset }
const levelCounts = {}
const voiceCounts = {}

function enqueue(rawText, voice, gender, style, level) {
  const text = normalize(rawText)
  if (!text) return
  const asset = clipPath(voice, text)
  manifestAdditions.push({ voice, gender, text, asset })
  if (!jobs.has(asset)) {
    jobs.set(asset, { voice, gender, text, style, level, asset })
    levelCounts[level] = (levelCounts[level] ?? 0) + 1
    voiceCounts[voice] = (voiceCounts[voice] ?? 0) + 1
  }
}

for (const lv of selectedLevels) {
  const list = MOCK_CATALOG[lv] || []
  for (const meta of list) {
    const mock = await loadExamMock(lv, meta.id)
    if (!mock) continue
    for (const part of mock.hoeren?.parts || []) {
      for (const clip of part.clips || []) {
        const voiced = assignExamVoices(clip.turns || [])
        for (const t of voiced) {
          const style = inferExamStyleKey({
            partTitle: part.title,
            clipLabel: clip.label,
            speaker: t.speaker,
            isSpeaking: false,
          })
          enqueue(t.de, t.voiceName, t.voiceGender, style, lv)
        }
      }
    }
    for (const part of mock.sprechen?.parts || []) {
      const cues = part.partnerCues || []
      const models = part.modelTurns || []
      const voiced = assignExamVoices([...cues, ...models])
      for (const t of voiced) {
        const style = inferExamStyleKey({
          partTitle: part.title,
          speaker: t.speaker,
          isSpeaking: true,
        })
        enqueue(t.de, t.voiceName, t.voiceGender, style, lv)
      }
    }
  }
}

if (INCLUDE_WT) {
  const WTS = [
    ['b1', WALKTHROUGH_B1],
    ['a2', WALKTHROUGH_A2],
    ['a1', WALKTHROUGH_A1],
    ['b2', WALKTHROUGH_B2],
    ['c1', WALKTHROUGH_C1],
    ['c2', WALKTHROUGH_C2],
  ]
  for (const [lv, wt] of WTS) {
    if (!selectedLevels.includes(lv)) continue
    for (const part of wt?.hoeren || []) {
      const voiced = assignExamVoices(part.turns || [])
      for (const t of voiced) {
        const style = inferExamStyleKey({
          partTitle: part.title,
          clipLabel: part.scenario?.de || '',
          speaker: t.speaker,
          isSpeaking: false,
        })
        enqueue(t.de, t.voiceName, t.voiceGender, style, `${lv}-wt`)
      }
    }
    for (const part of wt?.sprechen || []) {
      const voiced = assignExamVoices([...(part.partnerCues || []), ...(part.modelTurns || [])])
      for (const t of voiced) {
        const style = inferExamStyleKey({
          partTitle: part.title,
          speaker: t.speaker,
          isSpeaking: true,
        })
        enqueue(t.de, t.voiceName, t.voiceGender, style, `${lv}-wt`)
      }
    }
  }
}

const allJobs = [...jobs.values()]
const allMissing = allJobs.filter((j) => FORCE || !existsSync(path.join(COURSE, j.asset)))
const missing = allMissing.slice(0, LIMIT)
const missingChars = missing.reduce((n, j) => n + j.text.length, 0)

console.log(`Model: ${MODEL} · Project: ${PROJECT_ID} · Levels: [${selectedLevels.join(', ')}] · RPM: ${RPM} · Conc: ${CONCURRENCY}`)
console.log(`Level breakdown:`, levelCounts)
console.log(`Voice cast:`, voiceCounts)
console.log(
  `Exam recordings: ${allJobs.length} · already on disk: ${allJobs.length - allMissing.length} · missing: ${allMissing.length} (running ${missing.length}) · chars: ${missingChars.toLocaleString()}`,
)

const durations = existsSync(DURATIONS) ? JSON.parse(readFileSync(DURATIONS, 'utf8')) : {}

function mergeAndWriteManifest() {
  mkdirSync(COURSE, { recursive: true })
  mkdirSync(TEXT_DIR, { recursive: true })

  // Preserve ALL existing 12,206 course manifest keys non-destructively
  const existing = existsSync(TEXT_MANIFEST)
    ? (JSON.parse(readFileSync(TEXT_MANIFEST, 'utf8')).files ?? {})
    : {}

  let addedVoiceKeys = 0
  for (const item of manifestAdditions) {
    if (!existsSync(path.join(COURSE, item.asset))) continue
    const rel = `../artico-course/v1/${item.asset}`
    const vKey = `${item.voice}|${item.text}`
    if (!existing[vKey]) addedVoiceKeys += 1
    existing[vKey] = rel
    const slotKey = `${item.gender === 'male' ? 1 : 0}|${item.text}`
    if (!existing[slotKey]) existing[slotKey] = rel
  }

  const tmpDur = `${DURATIONS}.${process.pid}.tmp`
  writeFileSync(tmpDur, JSON.stringify(durations))
  renameSync(tmpDur, DURATIONS)

  const tmpMan = `${TEXT_MANIFEST}.${process.pid}.tmp`
  writeFileSync(tmpMan, JSON.stringify({ files: existing }))
  renameSync(tmpMan, TEXT_MANIFEST)
  return { totalKeys: Object.keys(existing).length, addedVoiceKeys }
}

if (DRY || !missing.length) {
  const { totalKeys } = mergeAndWriteManifest()
  console.log(DRY ? `Dry run — no API calls. (${totalKeys} manifest keys currently indexed.)` : `All clips present! Indexed ${totalKeys} total manifest keys.`)
  process.exit(0)
}

// ---------- Auth token manager ----------
let cachedToken = ''
let tokenFetchedAt = 0
function getAccessToken(forceRefresh = false) {
  if (process.env.CLOUDSDK_AUTH_ACCESS_TOKEN) return process.env.CLOUDSDK_AUTH_ACCESS_TOKEN
  if (process.env.CLOUDSDK_AUTH_ACCESS_TOKEN_FILE && existsSync(process.env.CLOUDSDK_AUTH_ACCESS_TOKEN_FILE)) {
    return readFileSync(process.env.CLOUDSDK_AUTH_ACCESS_TOKEN_FILE, 'utf8').trim()
  }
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
getAccessToken(true)

// ---------- Smooth RPM pacer with adaptive backoff ----------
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
  minIntervalMs = Math.min(5500, Math.round(minIntervalMs * 1.1))
}

function noteSuccess() {
  if (minIntervalMs > baseIntervalMs) {
    minIntervalMs = Math.max(baseIntervalMs, Math.round(minIntervalMs * 0.985))
  }
}

let totalInputTokens = 0
let totalAudioTokens = 0
let apiCalls = 0
let rateLimits429 = 0

async function callGeminiTts(voice, text, stylePrompt, attempt = 1) {
  await acquireSlot()
  apiCalls += 1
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
        voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } },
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
      signal: AbortSignal.timeout(110_000),
    })
  } catch (netErr) {
    if (attempt <= 5) {
      await new Promise((r) => setTimeout(r, 1500 * attempt + Math.random() * 800))
      return callGeminiTts(voice, text, stylePrompt, attempt + 1)
    }
    throw netErr
  }

  if (res.status === 401 && attempt <= 3) {
    getAccessToken(true)
    return callGeminiTts(voice, text, stylePrompt, attempt + 1)
  }
  if ((res.status === 429 || res.status >= 500) && attempt <= 8) {
    if (res.status === 429) {
      rateLimits429 += 1
      noteRateLimit()
    }
    const backoff = Math.min(35_000, 2000 * 2 ** Math.min(attempt, 4)) + Math.random() * 1200
    await new Promise((r) => setTimeout(r, backoff))
    return callGeminiTts(voice, text, stylePrompt, attempt + 1)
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
      return callGeminiTts(voice, text, stylePrompt, attempt + 1)
    }
    throw new Error(`No inlineData audio (finishReason=${data?.candidates?.[0]?.finishReason})`)
  }
  const wavBuf = Buffer.from(audioPart.inlineData.data, 'base64')
  if (wavBuf.length < 1000) {
    if (attempt <= 3) return callGeminiTts(voice, text, stylePrompt, attempt + 1)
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
  ffArgs.push('-i', srcWav, '-codec:a', 'libmp3lame', '-b:a', BITRATE, '-ar', '24000', '-ac', '1', '-f', 'mp3', tmpMp3)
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

async function detectAllSilences(wavPath, totalDur, minSilenceSec = 0.40) {
  const { stderr } = await execFileAsync('ffmpeg', [
    '-i', wavPath, '-af', `silencedetect=noise=-36dB:d=${minSilenceSec.toFixed(2)}`, '-f', 'null', '-',
  ])
  const starts = [...stderr.matchAll(/silence_start:\s*([0-9.]+)/g)].map((m) => Number(m[1]))
  const ends = [...stderr.matchAll(/silence_end:\s*([0-9.]+)/g)].map((m) => Number(m[1]))
  const out = []
  for (let i = 0; i < starts.length; i += 1) {
    const s = starts[i]
    const e = ends[i] ?? totalDur
    out.push({ start: s, end: e, dur: e - s })
  }
  return out
}

function spansFromSilences(silences, totalDur) {
  const sorted = [...silences].sort((a, b) => a.start - b.start)
  const spans = []
  let cur = 0
  for (const sl of sorted) {
    if (sl.start - cur > 0.14) spans.push({ start: cur, end: sl.start, dur: sl.start - cur })
    cur = Math.max(cur, sl.end)
  }
  if (totalDur - cur > 0.14) spans.push({ start: cur, end: totalDur, dur: totalDur - cur })
  return spans
}

function durationPlausible(text, dur) {
  const words = text.split(/\s+/).filter(Boolean).length
  const minDur = Math.max(0.25, words * 0.13, text.length / 28)
  const maxDur = Math.max(5.0, text.length / 5.5 + 3.5)
  return dur >= minDur && dur <= maxDur
}

async function synthSingle(job, attempt = 1) {
  const stylePrompt = SINGLE_STYLES[job.style] ?? SINGLE_STYLES.dialogue
  const wavBuf = await callGeminiTts(job.voice, job.text, stylePrompt)
  const tmpWav = path.join(os.tmpdir(), `ds-ex1-${process.pid}-${randomBytes(5).toString('hex')}.wav`)
  try {
    writeFileSync(tmpWav, wavBuf)
    const destMp3 = path.join(COURSE, job.asset)
    const dur = await encodeSlice(tmpWav, destMp3)
    const maxReasonableSec = Math.max(10, job.text.length * 0.28 + 8)
    if (dur > maxReasonableSec && attempt <= 2) {
      try { unlinkSync(destMp3) } catch {}
      return synthSingle(job, attempt + 1)
    }
    durations[job.asset] = dur
  } finally {
    try { unlinkSync(tmpWav) } catch {}
  }
}

function findProportionalSplit(batch, internal, leading, trailing, totalDur) {
  const needGaps = batch.length - 1
  if (needGaps <= 0) return null
  const cands = internal.filter((sl) => sl.dur >= 0.62).sort((a, b) => a.start - b.start)
  if (cands.length < needGaps || cands.length > 40) return null

  const speechStart = leading.length ? Math.max(...leading.map((sl) => sl.end)) : 0
  const speechEnd = trailing.length ? Math.min(...trailing.map((sl) => sl.start)) : totalDur
  const chars = batch.map((j) => Math.max(8, j.text.length))
  const totalChars = chars.reduce((a, b) => a + b, 0)

  // Recursively search N-1 boundary silences with tight proportional speaking-rate pruning
  let bestScore = -1
  let bestSpans = null
  const chosen = []

  // Estimate active speech duration (excluding candidate boundary gaps)
  const roughTotalSpan = Math.max(1, speechEnd - speechStart)

  function dfs(itemIdx, candIdx, prevEnd, gapSum) {
    if (itemIdx === needGaps) {
      const lastDur = speechEnd - prevEnd
      if (!durationPlausible(batch[itemIdx].text, lastDur)) return
      const segDurs = []
      let cur = speechStart
      for (const sl of chosen) {
        segDurs.push(sl.start - cur)
        cur = sl.end
      }
      segDurs.push(speechEnd - cur)

      const activeDur = segDurs.reduce((a, b) => a + b, 0)
      const avgCps = totalChars / Math.max(0.5, activeDur)
      let ratePenalty = 0
      for (let i = 0; i < batch.length; i += 1) {
        const cps = chars[i] / Math.max(0.2, segDurs[i])
        const ratio = cps / avgCps
        const tol = chars[i] < 45 ? 0.48 : 0.30
        if (Math.abs(ratio - 1) > tol) return
        ratePenalty += Math.abs(ratio - 1)
      }
      const score = gapSum - ratePenalty * 0.8
      if (score > bestScore) {
        bestScore = score
        bestSpans = []
        let c = speechStart
        for (const sl of chosen) {
          bestSpans.push({ start: c, end: sl.start, dur: sl.start - c })
          c = sl.end
        }
        bestSpans.push({ start: c, end: speechEnd, dur: speechEnd - c })
      }
      return
    }

    const remainGaps = needGaps - itemIdx
    const maxCand = cands.length - remainGaps
    const minItemDur = Math.max(0.25, batch[itemIdx].text.split(/\s+/).length * 0.13, chars[itemIdx] / 28)
    const maxItemDur = Math.max(5.0, chars[itemIdx] / 5.2 + 3.5)

    for (let i = candIdx; i <= maxCand; i += 1) {
      const sl = cands[i]
      const segDur = sl.start - prevEnd
      if (segDur < minItemDur) continue
      if (segDur > maxItemDur) break
      if (speechEnd - sl.end < remainGaps * 0.25) break
      if (segDur > roughTotalSpan * 0.92) break
      chosen.push(sl)
      dfs(itemIdx + 1, i + 1, sl.end, gapSum + sl.dur)
      chosen.pop()
    }
  }

  dfs(0, 0, speechStart, 0)
  return bestSpans
}

async function trySynthBatch(batch) {
  const { voice, style } = batch[0]
  const sep = ' <long pause> <long pause> <long pause> <long pause> '
  const transcript = batch.map((j) => j.text).join(sep)
  const wavBuf = await callGeminiTts(voice, transcript, BATCH_STYLES[style] ?? BATCH_STYLES.dialogue)
  const tmpWav = path.join(os.tmpdir(), `ds-exb-${process.pid}-${randomBytes(5).toString('hex')}.wav`)
  try {
    writeFileSync(tmpWav, wavBuf)
    const totalDur = await probeDuration(tmpWav)
    const allSilences = await detectAllSilences(tmpWav, totalDur, 0.38)
    const leading = allSilences.filter((sl) => sl.start < 0.15)
    const trailing = allSilences.filter((sl) => sl.end > totalDur - 0.15 && sl.start >= 0.15)
    const internal = allSilences.filter((sl) => sl.start >= 0.15 && sl.end <= totalDur - 0.15)

    let matched = null
    const needGaps = batch.length - 1

    // Strategy 1: fixed silence duration thresholds descending
    for (const d of [1.85, 1.55, 1.30, 1.10, 0.92, 0.78]) {
      const chosen = [...leading, ...internal.filter((sl) => sl.dur >= d), ...trailing]
      const spans = spansFromSilences(chosen, totalDur)
      if (spans.length === batch.length && spans.every((sp, i) => durationPlausible(batch[i].text, sp.dur))) {
        matched = spans
        break
      }
    }

    // Strategy 2: top-(N-1) longest internal silences when cleanly separated from internal pauses
    if (!matched && internal.length >= needGaps) {
      const byDur = [...internal].sort((a, b) => b.dur - a.dur)
      const top = byDur.slice(0, needGaps)
      const minBoundary = top[top.length - 1].dur
      const nextInternal = byDur[needGaps]?.dur ?? 0
      if (minBoundary >= 0.85 && (nextInternal === 0 || minBoundary >= nextInternal * 1.25)) {
        const spans = spansFromSilences([...leading, ...top, ...trailing], totalDur)
        if (spans.length === batch.length && spans.every((sp, i) => durationPlausible(batch[i].text, sp.dur))) {
          matched = spans
        }
      }
    }

    // Strategy 3: exact proportional speaking-rate DP matcher across all >=0.62s silences
    if (!matched && internal.length >= needGaps) {
      matched = findProportionalSplit(batch, internal, leading, trailing, totalDur)
    }

    if (!matched) return false

    for (let i = 0; i < batch.length; i += 1) {
      const sp = matched[i]
      const prevEnd = i > 0 ? matched[i - 1].end : 0
      const nextStart = i + 1 < matched.length ? matched[i + 1].start : totalDur
      const padPre = Math.min(0.05, (sp.start - prevEnd) * 0.4)
      const padPost = Math.min(0.08, (nextStart - sp.end) * 0.4)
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

// ---------- Build smart per-(level, voice, style) batches ----------
const MULTI_RX = /[.!?]\s+\S|—|–|\.\.\./
function buildBatches(items) {
  if (NO_BATCH) return items.map((j) => [j])
  const batchedTasks = []
  const singleTasks = []
  const groups = new Map()
  for (const j of items) {
    if (j.text.length > 560) {
      singleTasks.push([j])
      continue
    }
    const isMulti = MULTI_RX.test(j.text)
    const key = `${j.level}|${j.voice}|${j.style}|${isMulti ? 'multi' : 'single'}`
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key).push(j)
  }
  for (const [key, list] of groups.entries()) {
    const kind = key.split('|')[3]
    const maxItems = kind === 'multi' ? 6 : 10
    const maxChars = kind === 'multi' ? 1650 : 1400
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

function logProgress() {
  const elapsedSec = Math.max(1, (Date.now() - startedAt) / 1000)
  const rate = clipsDone / elapsedSec
  const remaining = Math.max(0, totalClipsTarget - clipsDone - clipsFailed)
  const etaMin = rate > 0 ? (remaining / rate / 60).toFixed(1) : '?'
  const estUsd = ((totalInputTokens * 0.5 + totalAudioTokens * 9.0) / 1_000_000).toFixed(2)
  console.log(
    `[${clipsDone}/${totalClipsTarget}] failed=${clipsFailed} calls=${apiCalls} 429s=${rateLimits429} batches=${batchHits} splits=${batchSplits} · ${rate.toFixed(1)} clips/s · ETA ${etaMin}m · ~$${estUsd}`,
  )
}

process.on('SIGINT', () => {
  console.log('\nInterrupted — saving manifest checkpoint...')
  mergeAndWriteManifest()
  process.exit(130)
})

async function worker() {
  while (workQueue.length) {
    const batch = workQueue.shift()
    if (!batch || !batch.length) continue
    const pending = batch.filter((j) => FORCE || !existsSync(path.join(COURSE, j.asset)))
    if (!pending.length) continue

    if (pending.length === 1) {
      const job = pending[0]
      try {
        await synthSingle(job)
        clipsDone += 1
      } catch (e) {
        clipsFailed += 1
        failedList.push({ level: job.level, voice: job.voice, text: job.text, error: e.message })
        console.error(`\n✗ [${job.level}/${job.voice}] "${job.text.slice(0, 60)}": ${e.message}`)
        if (/HTTP 403/.test(e.message)) {
          workQueue.length = 0
        }
      }
    } else {
      try {
        const ok = await trySynthBatch(pending)
        if (ok) {
          batchHits += 1
          clipsDone += pending.length
        } else {
          batchSplits += 1
          if (pending.length <= 3) {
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
        batchSplits += 1
        for (const j of pending) workQueue.push([j])
      }
    }

    if (Date.now() - lastCheckpointAt > 20_000 || clipsDone === totalClipsTarget) {
      mergeAndWriteManifest()
      lastCheckpointAt = Date.now()
      logProgress()
    }
  }
}

await Promise.all(Array.from({ length: Math.min(CONCURRENCY, Math.max(1, workQueue.length)) }, worker))
const { totalKeys } = mergeAndWriteManifest()
const estUsd = ((totalInputTokens * 0.5 + totalAudioTokens * 9.0) / 1_000_000).toFixed(2)
console.log(
  `\nFinished: ${clipsDone} new clip(s), ${clipsFailed} failed, ${apiCalls} API call(s) (batches=${batchHits}, splits=${batchSplits}). Total manifest keys: ${totalKeys}. Tokens: in=${totalInputTokens.toLocaleString()}, audio=${totalAudioTokens.toLocaleString()} (~$${estUsd}).`,
)
if (failedList.length) {
  mkdirSync(path.join(ROOT, '.cache'), { recursive: true })
  writeFileSync(path.join(ROOT, '.cache/exam_audio_failed.json'), JSON.stringify(failedList, null, 2))
  process.exit(1)
}
