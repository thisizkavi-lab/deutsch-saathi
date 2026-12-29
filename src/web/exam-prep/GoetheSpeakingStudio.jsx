import React, { useEffect, useMemo, useRef, useState } from 'react'
import Glyph from '../Glyph'
import { GoetheAnnotatedText, GoetheAnnotationsBar } from './GoetheAnnotatedText'
import { GoethePaperHeader, GoetheProtocolStrip } from './GoethePaperBooklet'
import { playSingleGermanLine } from './GoetheAudioConsole'
import { assignExamVoices } from './examVoices'
import { stopSpeech } from '../social-fluency/lib/speech'

export default function GoetheSpeakingStudio({ item, examCode, ne }) {
  const [prepRunning, setPrepRunning] = useState(false)
  const [prepLeft, setPrepLeft] = useState((item.prepMin || 0) * 60)
  const [notes, setNotes] = useState({})
  const [revealed, setRevealed] = useState(false)
  const [showMarks, setShowMarks] = useState(true)
  const [playingKey, setPlayingKey] = useState(null)
  const [recording, setRecording] = useState(false)
  const [recUrl, setRecUrl] = useState(null)
  const mediaRef = useRef(null)
  const chunksRef = useRef([])

  // Assign consistent voices across partner cues and model turns (Lakshmi always gets 20yo female 'Leda')
  const { voicedCues, voicedModelTurns } = useMemo(() => {
    const cues = item.partnerCues || []
    const models = item.modelTurns || []
    const combined = assignExamVoices([...cues, ...models])
    return {
      voicedCues: combined.slice(0, cues.length),
      voicedModelTurns: combined.slice(cues.length),
    }
  }, [item])

  useEffect(() => {
    stopSpeech()
    setPrepRunning(false)
    setPrepLeft((item.prepMin || 0) * 60)
    setNotes({})
    setRevealed(false)
    setPlayingKey(null)
    if (recUrl) {
      URL.revokeObjectURL(recUrl)
      setRecUrl(null)
    }
    return () => stopSpeech()
  }, [item])

  useEffect(() => {
    if (!prepRunning) return undefined
    const id = setInterval(() => {
      setPrepLeft((s) => (s > 0 ? s - 1 : 0))
    }, 1000)
    return () => clearInterval(id)
  }, [prepRunning])

  const toggleRecord = async () => {
    if (recording && mediaRef.current) {
      mediaRef.current.stop()
      setRecording(false)
      return
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const rec = new MediaRecorder(stream)
      chunksRef.current = []
      rec.ondataavailable = (e) => { if (e.data.size) chunksRef.current.push(e.data) }
      rec.onstop = () => {
        stream.getTracks().forEach((t) => t.stop())
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' })
        if (recUrl) URL.revokeObjectURL(recUrl)
        setRecUrl(URL.createObjectURL(blob))
      }
      mediaRef.current = rec
      rec.start()
      setRecording(true)
    } catch {
      setRecording(false)
    }
  }

  const mm = String(Math.floor(prepLeft / 60)).padStart(2, '0')
  const ss = String(prepLeft % 60).padStart(2, '0')

  return (
    <div className="gp-writing-wrap">
      <article className="gp-paper">
        <GoethePaperHeader examCode={examCode} skillLabel="Sprechen" />
        <div className="gp-paper-title-row">
          <strong lang="de">Teil {item.teil} · {item.title}</strong>
          <span>
            {item.prepMin > 0 ? `${item.prepMin}m prep + ` : ''}~{item.speakMin} min · {ne ? item.modeLabel.ne : item.modeLabel.en}
          </span>
        </div>
        <p className="gp-directions" lang="de">{item.directionsDe}</p>

        {/* Official Prep-Room Timer Bar (B1–C2) */}
        {item.prepMin > 0 && (
          <div className="gp-prep-bar">
            <span>{ne ? 'तयारी कोठा समय (नोट मात्र लेख्नुहोस्, पूरै वाक्य होइन)' : 'Prep room clock (keywords only — never full sentences)'}</span>
            <button type="button" className="gp-timer-btn" onClick={() => setPrepRunning((v) => !v)}>
              {prepRunning ? `⏸ ${mm}:${ss}` : `▶ ${mm}:${ss}`}
            </button>
          </div>
        )}

        {/* Official-style Card Layout (B1 5-slide 3-column sheet OR prompt cards) */}
        {item.promptTitle && <h3 className="gp-speak-topic" lang="de">{item.promptTitle}</h3>}

        {item.cardType === 'slides5' ? (
          <div className="gp-slides5">
            {(item.cards || []).map((c, i) => (
              <div key={i} className="gp-slide-row">
                <div className="gp-slide-card" lang="de">
                  <span className="gp-slide-badge">Folie {i + 1}</span>
                  <strong>{c.head}</strong>
                  <p>{c.prompt}</p>
                </div>
                <textarea
                  className="gp-slide-notes"
                  lang="de"
                  rows={2}
                  value={notes[i] || ''}
                  placeholder={c.cue || 'Stichwörter…'}
                  onChange={(e) => setNotes((p) => ({ ...p, [i]: e.target.value }))}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="gp-speak-cards">
            {(item.cards || []).map((c, i) => (
              <div key={i} className="gp-speak-card" lang="de">
                <strong>{c.head}</strong>
                <p>{c.prompt}</p>
                {c.cue && <span className="gp-speak-cue">{c.cue}</span>}
              </div>
            ))}
          </div>
        )}

        {/* Partner / Examiner Live Audio Prompts */}
        {voicedCues.length > 0 && (
          <div className="gp-partner-cues">
            <div className="gp-partner-head">
              <strong>{ne ? 'परीक्षक / साथीको प्रश्न सुनेर जवाफ दिनुहोस्' : 'Listen to the partner / examiner cue and reply aloud'}</strong>
            </div>
            {voicedCues.map((cue, ci) => (
              <div key={ci} className="gp-partner-row">
                <button
                  type="button"
                  className={`gp-audio-play${playingKey === `cue-${ci}` ? ' is-active' : ''}`}
                  onClick={() => playSingleGermanLine(
                    cue,
                    () => setPlayingKey(`cue-${ci}`),
                    () => setPlayingKey(null),
                  )}
                >
                  <Glyph name="speaker" size={15} />
                  <span lang="de">{cue.speaker}</span>
                </button>
                <div className="gp-partner-text">
                  <span lang="de">{cue.de}</span>
                  <small>{ne ? cue.ne : cue.en}</small>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Record & Model Actions */}
        <div className="gp-paper-actions">
          <button type="button" className={`gp-btn${recording ? ' is-rec' : ''}`} onClick={toggleRecord}>
            {recording ? (ne ? '⏹ रेकर्ड रोक्नुहोस्' : '⏹ Stop recording') : (ne ? '🎙 आफैँ बोलेर रेकर्ड गर्नुहोस्' : '🎙 Record yourself')}
          </button>
          {recUrl && <audio className="gp-rec-audio" controls src={recUrl} />}
          <button type="button" className="gp-btn gp-btn-primary" onClick={() => setRevealed((v) => !v)}>
            {revealed
              ? (ne ? 'नमुना लुकाउनुहोस्' : 'Hide 100% model')
              : (ne ? '१००% बोल्ने नमुना हेर्नुहोस्' : 'Reveal 100% model')}
          </button>
        </div>
      </article>

      {revealed && (
        <section className="gp-models-wrap">
          <div className="gp-models-bar">
            <strong>{ne ? '१००/१०० नमुना उत्तर (क्लिक गरेर सुन्नुहोस्)' : '100/100 Model Response (click any line to hear)'}</strong>
            <GoetheAnnotationsBar showMarks={showMarks} onToggle={() => setShowMarks((v) => !v)} ne={ne} />
          </div>
          <div className="gp-transcript-lines">
            {voicedModelTurns.map((t, i) => (
              <button
                key={i}
                type="button"
                className={`gp-tr-line${playingKey === `mod-${i}` ? ' is-playing' : ''}`}
                onClick={() => playSingleGermanLine(
                  t,
                  () => setPlayingKey(`mod-${i}`),
                  () => setPlayingKey(null),
                )}
              >
                <span className="gp-tr-icon" aria-hidden="true"><Glyph name="speaker" size={14} /></span>
                <span className="gp-tr-who" lang="de">{t.speaker}</span>
                <span className="gp-tr-text" lang="de">
                  <GoetheAnnotatedText text={t.de} marks={t.marks} active={showMarks} />
                </span>
              </button>
            ))}
          </div>
          {item.examinerWatch && (
            <p className="gp-decode-note">{ne ? item.examinerWatch.ne : item.examinerWatch.en}</p>
          )}
        </section>
      )}

      <GoetheProtocolStrip protocol={item.protocol} ne={ne} />
    </div>
  )
}
