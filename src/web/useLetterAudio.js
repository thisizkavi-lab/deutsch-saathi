// saathi: German letter names, spoken through the shared German speech engine
// (Google recordings when generated, otherwise the browser's German voice).
import { useCallback, useEffect, useState } from 'react'
import { speak, stopSpeech } from './social-fluency/lib/speech'
import { germanLetterName } from './germanAlphabet'

export function useLetterAudio() {
  const [playing, setPlaying] = useState(null)
  const [error] = useState(false)

  const stop = useCallback(() => {
    stopSpeech()
    setPlaying(null)
  }, [])

  const play = useCallback((letter) => {
    const key = letter === 'ß' ? 'ẞ' : letter.toUpperCase()
    setPlaying(key)
    speak(germanLetterName(key), {
      onEnd: () => setPlaying((current) => (current === key ? null : current)),
      onError: () => setPlaying(null),
      onCancel: () => setPlaying((current) => (current === key ? null : current)),
    })
  }, [])

  const prepare = useCallback(() => {}, [])

  useEffect(() => {
    const pause = () => { if (document.hidden) stop() }
    document.addEventListener('visibilitychange', pause)
    return () => {
      document.removeEventListener('visibilitychange', pause)
      stopSpeech()
    }
  }, [stop])

  return { play, playing, error, stop, prepare }
}
