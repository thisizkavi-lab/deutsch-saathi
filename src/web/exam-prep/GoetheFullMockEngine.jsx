import React, { useEffect, useState } from 'react'
import Glyph from '../Glyph'
import { listExamMocks, loadExamMock } from '../../content/exam/mocks/index'
import GoetheFullSkillRunner from './GoetheFullSkillRunner'
import { recordExamAttempt } from './examAttemptStore'

const SKILL_NAMES = {
  hoeren: 'Hören',
  lesen: 'Lesen',
  schreiben: 'Schreiben',
  sprechen: 'Sprechen',
}

function buildExamDayFlow(examId) {
  if (examId === 'a1') {
    return [
      { kind: 'module', skill: 'hoeren' },
      { kind: 'module', skill: 'lesen' },
      { kind: 'module', skill: 'schreiben' },
      { kind: 'module', skill: 'sprechen' },
    ]
  }
  if (examId === 'a2') {
    return [
      { kind: 'module', skill: 'lesen' },
      { kind: 'module', skill: 'hoeren' },
      { kind: 'module', skill: 'schreiben' },
      { kind: 'module', skill: 'sprechen' },
    ]
  }
  // B1–C2 Modular official sequence with >=15 min mandatory breaks between written modules
  return [
    { kind: 'module', skill: 'lesen' },
    { kind: 'break', minutes: 15, nextSkill: 'hoeren' },
    { kind: 'module', skill: 'hoeren' },
    { kind: 'break', minutes: 15, nextSkill: 'schreiben' },
    { kind: 'module', skill: 'schreiben' },
    { kind: 'module', skill: 'sprechen' },
  ]
}

function BreakScreen({ minutes, nextSkill, onContinue, ne }) {
  const [sec, setSec] = useState(minutes * 60)
  useEffect(() => {
    const id = setInterval(() => setSec((s) => (s > 0 ? s - 1 : 0)), 1000)
    return () => clearInterval(id)
  }, [])
  const mm = String(Math.floor(sec / 60)).padStart(2, '0')
  const ss = String(sec % 60).padStart(2, '0')
  return (
    <div className="gp-break-screen">
      <h2>{ne ? 'आधिकारिक १५ मिनेट ब्रेक' : 'Official 15-Minute Break'}</h2>
      <div className="gp-break-clock">{mm}:{ss}</div>
      <p>
        {ne
          ? `अघिल्लो भागको उत्तरपुस्तिका बुझाइयो। अर्को मोड्युल (${SKILL_NAMES[nextSkill]}) सुरु हुनुअघि आराम गर्नुहोस्, वा घरमा अभ्यास गर्दा तुरुन्तै अगाडि बढ्नुहोस्।`
          : `Previous module collected. Take a real break before ${SKILL_NAMES[nextSkill]}, or continue right away for home practice.`}
      </p>
      <button type="button" className="gp-btn gp-btn-primary" onClick={onContinue}>
        {ne ? `${SKILL_NAMES[nextSkill]} सुरु गर्नुहोस् →` : `Start ${SKILL_NAMES[nextSkill]} →`}
      </button>
    </div>
  )
}

/**
 * Full End-to-End Goethe-Zertifikat Mock Exam Engine (00 Guided + 01..N Full Timed Exams).
 * Follows real Goethe exam-day order, breaks, timers, and official A1 / A2 / B1–C2 pass rules.
 */
