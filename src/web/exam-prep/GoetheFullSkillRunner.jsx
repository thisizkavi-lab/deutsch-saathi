import React, { useEffect, useMemo, useState } from 'react'
import Glyph from '../Glyph'
import { GoetheAnnotationsBar } from './GoetheAnnotatedText'
import GoetheAntwortbogen from './GoetheAntwortbogen'
import GoetheAudioConsole from './GoetheAudioConsole'
import {
  GoetheBeispielBand,
  GoetheDocumentFrame,
  GoethePaperFooter,
  GoethePaperHeader,
  GoetheQuestionBlock,
  GoetheTranscriptDecode,
} from './GoethePaperBooklet'
import GoetheWritingStudio from './GoetheWritingStudio'
import GoetheSpeakingStudio from './GoetheSpeakingStudio'
import { downloadGoetheExamBookletPdf } from './goethePaperPdf'
import { recordExamAttempt } from './examAttemptStore'

function fmtClock(sec) {
  const s = Math.max(0, Math.floor(sec))
  const m = Math.floor(s / 60)
  const r = s % 60
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`
}

/**
 * Full-length Official-Count Goethe Skill Runner (Hören / Lesen / Schreiben / Sprechen).
 * Runs ALL 15 (A1), 20 (A2), or 30 (B1–C2) official items under real Goethe timing,
 * with exact 1×/2× audio play locking, Antwortbogen transfer countdown, printable A4 PDF,
 * post-submit forensic review, and attempt history recording.
 */
export default function GoetheFullSkillRunner({
  exam,
  skillId,
  skillLabel,
  mock,
  timed = true,
  guided = false,
  onCompleteModule = null,
  onExit = null,
  ne = false,
}) {
  const sectionData = mock?.[skillId]
  const parts = sectionData?.parts || []
  const [partIdx, setPartIdx] = useState(0)
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [showMarks, setShowMarks] = useState(true)
  const [activeClipKey, setActiveClipKey] = useState(null)
  const [activeTurnIdx, setActiveTurnIdx] = useState(-1)
  const [phase, setPhase] = useState('exam') // 'exam' | 'transfer' | 'done'
  const totalSec = (sectionData?.minutes || 30) * 60
  const [secLeft, setSecLeft] = useState(totalSec)

  useEffect(() => {
    setPartIdx(0)
    setAnswers({})
    setSubmitted(false)
    setPhase('exam')
    setSecLeft((sectionData?.minutes || 30) * 60)
    setActiveClipKey(null)
    setActiveTurnIdx(-1)
  }, [mock?.id, skillId, sectionData?.minutes])

  useEffect(() => {
    if (!timed || guided || submitted) return undefined
    const id = setInterval(() => {
      setSecLeft((s) => {
        if (s > 1) return s - 1
        // For Hören, transition automatically into official transfer time (+5m / +3m)
        if (skillId === 'hoeren' && phase === 'exam' && sectionData?.transferMin) {
          setPhase('transfer')
          return sectionData.transferMin * 60
        }
        return 0
      })
    }, 1000)
    return () => clearInterval(id)
  }, [timed, guided, submitted, skillId, phase, sectionData?.transferMin])

  const omrGroups = useMemo(() => {
    return parts.map((p) => ({
      teil: p.teil,
      items: p.clips ? p.clips.flatMap((c) => c.questions || []) : (p.questions || []),
    }))
  }, [parts])

  const allQuestions = useMemo(() => omrGroups.flatMap((g) => g.items), [omrGroups])
  const safeIdx = Math.min(partIdx, Math.max(0, parts.length - 1))
  const currentPart = parts[safeIdx] || null

  if (!sectionData || !currentPart) return null

  const isListening = skillId === 'hoeren'
  const isReading = skillId === 'lesen'
  const isWriting = skillId === 'schreiben'
  const isSpeaking = skillId === 'sprechen'

  const handleSelect = (qNum, key) => {
    if (submitted) return
    setAnswers((prev) => ({ ...prev, [qNum]: key }))
  }

  const handleSubmit = () => {
    setSubmitted(true)
    setPhase('done')
    const correct = allQuestions.filter((q) => answers[q.num] === q.answer).length
    const score100 = allQuestions.length ? Math.round((correct / allQuestions.length) * 100) : null
    if (!onCompleteModule) {
      recordExamAttempt({
        level: exam.id,
        kind: 'skill',
        skill: skillId,
        testId: mock.id,
        testTitle: mock.title,
        correct,
        total: allQuestions.length,
        score100,
        passed: score100 === null ? true : score100 >= 60,
      })
    }
    onCompleteModule?.({
      skill: skillId,
      correct,
      total: allQuestions.length,
      score100,
    })
  }

  const jumpToTeil = (teilNum) => {
    const idx = parts.findIndex((p) => p.teil === teilNum)
    if (idx >= 0) setPartIdx(idx)
  }

  const timerDisplay = !timed || guided
    ? (ne ? 'गाइड मोड' : 'Guided')
    : phase === 'transfer'
      ? `${ne ? 'सार्ने समय' : 'Transfer'} ${fmtClock(secLeft)}`
      : fmtClock(secLeft)

  return (
    <div className="gp-study-stack">
      {/* Compact exam control strip */}
      <div className="gp-exam-bar">
        <div className="gp-exam-bar-left">
          {onExit && (
            <button type="button" className="gp-btn" onClick={onExit}>
              ← {ne ? 'सबै सेट' : 'All tests'}
            </button>
          )}
          <strong lang="de">{mock.title} · {skillLabel}</strong>
          {(isListening || isReading) && (
            <span className="ex-list-meta">
              {allQuestions.length} {ne ? 'प्रश्न' : 'items'} · {sectionData.minutes} min
            </span>
          )}
        </div>
        <div className="gp-exam-bar-right">
          {(isListening || isReading) && (
            <button
              type="button"
              className="gp-btn"
              onClick={() => downloadGoetheExamBookletPdf({
                examCode: exam.code,
                skill: skillId,
                testTitle: mock.title,
                parts,
                minutes: sectionData.minutes,
              })}
            >
              <Glyph name="book" size={15} />
              <span>{ne ? 'पेपर PDF' : 'Print paper PDF'}</span>
            </button>
          )}
          <span className={`gp-exam-timer${secLeft <= 180 && timed && !guided ? ' is-urgent' : ''}`}>
            {timerDisplay}
          </span>
          {(isWriting || isSpeaking) && onCompleteModule && !submitted && (
            <button type="button" className="gp-btn gp-btn-primary" onClick={handleSubmit}>
              {ne ? 'यो भाग पूरा भयो →' : 'Finish module →'}
            </button>
          )}
        </div>
      </div>

      {/* Part switcher tabs */}
      <div className="gp-teil-pills" role="tablist" aria-label="Prüfungsteile">
        {parts.map((p, idx) => {
          const g = omrGroups[idx]
          const doneInPart = g ? g.items.filter((q) => Boolean(answers[q.num])).length : 0
          return (
            <button
              key={p.teil}
              type="button"
              role="tab"
              aria-selected={idx === safeIdx}
              className={`gp-teil-pill${idx === safeIdx ? ' is-active' : ''}`}
              onClick={() => setPartIdx(idx)}
            >
              <span>Teil {p.teil}</span>
              {p.plays && <small className={p.plays === 1 ? 'is-once' : ''}>{p.plays}×</small>}
              {(isListening || isReading) && g && (
                <small>{doneInPart}/{g.items.length}</small>
              )}
            </button>
          )
        })}
      </div>

      {isWriting ? (
        <GoetheWritingStudio item={currentPart} examCode={exam.code} ne={ne} />
      ) : isSpeaking ? (
        <GoetheSpeakingStudio item={currentPart} examCode={exam.code} ne={ne} />
      ) : (
        <div className="gp-split">
          {/* Left: Exact Goethe Printed Paper Booklet */}
          <article className="gp-paper">
            <GoethePaperHeader
              examCode={exam.code}
              skillLabel={skillLabel}
              variant={mock.id.toUpperCase()}
            />

            <div className="gp-paper-title-row">
              <strong lang="de">Teil {currentPart.teil}</strong>
              <span>
                {isListening
                  ? `${currentPart.plays}× · ${currentPart.clips?.reduce((s, c) => s + (c.questions?.length || 0), 0) || 0} ${ne ? 'प्रश्न' : 'Aufgaben'}`
                  : (currentPart.suggestedMin ? `Arbeitszeit: ca. ${currentPart.suggestedMin} Minuten` : '')}
              </span>
            </div>

            <p className="gp-directions" lang="de">{currentPart.directionsDe}</p>

            {currentPart.beispiel && <GoetheBeispielBand beispiel={currentPart.beispiel} />}

            {submitted && (
              <GoetheAnnotationsBar
                showMarks={showMarks}
                onToggle={() => setShowMarks((v) => !v)}
                ne={ne}
              />
            )}

            {/* HÖREN: render all clips (e.g., Text 1..5 in B1 T1, or 1 clip in T2/T3/T4) */}
            {isListening && (currentPart.clips || []).map((clip, ci) => {
              const clipKey = `${currentPart.teil}-${ci}`
              return (
                <div key={clipKey} className="gp-clip-block">
                  {clip.label && <div className="gp-text-group-label" lang="de">{clip.label}</div>}
                  <GoetheAudioConsole
                    turns={clip.turns}
                    plays={currentPart.plays}
                    preReadSec={currentPart.preReadSec || 15}
                    strictLimit={!guided && timed}
                    revealed={submitted || guided}
                    activeTurnIdx={activeClipKey === clipKey ? activeTurnIdx : -1}
                    onActiveTurnChange={(ti) => {
                      setActiveClipKey(ti >= 0 ? clipKey : null)
                      setActiveTurnIdx(ti)
                    }}
                    ne={ne}
                  />
                  <div className="gp-q-list">
                    {(clip.questions || []).map((q) => (
                      <GoetheQuestionBlock
                        key={q.num}
                        q={{
                          ...q,
                          decodeNote: q.explain || q.decodeNote,
                        }}
                        selected={answers[q.num]}
                        revealed={submitted}
                        showMarks={showMarks}
                        onSelect={handleSelect}
                        ne={ne}
                      />
                    ))}
                  </div>
                  {(submitted || guided) && (
                    <GoetheTranscriptDecode
                      turns={clip.turns}
                      showMarks={showMarks}
                      activeTurnIdx={activeClipKey === clipKey ? activeTurnIdx : -1}
                      onPlayTurn={(ti) => {
                        setActiveClipKey(ti >= 0 ? clipKey : null)
                        setActiveTurnIdx(ti)
                      }}
                      heading={clip.label ? `Transkript · ${clip.label}` : 'Transkript'}
                      ne={ne}
                    />
                  )}
                </div>
              )
            })}

            {/* LESEN: render all authentic documents + all questions in this Teil */}
            {isReading && (
              <>
                {(currentPart.documents || (currentPart.document ? [currentPart.document] : [])).map((doc, di) => (
                  <GoetheDocumentFrame key={di} doc={doc} showMarks={submitted && showMarks} />
                ))}
                <div className="gp-q-list">
                  {(currentPart.questions || []).map((q) => (
                    <GoetheQuestionBlock
                      key={q.num}
                      q={{
                        ...q,
                        decodeNote: q.explain || q.decodeNote,
                      }}
                      selected={answers[q.num]}
                      revealed={submitted}
                      showMarks={showMarks}
                      onSelect={handleSelect}
                      ne={ne}
                    />
                  ))}
                </div>
              </>
            )}

            <GoethePaperFooter pageNum={safeIdx + 1} examCode={exam.code} />
          </article>

          {/* Right: Full Optical Square-Box Antwortbogen across ALL 15 / 20 / 30 items */}
          <GoetheAntwortbogen
            examCode={exam.code}
            skillLabel={skillLabel}
            groups={omrGroups}
            answers={answers}
            activeTeil={currentPart.teil}
            revealed={submitted}
            onSelect={handleSelect}
            onJumpTeil={jumpToTeil}
            onReveal={handleSubmit}
            onReset={onCompleteModule ? null : () => {
              setAnswers({})
              setSubmitted(false)
              setPhase('exam')
              setSecLeft((sectionData?.minutes || 30) * 60)
            }}
            revealLabel={
              onCompleteModule
                ? (ne ? 'यो भाग बुझाएर अर्कोमा जानुहोस्' : 'Submit & continue →')
                : (ne ? 'उत्तर बुझाउनुहोस् र अंक हेर्नुहोस्' : 'Submit & score')
            }
            timerLabel={timerDisplay}
            timerUrgent={secLeft <= 180 && timed && !guided}
            ne={ne}
          />
        </div>
      )}

      {/* Next / Prev Teil pager */}
      {parts.length > 1 && (
        <nav className="ex-chapter-pager" aria-label="Part navigation">
          {safeIdx > 0 ? (
            <button type="button" className="ex-core-secondary" onClick={() => setPartIdx(safeIdx - 1)}>
              ← Teil {parts[safeIdx - 1].teil}
            </button>
          ) : <span />}
          {safeIdx < parts.length - 1 && (
            <button type="button" className="ex-core-secondary" onClick={() => setPartIdx(safeIdx + 1)}>
              Teil {parts[safeIdx + 1].teil} →
            </button>
          )}
        </nav>
      )}
    </div>
  )
}
