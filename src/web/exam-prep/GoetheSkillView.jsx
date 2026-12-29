import React, { useEffect, useState } from 'react'
import Glyph from '../Glyph'
import LessonModeSwitch, { lessonModeLabel } from '../LessonModeSwitch'
import { EXAM_SKILL_ART } from '../examSkillArt'
import { loadExamWalkthrough, getCachedExamWalkthrough } from '../../content/exam/walkthroughs/index'
import { listExamMocks, loadExamMock } from '../../content/exam/mocks/index'
import { GoetheAnnotationsBar } from './GoetheAnnotatedText'
import GoetheAntwortbogen from './GoetheAntwortbogen'
import GoetheAudioConsole from './GoetheAudioConsole'
import {
  GoetheDocumentFrame,
  GoethePaperFooter,
  GoethePaperHeader,
  GoetheProtocolStrip,
  GoetheQuestionBlock,
  GoetheTranscriptDecode,
} from './GoethePaperBooklet'
import GoetheWritingStudio from './GoetheWritingStudio'
import GoetheSpeakingStudio from './GoetheSpeakingStudio'
import GoetheFullSkillRunner from './GoetheFullSkillRunner'
import './goethe-exam-paper.css'

export default function GoetheSkillView({ exam, activeSkill, mode, base, activeLanguage, ne }) {
  const [wt, setWt] = useState(() => getCachedExamWalkthrough(exam.id))
  const [teilIdx, setTeilIdx] = useState(0)
  const [answers, setAnswers] = useState({})
  const [revealed, setRevealed] = useState(false)
  const [showMarks, setShowMarks] = useState(true)
  const [activeTurnIdx, setActiveTurnIdx] = useState(-1)

  // Full-length Practice Test state
  const mockList = listExamMocks(exam.id)
  const [activeMockId, setActiveMockId] = useState(null)
  const [activeMock, setActiveMock] = useState(null)
  const [mockLoading, setMockLoading] = useState(false)

  useEffect(() => {
    const cached = getCachedExamWalkthrough(exam.id)
    if (cached) {
      setWt(cached)
      return
    }
    setWt(null)
    let cancelled = false
    loadExamWalkthrough(exam.id).then((data) => {
      if (!cancelled) setWt(data)
    }).catch(() => {})
    return () => { cancelled = true }
  }, [exam.id])

  useEffect(() => {
    setTeilIdx(0)
    setAnswers({})
    setRevealed(false)
    setActiveTurnIdx(-1)
    setActiveMockId(null)
    setActiveMock(null)
  }, [exam.id, activeSkill.id, mode])

  useEffect(() => {
    setAnswers({})
    setRevealed(false)
    setActiveTurnIdx(-1)
  }, [teilIdx])

  const openPracticeTest = async (mockId) => {
    setMockLoading(true)
    setActiveMockId(mockId)
    const data = await loadExamMock(exam.id, mockId)
    setActiveMock(data)
    setMockLoading(false)
  }

  // PRACTICE MODE: Full official-length skill-only examinations (15 / 20 / 30 items, full official clock)
  if (mode === 'practice') {
    if (activeMockId) {
      return (
        <div className="ex-workspace gp-workspace" lang={activeLanguage}>
          {mockLoading || !activeMock ? (
            <p className="ex-empty" role="status">{ne ? 'परीक्षा सेट लोड हुँदै छ…' : 'Loading full test…'}</p>
          ) : (
            <GoetheFullSkillRunner
              exam={exam}
              skillId={activeSkill.id}
              skillLabel={activeSkill.de}
              mock={activeMock}
              timed
              guided={false}
              onExit={() => { setActiveMockId(null); setActiveMock(null) }}
              ne={ne}
            />
          )}
        </div>
      )
    }

    const skillSpec = exam.skills[activeSkill.id]
    return (
      <div className="ex-workspace gp-workspace" lang={activeLanguage}>
        <div className="ex-skill-head">
          <div>
            <h1 lang="de">{activeSkill.de}</h1>
            <p className="ex-support-sub" lang={activeLanguage}>
              {ne ? activeSkill.ne : activeSkill.en} · {skillSpec?.minutes}
              {skillSpec?.items > 3 ? ` · ${skillSpec.items} ${ne ? 'प्रश्न' : 'items'}` : ''}
            </p>
            <LessonModeSwitch
              mode={mode}
              studyHref={`${base}/${activeSkill.id}/study`}
              practiceHref={`${base}/${activeSkill.id}/practice`}
              study={ne ? 'गाइड र नमुना' : 'Walkthrough'}
              practice={ne ? 'अभ्यास सेट' : 'Practice'}
              label={lessonModeLabel(activeLanguage)}
            />
          </div>
          <img alt="" src={EXAM_SKILL_ART[activeSkill.art]} />
        </div>

        <div className="ex-list">
          {mockList.map((m) => (
            <button
              key={m.id}
              type="button"
              className="ex-list-row"
              style={{ width: '100%', background: 'none', borderLeft: 0, borderRight: 0, borderTop: 0, textAlign: 'left', cursor: 'pointer', font: 'inherit' }}
              onClick={() => openPracticeTest(m.id)}
            >
              <span className="ex-list-num">{String(m.num).padStart(2, '0')}</span>
              <span className="ex-list-title" lang="de">
                {activeSkill.de} · {m.title}
              </span>
              <span className="ex-list-meta">
                {skillSpec?.items > 3 ? `${skillSpec.items} ${ne ? 'प्रश्न' : 'items'} · ` : ''}
                {skillSpec?.minutes}
              </span>
              <Glyph name="chevronRight" size={19} />
            </button>
          ))}
        </div>
      </div>
    )
  }

  // WALKTHROUGH (STUDY) MODE: Attempt-First Part Decoding (1 decoded specimen per Teil)
  const items = wt?.[activeSkill.id] || []
  const safeIdx = Math.min(teilIdx, Math.max(0, items.length - 1))
  const current = items[safeIdx] || null

  const isListening = activeSkill.id === 'hoeren'
  const isReading = activeSkill.id === 'lesen'
  const isWriting = activeSkill.id === 'schreiben'
  const isSpeaking = activeSkill.id === 'sprechen'

  const handleSelect = (qNum, key) => {
    if (revealed) return
    setAnswers((prev) => ({ ...prev, [qNum]: key }))
  }

  return (
    <div className="ex-workspace gp-workspace" lang={activeLanguage}>
      <div className="ex-skill-head">
        <div>
          <h1 lang="de">{activeSkill.de}</h1>
          <p className="ex-support-sub" lang={activeLanguage}>
            {ne ? activeSkill.ne : activeSkill.en} · {exam.skills[activeSkill.id]?.minutes}
          </p>
          <LessonModeSwitch
            mode={mode}
            studyHref={`${base}/${activeSkill.id}/study`}
            practiceHref={`${base}/${activeSkill.id}/practice`}
            study={ne ? 'गाइड र नमुना' : 'Walkthrough'}
            practice={ne ? 'अभ्यास सेट' : 'Practice'}
            label={lessonModeLabel(activeLanguage)}
          />
        </div>
        <img alt="" src={EXAM_SKILL_ART[activeSkill.art]} />
      </div>

      {items.length > 0 && (
        <div className="gp-teil-pills" role="tablist" aria-label="Prüfungsteile">
          {items.map((part, idx) => (
            <button
              key={part.teil}
              type="button"
              role="tab"
              aria-selected={idx === safeIdx}
              className={`gp-teil-pill${idx === safeIdx ? ' is-active' : ''}`}
              onClick={() => setTeilIdx(idx)}
            >
              <span>Teil {part.teil}</span>
              {part.plays && (
                <small className={part.plays === 1 ? 'is-once' : ''}>{part.plays}×</small>
              )}
            </button>
          ))}
        </div>
      )}

      {!current ? (
        <p className="ex-empty" role="status">{ne ? 'लोड हुँदै छ…' : 'Loading…'}</p>
      ) : isWriting ? (
        <GoetheWritingStudio item={current} examCode={exam.code} ne={ne} />
      ) : isSpeaking ? (
        <GoetheSpeakingStudio item={current} examCode={exam.code} ne={ne} />
      ) : (
        <div className="gp-study-stack">
          <div className="gp-split">
            <article className="gp-paper">
              <GoethePaperHeader examCode={exam.code} skillLabel={activeSkill.de} variant="WALKTHROUGH" />

              <div className="gp-paper-title-row">
                <strong lang="de">Teil {current.teil} · {current.title}</strong>
                <span>
                  {isListening
                    ? `${current.plays}× · +${current.transferMin || 5}m transfer`
                    : `${current.suggestedMin || 10} min`}
                </span>
              </div>

              <p className="gp-directions" lang="de">{current.directionsDe}</p>

              {isListening && current.scenario && (
                <div className="gp-scenario-strip">
                  <strong lang="de">{current.scenario.de}</strong>
                  <span>{ne ? current.scenario.ne : current.scenario.en}</span>
                </div>
              )}

              {isListening && (
                <GoetheAudioConsole
                  turns={current.turns}
                  plays={current.plays}
                  preReadSec={current.preReadSec}
                  strictLimit={false}
                  revealed={revealed}
                  activeTurnIdx={activeTurnIdx}
                  onActiveTurnChange={setActiveTurnIdx}
                  ne={ne}
                />
              )}

              {isReading && (
                <GoetheDocumentFrame doc={current.document} showMarks={revealed && showMarks} />
              )}

              {revealed && (
                <GoetheAnnotationsBar
                  showMarks={showMarks}
                  onToggle={() => setShowMarks((v) => !v)}
                  ne={ne}
                />
              )}

              <div className="gp-q-list">
                {(current.questions || []).map((q) => (
                  <GoetheQuestionBlock
                    key={q.num}
                    q={q}
                    selected={answers[q.num]}
                    revealed={revealed}
                    showMarks={showMarks}
                    onSelect={handleSelect}
                    ne={ne}
                  />
                ))}
              </div>

              {isListening && revealed && (
                <GoetheTranscriptDecode
                  turns={current.turns}
                  showMarks={showMarks}
                  activeTurnIdx={activeTurnIdx}
                  onPlayTurn={setActiveTurnIdx}
                  ne={ne}
                />
              )}

              <GoethePaperFooter pageNum={current.teil} examCode={exam.code} />
            </article>

            <GoetheAntwortbogen
              examCode={exam.code}
              skillLabel={activeSkill.de}
              items={current.questions || []}
              answers={answers}
              revealed={revealed}
              onSelect={handleSelect}
              onReveal={() => setRevealed(true)}
              onReset={() => { setAnswers({}); setRevealed(false) }}
              revealLabel={ne ? 'जाँच र विश्लेषण हेर्नुहोस्' : 'Check & decode'}
              ne={ne}
            />
          </div>

          <GoetheProtocolStrip protocol={current.protocol} ne={ne} />
        </div>
      )}

      {items.length > 1 && (
        <nav className="ex-chapter-pager" aria-label={ne ? 'भाग नेभिगेसन' : 'Part navigation'}>
          {safeIdx > 0 ? (
            <button type="button" className="ex-core-secondary" onClick={() => setTeilIdx(safeIdx - 1)}>
              ← Teil {items[safeIdx - 1].teil}
            </button>
          ) : <span />}
          {safeIdx < items.length - 1 && (
            <button type="button" className="ex-core-secondary" onClick={() => setTeilIdx(safeIdx + 1)}>
              Teil {items[safeIdx + 1].teil} →
            </button>
          )}
        </nav>
      )}
    </div>
  )
}