export default function GoetheFullMockEngine({ exam, activeLanguage, ne }) {
  const catalog = listExamMocks(exam.id)
  const [activeId, setActiveId] = useState(null)
  const [guided, setGuided] = useState(false)
  const [mockData, setMockData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [stepIdx, setStepIdx] = useState(0)
  const [results, setResults] = useState({})
  const [finished, setFinished] = useState(false)

  const flow = buildExamDayFlow(exam.id)

  const startMock = async (id, isGuided) => {
    setLoading(true)
    setGuided(isGuided)
    setActiveId(id)
    setStepIdx(0)
    setResults({})
    setFinished(false)
    const data = await loadExamMock(exam.id, id)
    setMockData(data)
    setLoading(false)
  }

  const exitMock = () => {
    setActiveId(null)
    setMockData(null)
    setFinished(false)
  }

  // Selector list screen
  if (!activeId) {
    return (
      <div className="ex-workspace" lang={activeLanguage}>
        <h1 className="ex-title">{ne ? 'नमुना परीक्षाहरू' : 'Mock Tests'}</h1>
        <div className="ex-list">
          {catalog.length > 0 && (
            <button
              type="button"
              className="ex-list-row"
              style={{ width: '100%', background: 'none', borderLeft: 0, borderRight: 0, borderTop: 0, textAlign: 'left', cursor: 'pointer', font: 'inherit' }}
              onClick={() => startMock(catalog[0].id, true)}
            >
              <span className="ex-list-num">00</span>
              <span className="ex-list-title">
                {ne ? 'गाइडेड पूरै नमुना परीक्षा (समयसीमा बिना)' : 'Guided Full Exam (untimed, instant transcripts)'}
              </span>
              <span className="ex-list-meta">{exam.totalMinutes}</span>
              <Glyph name="chevronRight" size={19} />
            </button>
          )}
          {catalog.map((m) => (
            <button
              key={m.id}
              type="button"
              className="ex-list-row"
              style={{ width: '100%', background: 'none', borderLeft: 0, borderRight: 0, borderTop: 0, textAlign: 'left', cursor: 'pointer', font: 'inherit' }}
              onClick={() => startMock(m.id, false)}
            >
              <span className="ex-list-num">{String(m.num).padStart(2, '0')}</span>
              <span className="ex-list-title" lang="de">{m.title}</span>
              <span className="ex-list-meta">
                {m.itemSummary} · {exam.totalMinutes}
              </span>
              <Glyph name="chevronRight" size={19} />
            </button>
          ))}
        </div>
      </div>
    )
  }

  if (loading || !mockData) {
    return (
      <div className="ex-workspace" lang={activeLanguage}>
        <p className="ex-empty" role="status">{ne ? 'पूरै परीक्षा लोड हुँदै छ…' : 'Loading full examination…'}</p>
      </div>
    )
  }

  const handleModuleDone = (modResult) => {
    const nextResults = { ...results, [modResult.skill]: modResult }
    setResults(nextResults)
    if (stepIdx < flow.length - 1) {
      // In guided mode, skip 15-min break screens automatically
      let nextIdx = stepIdx + 1
      if (guided && flow[nextIdx]?.kind === 'break') nextIdx += 1
      setStepIdx(nextIdx)
    } else {
      setFinished(true)
      const hScore = nextResults.hoeren?.score100 ?? 0
      const lScore = nextResults.lesen?.score100 ?? 0
      const avgAuto = Math.round((hScore + lScore) / 2)
      recordExamAttempt({
        level: exam.id,
        kind: 'full-mock',
        skill: 'all',
        testId: mockData.id,
        testTitle: `${mockData.title}${guided ? ' (Guided)' : ''}`,
        correct: (nextResults.hoeren?.correct || 0) + (nextResults.lesen?.correct || 0),
        total: (nextResults.hoeren?.total || 0) + (nextResults.lesen?.total || 0),
        score100: avgAuto,
        passed: exam.modular ? (hScore >= 60 && lScore >= 60) : avgAuto >= 60,
        modules: { hoeren: hScore, lesen: lScore },
      })
    }
  }

  if (finished) {
    const h = results.hoeren
    const l = results.lesen
    return (
      <div className="ex-workspace gp-workspace" lang={activeLanguage}>
        <h1 className="ex-title">{mockData.title}</h1>
        <div className="ex-list">
          {['lesen', 'hoeren', 'schreiben', 'sprechen'].map((sk) => {
            const r = results[sk]
            return (
              <div key={sk} className="ex-list-row">
                <span className="ex-list-num" lang="de">{SKILL_NAMES[sk]}</span>
                <span className="ex-list-title">
                  {r?.score100 != null
                    ? `${r.correct} / ${r.total} → ${r.score100} / 100`
                    : (ne ? 'पूरा भयो (मोडेल उत्तरसँग मिलान गर्नुहोस्)' : 'Completed (self-graded against 100% model)')}
                </span>
                {r?.score100 != null && (
                  <span className={r.score100 >= 60 ? 'gp-attempt-pass' : 'gp-attempt-fail'}>
                    {r.score100 >= 60 ? (ne ? 'पास' : 'Pass') : (ne ? 'पुनः अभ्यास' : 'Below 60')}
                  </span>
                )}
              </div>
            )
          })}
        </div>
        <div className="gp-paper-actions" style={{ marginTop: 20 }}>
          <button type="button" className="gp-btn gp-btn-primary" onClick={exitMock}>
            ← {ne ? 'सबै नमुना परीक्षा' : 'Back to Mock Tests'}
          </button>
          {h && l && (
            <button type="button" className="gp-btn" onClick={() => startMock(mockData.id, true)}>
              {ne ? 'गाइड मोडमा समीक्षा गर्नुहोस्' : 'Review in Guided Mode'}
            </button>
          )}
        </div>
      </div>
    )
  }

  const step = flow[stepIdx]
  const moduleSteps = flow.filter((s) => s.kind === 'module')

  return (
    <div className="ex-workspace gp-workspace" lang={activeLanguage}>
      {/* Clean module progress stepper */}
      <div className="gp-mod-stepper" aria-label="Exam modules">
        {moduleSteps.map((ms) => {
          const isCurrent = step.kind === 'module' && step.skill === ms.skill
          const isDone = Boolean(results[ms.skill])
          return (
            <span
              key={ms.skill}
              className={`gp-mod-chip${isCurrent ? ' is-active' : isDone ? ' is-done' : ''}`}
              lang="de"
            >
              {isDone ? '✓ ' : ''}{SKILL_NAMES[ms.skill]}
            </span>
          )
        })}
      </div>

      {step.kind === 'break' ? (
        <BreakScreen
          minutes={step.minutes}
          nextSkill={step.nextSkill}
          onContinue={() => setStepIdx(stepIdx + 1)}
          ne={ne}
        />
      ) : (
        <GoetheFullSkillRunner
          key={`${mockData.id}-${step.skill}`}
          exam={exam}
          skillId={step.skill}
          skillLabel={SKILL_NAMES[step.skill]}
          mock={mockData}
          timed={!guided}
          guided={guided}
          onCompleteModule={handleModuleDone}
          onExit={exitMock}
          ne={ne}
        />
      )}
    </div>
  )
}
