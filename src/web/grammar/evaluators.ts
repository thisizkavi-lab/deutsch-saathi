// Shared worksheet evaluators for German Essential Grammar.
// Pure, zero-dependency, data-driven checks for inline transforms and Your Turn drafts.

import type { GrammarLang, YourTurnCheckRule } from './types'

function normalizeAnswer(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[\u2018\u2019`]/g, "'")
    .replace(/[.!?,;:]+$/g, '')
    .replace(/\s+/g, ' ')
}

export function isTransformCorrect(input: string, accepted: string[]): boolean {
  const clean = normalizeAnswer(input)
  if (!clean) return false
  return accepted.some((ans) => normalizeAnswer(ans) === clean)
}

export interface YourTurnFeedback {
  tone: 'empty' | 'nudge' | 'good'
  message: string
}

export interface YourTurnLocaleMessages {
  lang: GrammarLang
  minWordsMessage?: string
  defaultSuccess?: string
}

export function evaluateYourTurn(
  rule: YourTurnCheckRule,
  raw: string,
  localeMessages: YourTurnLocaleMessages,
): YourTurnFeedback {
  const lang = localeMessages.lang
  const text = raw.trim().replace(/[\u2018\u2019`]/g, "'")
  if (!text) return { tone: 'empty', message: '' }

  const minWords = rule.minWords ?? 4
  const words = text.split(/\s+/).filter(Boolean)
  if (words.length < minWords) {
    return {
      tone: 'nudge',
      message:
        localeMessages.minWordsMessage ??
        'Write a full short German sentence so you can feel how the pattern works.',
    }
  }

  for (const group of rule.groups) {
    const matched = group.some((pattern) => {
      try {
        return new RegExp(pattern, 'i').test(text)
      } catch {
        return false
      }
    })
    if (!matched) {
      return { tone: 'nudge', message: rule.hint[lang] || rule.hint.en }
    }
  }

  return {
    tone: 'good',
    message:
      rule.success?.[lang] ||
      rule.success?.en ||
      localeMessages.defaultSuccess ||
      'Nice! Say it aloud once so the rhythm sticks.',
  }
}
