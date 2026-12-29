import React from 'react'

/**
 * Exact Goethe-Institut Optical Scan Answer Sheet (Antwortbogen) modeled on
 * official A1–C2 Antwortbögen: 4 black corner registration squares (■),
 * top grey certification header, "Markieren Sie so: ☒" legend, crisp 0px square
 * checkboxes grouped by Teil 1..N across all 15 / 20 / 30 items, and boxed scorecard.
 */
export default function GoetheAntwortbogen({
  examCode,
  skillLabel,
  items = [],
  groups = null, // Optional: [{ teil: 1, items: [...] }, ...] for full 15/20/30-item exams
  answers = {},
  activeTeil = null,
  revealed = false,
  onSelect,
  onJumpTeil,
  onReveal,
  onReset,
  revealLabel,
  timerLabel = null,
  timerUrgent = false,
  ne = false,
}) {
  const allItems = groups ? groups.flatMap((g) => g.items) : items
  const answeredCount = allItems.filter((q) => Boolean(answers[q.num])).length
  const correctCount = revealed
    ? allItems.filter((q) => answers[q.num] === q.answer).length
    : 0
  const scaled100 = allItems.length ? Math.round((correctCount / allItems.length) * 100) : 0
  const gradeDe = scaled100 >= 90
    ? 'sehr gut'
    : scaled100 >= 80
      ? 'gut'
      : scaled100 >= 70
        ? 'befriedigend'
        : scaled100 >= 60
          ? 'ausreichend'
          : 'nicht bestanden'

  const renderRow = (q) => {
    const picked = answers[q.num]
    const isWide = q.format === 'rf' || q.format === 'jn'
    const isDense = (q.options?.length || 0) > 5
    return (
      <div key={q.num} className={`gp-omr-row${isDense ? ' is-dense' : ''}`}>
        <span className="gp-omr-num">{q.num}</span>
        <div
          className={`gp-omr-boxes${isWide ? ' is-wide' : ''}${isDense ? ' is-dense' : ''}`}
          role="group"
          aria-label={`Aufgabe ${q.num}`}
        >
          {(q.options || []).map((opt) => {
            const key = opt.key
            const isPicked = picked === key
            const isCorrect = key === q.answer
            let cls = 'gp-box'
            if (isWide) cls += ' is-rect'
            if (revealed) {
              if (isCorrect && isPicked) cls += ' is-right'
              else if (isCorrect && !isPicked) cls += ' is-missed'
              else if (isPicked && !isCorrect) cls += ' is-wrong'
            } else if (isPicked) {
              cls += ' is-marked'
            }
            const showX = (!revealed && isPicked) || (revealed && (isPicked || isCorrect))
            return (
              <button
                key={key}
                type="button"
                className={cls}
                disabled={revealed}
                aria-pressed={isPicked}
                aria-label={`Aufgabe ${q.num} ${opt.label || key}`}
                onClick={() => onSelect?.(q.num, key)}
              >
                <span className="gp-box-head">{opt.label || key}</span>
                <span className="gp-box-square" aria-hidden="true">
                  {showX ? '✕' : ''}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <aside className="gp-omr" aria-label="Antwortbogen">
      {/* Optical scanner corner marks + official grey banner */}
      <div className="gp-omr-top-strip">
        <span className="gp-reg-sq" aria-hidden="true" />
        <div className="gp-omr-title-block" lang="de">
          <div className="gp-omr-cert">Zertifikat <strong>{examCode}</strong></div>
          <div className="gp-omr-skill">{skillLabel}</div>
        </div>
        <span className="gp-reg-sq" aria-hidden="true" />
      </div>

      <div className="gp-omr-meta-bar">
        <span lang="de">Antwortbogen · {answeredCount}/{allItems.length}</span>
        {timerLabel && (
          <strong className={`gp-omr-clock${timerUrgent ? ' is-urgent' : ''}`}>
            {timerLabel}
          </strong>
        )}
      </div>

      <div className="gp-omr-legend" lang="de">
        <span>Markieren Sie so: <strong className="gp-mini-box">✕</strong></span>
        <span>Korrektur: <strong className="gp-mini-box is-solid">■</strong> <strong className="gp-mini-box">✕</strong></span>
      </div>

      <div className="gp-omr-scroll">
        {groups ? (
          groups.map((g) => (
            <div key={g.teil} className={`gp-omr-group${activeTeil === g.teil ? ' is-active' : ''}`}>
              <button
                type="button"
                className="gp-omr-group-head"
                onClick={() => onJumpTeil?.(g.teil)}
              >
                <span lang="de">Teil {g.teil}</span>
                <small>{g.items.filter((q) => Boolean(answers[q.num])).length}/{g.items.length}</small>
              </button>
              <div className="gp-omr-rows">
                {g.items.map(renderRow)}
              </div>
            </div>
          ))
        ) : (
          <div className="gp-omr-rows">
            {allItems.map(renderRow)}
          </div>
        )}
      </div>

      {revealed && (
        <div className="gp-omr-score" role="status">
          <div className="gp-omr-score-row">
            <span lang="de">Punkte</span>
            <span className="gp-score-boxes">
              <strong>{correctCount}</strong> / <span>{allItems.length}</span>
            </span>
          </div>
          <div className="gp-omr-score-row">
            <span lang="de">Gesamtergebnis</span>
            <span className="gp-score-boxes">
              <strong className={scaled100 >= 60 ? 'is-pass' : 'is-fail'}>{scaled100}</strong> / <span>100</span>
            </span>
          </div>
          <div className={`gp-omr-grade${scaled100 >= 60 ? ' is-pass' : ' is-fail'}`} lang="de">
            {gradeDe}
          </div>
        </div>
      )}

      {(onReveal || onReset) && (
        <div className="gp-omr-foot">
          {!revealed && onReveal ? (
            <button
              type="button"
              className="gp-btn gp-btn-primary gp-btn-block"
              onClick={onReveal}
            >
              {revealLabel || (ne ? 'उत्तर बुझाउनुहोस्' : 'Submit & score')}
            </button>
          ) : onReset ? (
            <button
              type="button"
              className="gp-btn gp-btn-block"
              onClick={onReset}
            >
              {ne ? 'फेरि प्रयास गर्नुहोस्' : 'Try again'}
            </button>
          ) : null}
        </div>
      )}

      <div className="gp-omr-bottom-strip" aria-hidden="true">
        <span className="gp-reg-sq" />
        <span className="gp-omr-ver">AntBo-{examCode}</span>
        <span className="gp-reg-sq" />
      </div>
    </aside>
  )
}
