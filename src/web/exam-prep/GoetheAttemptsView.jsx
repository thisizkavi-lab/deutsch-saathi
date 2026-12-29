import React, { useState } from 'react'
import { clearExamAttempts, loadExamAttempts } from './examAttemptStore'

const SKILL_LABELS = {
  hoeren: 'Hören',
  lesen: 'Lesen',
  schreiben: 'Schreiben',
  sprechen: 'Sprechen',
  all: 'Full Exam',
}

export default function GoetheAttemptsView({ exam, activeLanguage, ne }) {
  const [attempts, setAttempts] = useState(() => loadExamAttempts(exam.id))

  const handleClear = () => {
    clearExamAttempts(exam.id)
    setAttempts([])
  }

  return (
    <div className="ex-workspace" lang={activeLanguage}>
      <div className="ex-rm-head">
        <h1 className="ex-title">{ne ? 'मेरा नतिजा' : 'My Attempts'}</h1>
        {attempts.length > 0 && (
          <button type="button" className="gp-btn" onClick={handleClear}>
            {ne ? 'इतिहास मेटाउनुहोस्' : 'Clear history'}
          </button>
        )}
      </div>

      {attempts.length === 0 ? (
        <p className="ex-empty">
          {ne ? 'अहिलेसम्म कुनै नमुना परीक्षा दिइएको छैन।' : 'No completed tests yet.'}
        </p>
      ) : (
        <div className="ex-list">
          {attempts.map((a) => {
            const d = new Date(a.timestamp)
            const dateStr = Number.isNaN(d.getTime())
              ? ''
              : d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
            return (
              <div key={a.id} className="ex-list-row">
                <span className="ex-list-num" lang="de">{SKILL_LABELS[a.skill] || a.skill}</span>
                <span className="ex-list-title">
                  {a.testTitle}
                  {a.total > 0 && ` · ${a.correct}/${a.total}`}
                </span>
                {a.score100 != null && (
                  <span className={a.passed ? 'gp-attempt-pass' : 'gp-attempt-fail'}>
                    {a.score100} / 100
                  </span>
                )}
                <span className="ex-list-meta">{dateStr}</span>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
