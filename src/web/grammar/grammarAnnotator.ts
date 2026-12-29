// Chapter-aware editorial annotator for German Essential Grammar Notes and Review Note cards.
// Pure TypeScript (zero JSX) so Node validators can test annotation quality across all 100 chapters.
// Extracts Tone A (Plum) and Tone B (Teal) German tokens from heroes, build tables, examples, and color keys,
// plus detects wrong-form trap spans (in EN & Nepali) and key rule emphasis phrases.

import type { GrammarChapter, SemanticTone } from './types'

export type AnnotationKind = 'a' | 'b' | 'key' | 'avoid'

export interface AnnotationSegment {
  text: string
  kind?: AnnotationKind
}

export interface ToneToken {
  phrase: string
  tone: SemanticTone
}

const PROSE_STOP_WORDS = new Set([
  'a', 'an', 'the', 'to', 'in', 'on', 'at', 'of', 'for', 'with', 'by', 'or', 'and', 'so', 'as', 'if',
  'be', 'no', 'not', 'up', 'out', 'off', 'it', 'he', 'she', 'we', 'you', 'they', 'i', 'do', 'one',
  'all', 'two', 'get', 'got', 'use', 'say', 'put', 'see', 'go', 'now', 'new', 'big', 'old', 'too',
  'own', 'word', 'words', 'time', 'form', 'forms', 'short', 'full', 'real', 'past', 'plain', 'thing',
  'things', 'place', 'person', 'people', 'name', 'names', 'rule', 'rules', 'action', 'actions',
  'german', 'english', 'nepali', 'speech', 'everyday', 'first', 'last', 'main', 'same', 'long',
  'work', 'works', 'verb', 'verbs', 'noun', 'nouns', 'open', 'talk', 'chat', 'only', 'also', 'very',
  'more', 'most', 'less', 'least', 'good', 'well', 'best', 'next', 'back', 'here', 'then', 'than',
  'make', 'take', 'give', 'come', 'feel', 'look', 'need', 'want', 'know', 'like', 'sound', 'sounds',
  'means', 'never', 'always', 'end', 'slot', 'case', 'part',
])

const SAFE_SHORT_GERMAN_TOKENS = new Set([
  'der', 'die', 'das', 'den', 'dem', 'des', 'ein', 'eine', 'einen', 'einem', 'einer', 'eines',
  'kein', 'keine', 'keinen', 'keinem', 'keiner', 'nicht',
  'ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr', 'mich', 'dich', 'mir', 'dir', 'ihm', 'uns', 'euch', 'sich', 'man',
  'bin', 'bist', 'ist', 'sind', 'seid', 'war', 'warst', 'waren', 'wart', 'sei',
  'habe', 'hast', 'hat', 'haben', 'habt', 'hatte', 'hätte', 'wäre', 'würde',
  'kann', 'muss', 'darf', 'soll', 'will', 'mag', 'wird', 'werde', 'wirst', 'wurde',
  'am', 'im', 'ins', 'ans', 'zum', 'zur', 'vom', 'beim', 'ums',
  'zu', 'um', 'als', 'wie', 'ob', 'wo', 'wer', 'was', 'wen', 'wem', 'wessen',
  'an', 'auf', 'aus', 'bei', 'für', 'mit', 'nach', 'seit', 'von', 'vor', 'über', 'unter', 'neben',
  'ja', 'mal', 'doch', 'halt', 'eben', 'denn', 'wohl', 'schon', 'noch', 'gern', 'gar', 'hin', 'her',
  'als', 'wenn', 'weil', 'dass', 'obwohl', 'damit', 'bevor', 'nachdem', 'seitdem', 'während',
  'und', 'aber', 'oder', 'denn', 'sondern', 'dann', 'deshalb', 'trotzdem', 'sonst',
])

const NOTE_EMPHASIS_PATTERNS: readonly RegExp[] = [
  /\b(?:Position 2|slot 2|second spot|verb-second|verb at the end|capital letter|always capitalized|formal Sie|casual du|everyday speech|everyday German|spoken German|formal writing|no comma|mandatory comma|always Dativ|always Akkusativ|always Genitiv|takes sein|takes haben|two-way preposition|separable prefix|inseparable prefix|double infinitive)\b/gi,
  /(?:^|[\s(])(?:-[a-zäöüß]{1,5}|ge-[a-zäöüß]*-[a-zäöüß]+)(?=[\s.,;:!?)]|$)/gi,
]

