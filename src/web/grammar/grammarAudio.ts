// German audio hook for Essential Grammar (female German voice with 1x / 0.8x slow toggle).
// Every cue uses a deterministic recordingId (`gm-ch{id}-{cueId}`) ready for Gemini TTS clips,
// falling back smoothly to the shared German speech synthesizer today.

import { useCallback, useEffect, useRef, useState } from 'react'
import { speak, speakSequence, stopSpeech } from '../social-fluency/lib/speech'

const SLOW_STORAGE_KEY = 'german.grammar.slow.v1'
const SLOW_RATE = 0.78

function readSlowPref(): boolean {
  if (typeof window === 'undefined') return false
  try {
    return window.sessionStorage.getItem(SLOW_STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

function writeSlowPref(slow: boolean): void {
  if (typeof window === 'undefined') return
  try {
    if (slow) window.sessionStorage.setItem(SLOW_STORAGE_KEY, '1')
    else window.sessionStorage.removeItem(SLOW_STORAGE_KEY)
  } catch {
    // ignore storage failures
  }
}

function normalizeGermanSpeech(text: string): string {
  return text
    .replace(/\s*(?:->|→|↔|<->)\s*/g, '. ')
    .replace(/\s*\/\s*/g, ', ')
    .replace(/\s+/g, ' ')
    .trim()
}

export interface UseGrammarAudioResult {
  ready: boolean
  activeCueId: string | null
  activeDialogueGroup: string | null
  loadingCueId: string | null
  slow: boolean
  toggleSlow: () => void
  playText: (cueId: string, text: string) => void
  playDialogue: (pointNumber: number, turns: { cueId: string; text: string }[]) => void
  stop: () => void
}

export function useGrammarAudio(chapterId: string | undefined): UseGrammarAudioResult {
  const [activeCueId, setActiveCueId] = useState<string | null>(null)
  const [activeDialogueGroup, setActiveDialogueGroup] = useState<string | null>(null)
  const [slow, setSlow] = useState<boolean>(readSlowPref)
  const cancelRef = useRef<(() => void) | null>(null)
  const activeCueRef = useRef<string | null>(null)
  const activeGroupRef = useRef<string | null>(null)

  const clearState = useCallback(() => {
    activeCueRef.current = null
    activeGroupRef.current = null
    setActiveCueId(null)
    setActiveDialogueGroup(null)
  }, [])

  const stop = useCallback(() => {
    if (cancelRef.current) {
      cancelRef.current()
      cancelRef.current = null
    } else {
      stopSpeech()
    }
    clearState()
  }, [clearState])

  useEffect(() => {
    return () => {
      if (cancelRef.current) {
        cancelRef.current()
        cancelRef.current = null
      }
      stopSpeech()
    }
  }, [chapterId])

  const toggleSlow = useCallback(() => {
    setSlow((prev) => {
      const next = !prev
      writeSlowPref(next)
      return next
    })
  }, [])

  const playText = useCallback(
    (cueId: string, text: string) => {
      if (!chapterId || !text.trim()) return
      if (activeCueRef.current === cueId && activeGroupRef.current === null) {
        stop()
        return
      }
      stop()
      activeCueRef.current = cueId
      activeGroupRef.current = null
      setActiveCueId(cueId)
      setActiveDialogueGroup(null)
      const recordingId = `gm-ch${chapterId}-${cueId}`
      cancelRef.current = speak(normalizeGermanSpeech(text), {
        recordingId,
        voiceGender: 'female',
        rate: slow ? SLOW_RATE : 1.0,
        slow,
        onEnd: () => {
          if (activeCueRef.current === cueId && activeGroupRef.current === null) {
            cancelRef.current = null
            clearState()
          }
        },
        onCancel: () => {
          if (activeCueRef.current === cueId && activeGroupRef.current === null) {
            cancelRef.current = null
            clearState()
          }
        },
      })
    },
    [chapterId, slow, stop, clearState],
  )

  const playDialogue = useCallback(
    (pointNumber: number, turns: { cueId: string; text: string }[]) => {
      if (!chapterId || turns.length === 0) return
      const groupId = `p${pointNumber}-d`
      if (activeGroupRef.current === groupId) {
        stop()
        return
      }
      stop()
      activeGroupRef.current = groupId
      activeCueRef.current = turns[0]?.cueId ?? null
      setActiveDialogueGroup(groupId)
      setActiveCueId(turns[0]?.cueId ?? null)

      cancelRef.current = speakSequence(
        turns.map((turn) => ({
          text: normalizeGermanSpeech(turn.text),
          recordingId: `gm-ch${chapterId}-${turn.cueId}`,
          voiceGender: 'female' as const,
          rate: slow ? SLOW_RATE : 1.0,
          slow,
        })),
        {
          rate: slow ? SLOW_RATE : 1.0,
          slow,
          gapMs: 260,
          onStep: (idx) => {
            if (activeGroupRef.current !== groupId) return
            const cue = turns[idx]?.cueId ?? null
            activeCueRef.current = cue
            setActiveCueId(cue)
          },
          onEnd: () => {
            if (activeGroupRef.current === groupId) {
              cancelRef.current = null
              clearState()
            }
          },
        },
      )
    },
    [chapterId, slow, stop, clearState],
  )

  return {
    ready: Boolean(chapterId),
    activeCueId,
    activeDialogueGroup,
    loadingCueId: null,
    slow,
    toggleSlow,
    playText,
    playDialogue,
    stop,
  }
}
