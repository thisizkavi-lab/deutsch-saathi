import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Glyph from '../Glyph'
import { speak, speakSequence, stopSpeech } from '../social-fluency/lib/speech'
import { assignExamVoices } from './examVoices'

/** Subtle authentic Goethe-Institut two-tone chime (E5 -> C5) before listening clips. */
function playGoetheChime() {
  if (typeof window === 'undefined') return Promise.resolve()
  const Ctx = window.AudioContext || window.webkitAudioContext
  if (!Ctx) return Promise.resolve()
  try {
    const ctx = new Ctx()
    const now = ctx.currentTime
    const notes = [
      { freq: 659.25, start: 0, dur: 0.24 }, // E5
      { freq: 523.25, start: 0.18, dur: 0.34 }, // C5
    ]
    for (const n of notes) {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(n.freq, now + n.start)
      gain.gain.setValueAtTime(0.0001, now + n.start)
      gain.gain.exponentialRampToValueAtTime(0.09, now + n.start + 0.015)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + n.start + n.dur)
      osc.connect(gain)
      gain.connect(ctx.destination)
      osc.start(now + n.start)
      osc.stop(now + n.start + n.dur + 0.02)
    }
    return new Promise((resolve) => {
      setTimeout(() => {
        ctx.close().catch(() => {})
        resolve()
      }, 420)
    })
  } catch {
    return Promise.resolve()
  }
}

/**
 * Goethe Listening Audio Console.
 * Enforces authentic 1× / 2× play rules in exam/attempt mode, plays the authentic
 * Goethe two-tone chime before clips, uses distinct per-speaker Gemini 3.8 TTS voices
 * (with 20yo female Leda as primary female), and unlocks individual line replay after decode.
 */
export default function GoetheAudioConsole({
  turns = [],
  plays = 2,
  preReadSec = 15,
  strictLimit = false,
  revealed = false,
  activeTurnIdx = -1,
  onActiveTurnChange,
  ne = false,
}) {
  const [status, setStatus] = useState('idle') // 'idle' | 'preread' | 'playing'
  const [playsUsed, setPlaysUsed] = useState(0)
  const [preLeft, setPreLeft] = useState(preReadSec)
  const [rate, setRate] = useState(1)
  const cancelRef = useRef(null)
  const timerRef = useRef(null)
  const playTokenRef = useRef(0)

  const voicedTurns = useMemo(() => assignExamVoices(turns), [turns])

  const stopAll = useCallback(() => {
    playTokenRef.current += 1
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
    if (cancelRef.current) {
      cancelRef.current()
      cancelRef.current = null
    }
    stopSpeech()
    setStatus('idle')
    onActiveTurnChange?.(-1)
  }, [onActiveTurnChange])

  useEffect(() => {
    stopAll()
    setPlaysUsed(0)
    setPreLeft(preReadSec)
    return () => stopAll()
  }, [turns, preReadSec, stopAll])

  const startPlayback = useCallback(() => {
    if (!voicedTurns.length) return
    if (strictLimit && !revealed && playsUsed >= plays) return
    stopAll()
    const myToken = playTokenRef.current
    setStatus('playing')
    setPlaysUsed((n) => n + 1)

    const steps = voicedTurns.map((t) => ({
      text: t.de,
      voiceGender: t.voiceGender,
      voiceName: t.voiceName,
      rate,
      pauseAfterMs: 420,
    }))

    playGoetheChime().then(() => {
      if (playTokenRef.current !== myToken) return
      cancelRef.current = speakSequence(steps, {
        rate,
        gapMs: 420,
        onStep: (idx) => onActiveTurnChange?.(idx),
        onEnd: () => {
          setStatus('idle')
          onActiveTurnChange?.(-1)
        },
      })
    })
  }, [voicedTurns, strictLimit, revealed, playsUsed, plays, rate, stopAll, onActiveTurnChange])

  const startPreRead = useCallback(() => {
    stopAll()
    const sec = Math.max(5, Number(preReadSec) || 15)
    setPreLeft(sec)
    setStatus('preread')
    let remain = sec
    timerRef.current = setInterval(() => {
      remain -= 1
      setPreLeft(remain)
      if (remain <= 0) {
        clearInterval(timerRef.current)
        timerRef.current = null
        startPlayback()
      }
    }, 1000)
  }, [preReadSec, stopAll, startPlayback])

  const lockedOut = strictLimit && !revealed && playsUsed >= plays

  return (
    <div className="gp-audio-bar">
      <div className="gp-audio-left">
        {status === 'playing' || status === 'preread' ? (
          <button type="button" className="gp-audio-play is-active" onClick={stopAll}>
            <Glyph name="pause" size={16} />
            <span>{status === 'preread' ? `${preLeft}s` : (ne ? 'रोक्नुहोस्' : 'Stop')}</span>
          </button>
        ) : (
          <button
            type="button"
            className="gp-audio-play"
            disabled={lockedOut}
            onClick={startPlayback}
          >
            <Glyph name="speaker" size={16} />
            <span>
              {lockedOut
                ? (ne ? 'पूरा सुनियो' : 'Plays used')
                : playsUsed === 0
                  ? (ne ? 'अडियो सुन्नुहोस्' : 'Play audio')
                  : (ne ? `फेरि सुन्नुहोस् (${playsUsed}/${plays})` : `Replay (${playsUsed}/${plays})`)}
            </span>
          </button>
        )}

        {status === 'idle' && !lockedOut && preReadSec > 0 && (
          <button type="button" className="gp-audio-sub" onClick={startPreRead}>
            {ne ? `${preReadSec} से. पहिला पढ्ने + प्ले` : `${preReadSec}s pre-read → play`}
          </button>
        )}
      </div>

      <div className="gp-audio-right">
        <span className={`gp-play-pill${plays === 1 ? ' is-once' : ''}`}>
          {plays === 1
            ? (ne ? '१× एक पटक मात्र' : '1× once only')
            : (ne ? '२× दुई पटक' : '2× twice')}
        </span>

        {revealed && (
          <button
            type="button"
            className={`gp-audio-rate${rate < 1 ? ' is-on' : ''}`}
            onClick={() => setRate((r) => (r < 1 ? 1 : 0.86))}
            title={ne ? 'बिस्तारै सुन्ने' : 'Slow playback'}
          >
            {rate < 1 ? '0.85×' : '1.0×'}
          </button>
        )}
      </div>
    </div>
  )
}

export function playSingleGermanLine(turn, onStart, onEnd) {
  stopSpeech()
  onStart?.()
  speak(turn.de, {
    voiceGender: turn.voiceGender || (turn.gender === 'male' ? 'male' : 'female'),
    voiceName: turn.voiceName,
    onEnd: () => onEnd?.(),
    onError: () => onEnd?.(),
    onCancel: () => onEnd?.(),
  })
}