// Matches genuine wrong/avoid grammar examples in EN and Nepali
const AVOID_PATTERNS: readonly RegExp[] = [
  /\b(?:never say|never write|never use|not say|not write|don't say|don't write)\s+"[^"]{2,64}"/gi,
  /(?:,|,\s*"|\")\s*(?:never|not)\s+"[^"]{2,64}"/gi,
  /\(\s*(?:never|not)\s+[A-Za-zÄÖÜäöüß'][A-Za-zÄÖÜäöüß0-9'\-]*\s+[A-Za-zÄÖÜäöüß0-9'\-\s]{1,42}\)/gi,
  /,\s*(?:never|not)\s+[A-Za-zÄÖÜäöüß'][A-Za-zÄÖÜäöüß0-9'\-]*\s+[A-Za-zÄÖÜäöüß0-9'\-\s]{1,38}(?=[.)]|$)/gi,
  /[「"„]([^「」"“”]{2,64})[」"“”]\s*(?:नभन्नुहोस्|नलेख्नुहोस्|भन्नु हुँदैन|लेख्नु हुँदैन|प्रयोग नगर्नुहोस्|मिल्दैन|गलत हो|होइन)/gi,
]

function normalizeToken(raw: string): string {
  return raw
    .replace(/^[\s.,;:!?()"„“”]+/, '')
    .replace(/[\s.,;:!?()"„“”]+$/, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function isUsefulToken(phrase: string): boolean {
  if (!phrase || phrase.length < 2) return false
  const lower = phrase.toLowerCase()
  if (/^\d+$/.test(lower)) return false
  if (/^-[a-zäöüß]{1,5}$/i.test(lower)) return true
  if (phrase.includes(' ')) {
    const wc = phrase.split(' ').length
    return wc <= 4
  }
  if (PROSE_STOP_WORDS.has(lower)) return false
  return SAFE_SHORT_GERMAN_TOKENS.has(lower) || lower.length >= 4
}

export function buildChapterToneLexicon(chapter: GrammarChapter): ToneToken[] {
  const seen = new Map<string, SemanticTone>()
  const add = (raw: string, tone: SemanticTone, priority = false) => {
    const clean = normalizeToken(raw)
    if (!isUsefulToken(clean)) return
    const key = clean.toLowerCase()
    if (priority || !seen.has(key)) {
      seen.set(key, tone)
    }
  }

  for (const pt of chapter.points) {
    for (const hero of pt.heroes) {
      for (const part of hero.parts) {
        if (part.tone) add(part.text, part.tone, true)
      }
    }
  }

  for (const pt of chapter.points) {
    if (!pt.build) continue
    for (const row of pt.build.rows) {
      for (const cell of row) {
        if (!cell.tone) continue
        for (const piece of cell.text.split(/\s*\/\s*/)) {
          add(piece, cell.tone)
        }
      }
    }
  }

  for (const pt of chapter.points) {
    for (const ex of pt.moreExamples ?? []) {
      for (const part of ex.parts) {
        if (part.tone) add(part.text, part.tone)
      }
    }
  }

  const parseKeyLabel = (label: string, tone: SemanticTone) => {
    const parens = label.match(/\(([^)]+)\)/g) ?? []
    for (const p of parens) {
      for (const piece of p.slice(1, -1).split(/\s*(?:\/|,|\+|&|\bvs\.?\b)\s*/i)) {
        add(piece, tone)
      }
    }
    for (const piece of label.replace(/\([^)]*\)/g, ' ').split(/\s*(?:\/|,|\+|&|\bvs\.?\b)\s*/i)) {
      add(piece, tone)
    }
  }
  parseKeyLabel(chapter.colorKey.aLabel.en, 'a')
  parseKeyLabel(chapter.colorKey.bLabel.en, 'b')

  return Array.from(seen.entries())
    .map(([phrase, tone]) => ({ phrase, tone }))
    .sort((a, b) => b.phrase.length - a.phrase.length)
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

const WORD_CHAR = '[A-Za-zÄÖÜäöüß0-9]'
const WORD_CHAR_HYPHEN = "[A-Za-zÄÖÜäöüß0-9'-]"

function buildTokenRegex(phrase: string): RegExp {
  const esc = escapeRegExp(phrase)
  const startsWord = /^[A-Za-zÄÖÜäöüß0-9]/.test(phrase)
  const endsWord = /[A-Za-zÄÖÜäöüß0-9]$/.test(phrase)
  const left = startsWord ? `(?<!${WORD_CHAR_HYPHEN})` : `(?<!${WORD_CHAR})`
  const right = endsWord ? `(?!${WORD_CHAR_HYPHEN})` : `(?!${WORD_CHAR})`
  return new RegExp(`${left}${esc}${right}`, 'gi')
}

interface RawSpan {
  start: number
  end: number
  kind: AnnotationKind
  priority: number
}

function resolveSpans(text: string, spans: RawSpan[]): AnnotationSegment[] {
  if (!text) return []
  if (spans.length === 0) return [{ text }]

  const sorted = [...spans].sort(
    (a, b) => b.priority - a.priority || (b.end - b.start) - (a.end - a.start) || a.start - b.start,
  )

  const chosen: RawSpan[] = []
  for (const s of sorted) {
    if (s.start < 0 || s.end <= s.start || s.end > text.length) continue
    const overlaps = chosen.some((c) => s.start < c.end && s.end > c.start)
    if (!overlaps) chosen.push(s)
  }

  chosen.sort((a, b) => a.start - b.start)

  const out: AnnotationSegment[] = []
  let cursor = 0
  for (const s of chosen) {
    if (s.start > cursor) {
      out.push({ text: text.slice(cursor, s.start) })
    }
    out.push({ text: text.slice(s.start, s.end), kind: s.kind })
    cursor = s.end
  }
  if (cursor < text.length) {
    out.push({ text: text.slice(cursor) })
  }
  return out
}

export function annotateGrammarText(
  text: string,
  lexicon: readonly ToneToken[],
  mode: 'note' | 'recap',
): AnnotationSegment[] {
  if (!text) return []
  const spans: RawSpan[] = []

  for (const re of AVOID_PATTERNS) {
    re.lastIndex = 0
    let m: RegExpExecArray | null
    while ((m = re.exec(text)) !== null) {
      const full = m[0]
      if (m[1]) {
        const qStart = m.index + full.indexOf(m[1])
        if (m[1].length >= 2) {
          spans.push({ start: qStart, end: qStart + m[1].length, kind: 'avoid', priority: 42 })
        }
        continue
      }
      const innerMatch = full.match(/(?:never say|never write|never use|not say|not write|don't say|don't write|never|not)\s+(.+)$/i)
      if (innerMatch && innerMatch.index !== undefined) {
        const sub = innerMatch[0]
        const start = m.index + full.indexOf(sub)
        const trimmed = sub.replace(/[)\s]+$/, '')
        if (trimmed.length >= 4) {
          spans.push({ start, end: start + trimmed.length, kind: 'avoid', priority: 42 })
        }
      }
    }
  }

  const quoteRe = /"([^"]{2,54})"/g
  let qm: RegExpExecArray | null
  while ((qm = quoteRe.exec(text)) !== null) {
    const rawInner = qm[1]
    const cleanInner = rawInner.replace(/[.,;!?]+$/, '')
    if (cleanInner.length < 2) continue
    const innerStart = qm.index + 1

    let matchedTone: SemanticTone | null = null
    for (const tok of lexicon) {
      if (cleanInner.toLowerCase() === tok.phrase.toLowerCase()) {
        matchedTone = tok.tone
        break
      }
    }
    if (matchedTone) {
      spans.push({ start: innerStart, end: innerStart + cleanInner.length, kind: matchedTone, priority: 35 })
    } else if (mode === 'note') {
      let foundInside = false
      for (const tok of lexicon) {
        const tre = buildTokenRegex(tok.phrase)
        let tm: RegExpExecArray | null
        while ((tm = tre.exec(cleanInner)) !== null) {
          foundInside = true
          spans.push({
            start: innerStart + tm.index,
            end: innerStart + tm.index + tm[0].length,
            kind: tok.tone,
            priority: 32,
          })
        }
      }
      if (!foundInside) {
        spans.push({ start: innerStart, end: innerStart + cleanInner.length, kind: 'key', priority: 20 })
      }
    }
  }

  for (const tok of lexicon) {
    const re = buildTokenRegex(tok.phrase)
    let m: RegExpExecArray | null
    while ((m = re.exec(text)) !== null) {
      spans.push({
        start: m.index,
        end: m.index + m[0].length,
        kind: tok.tone,
        priority: 30 + Math.min(8, tok.phrase.length / 4),
      })
    }
  }

  if (mode === 'note') {
    for (const re of NOTE_EMPHASIS_PATTERNS) {
      re.lastIndex = 0
      let m: RegExpExecArray | null
      while ((m = re.exec(text)) !== null) {
        const raw = m[0]
        const leadSpaces = raw.length - raw.replace(/^[\s(]+/, '').length
        const start = m.index + leadSpaces
        const clean = raw.slice(leadSpaces)
        if (clean.length >= 2) {
          spans.push({ start, end: start + clean.length, kind: 'key', priority: 18 })
        }
      }
    }
  }

  return resolveSpans(text, spans)
}

export function splitRecapExample(line: string): { rule: string; example?: string } {
  const trimmed = line.trim()
  const match = trimmed.match(/^(.*?)\s*[(\uFF08]([^()\uFF08\uFF09]{3,110})[)\uFF09]([\.\?!\u0964]?)$/)
  if (!match) return { rule: trimmed }
  const before = match[1].trim()
  let inside = match[2].trim()
  const punct = match[3] || ''
  if (before.length < 10 || before.includes('(') || before.includes('\uFF08') || !/[A-Za-zÄÖÜäöüß]{2,}/.test(inside)) {
    return { rule: trimmed }
  }
  inside = inside.replace(/^(?:e\.g\.|z\.B\.|जस्तै)\s*[:：\s]+/i, '').trim()
  const hasEndPunct = /[.?!\u0964]$/.test(before)
  const cleanBefore = hasEndPunct ? before : `${before}${punct || (/[A-Za-zÄÖÜäöüß]$/.test(before) ? '.' : '')}`
  return { rule: cleanBefore, example: inside }
}

export function inferRecapTone(
  chapter: GrammarChapter,
  index: number,
  segments: readonly AnnotationSegment[],
): SemanticTone {
  const pt = chapter.points[index]
  if (pt?.sceneTone) return pt.sceneTone
  let aCount = 0
  let bCount = 0
  for (const s of segments) {
    if (s.kind === 'a') aCount += 1
    if (s.kind === 'b') bCount += 1
  }
  if (bCount > aCount) return 'b'
  if (aCount > 0) return 'a'
  return index % 2 === 1 ? 'b' : 'a'
}
