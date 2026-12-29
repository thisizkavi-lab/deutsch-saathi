import React, { useEffect, useRef, useState } from 'react'
import Glyph from '../Glyph'
import { GoetheAnnotatedText, GoetheAnnotationsBar } from './GoetheAnnotatedText'
import { GoethePaperHeader, GoetheProtocolStrip } from './GoethePaperBooklet'
import { downloadGoetheWritingPdf } from './goethePaperPdf'

const GERMAN_CHARS = ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü']

function countWords(text) {
  const clean = String(text || '').trim()
  return clean ? clean.split(/\s+/).length : 0
}

function normalizeFormAnswer(s) {
  return String(s || '').trim().toLowerCase().replace(/\s+/g, ' ')
}

function FormWritingTask({ item, examCode, ne }) {
  const [vals, setVals] = useState({})
  const [checked, setChecked] = useState(false)
  const [showMarks, setShowMarks] = useState(true)

  useEffect(() => {
    setVals({})
    setChecked(false)
  }, [item])

  const score = checked
    ? (item.fields || []).filter((f) => {
        const v = normalizeFormAnswer(vals[f.num])
        return (f.accepted || [f.answer]).some((a) => normalizeFormAnswer(a) === v)
      }).length
    : 0

  return (
    <div className="gp-writing-wrap">
      <article className="gp-paper">
        <GoethePaperHeader examCode={examCode} skillLabel="Schreiben" />
        <div className="gp-paper-title-row">
          <strong lang="de">Teil {item.teil}</strong>
          <span>{item.suggestedMin} min · {item.pointsLabel}</span>
        </div>
        <p className="gp-directions" lang="de">{item.directionsDe}</p>

        <div className="gp-scenario-box" lang="de">
          <GoetheAnnotatedText text={item.scenario.de} marks={item.scenario.marks} active={checked && showMarks} />
        </div>

        <div className="gp-form-sheet" lang="de">
          <div className="gp-form-title">{item.formTitle}</div>
          {(item.givenRows || []).map((r, i) => (
            <div key={i} className="gp-form-row is-given">
              <span className="gp-form-label">{r.label}:</span>
              <span className="gp-form-val">{r.value}</span>
              <span className="gp-form-num">({r.num})</span>
            </div>
          ))}
          {(item.fields || []).map((f) => {
            const raw = vals[f.num] || ''
            const ok = checked && (f.accepted || [f.answer]).some((a) => normalizeFormAnswer(a) === normalizeFormAnswer(raw))
            return (
              <div key={f.num} className={`gp-form-row${checked ? (ok ? ' is-right' : ' is-wrong') : ''}`}>
                <span className="gp-form-label">{f.label}:</span>
                <div className="gp-form-input-col">
                  {f.kind === 'choice' ? (
                    <div className="gp-form-choices">
                      {(f.choices || []).map((ch) => (
                        <button
                          key={ch}
                          type="button"
                          disabled={checked}
                          className={`gp-form-choice${raw === ch ? ' is-picked' : ''}`}
                          onClick={() => setVals((p) => ({ ...p, [f.num]: ch }))}
                        >
                          <span className="gp-form-chk">{raw === ch ? '✕' : ''}</span>
                          <span>{ch}</span>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <input
                      type="text"
                      className="gp-form-input"
                      disabled={checked}
                      value={raw}
                      placeholder="..."
                      onChange={(e) => setVals((p) => ({ ...p, [f.num]: e.target.value }))}
                    />
                  )}
                  {checked && (
                    <div className="gp-form-why">
                      {!ok && <strong lang="de">→ {f.answer} · </strong>}
                      <span>{ne ? f.why.ne : f.why.en}</span>
                    </div>
                  )}
                </div>
                <span className="gp-form-num">({f.num})</span>
              </div>
            )
          })}
        </div>

        <div className="gp-paper-actions">
          {!checked ? (
            <button type="button" className="gp-btn gp-btn-primary" onClick={() => setChecked(true)}>
              {ne ? 'फारम जाँच्नुहोस्' : 'Check form'}
            </button>
          ) : (
            <>
              <span className="gp-score-pill">{score} / {(item.fields || []).length}</span>
              <button type="button" className="gp-btn" onClick={() => { setVals({}); setChecked(false) }}>
                {ne ? 'फेरि भर्नुहोस्' : 'Try again'}
              </button>
              <GoetheAnnotationsBar showMarks={showMarks} onToggle={() => setShowMarks((v) => !v)} ne={ne} />
            </>
          )}
        </div>
      </article>
      <GoetheProtocolStrip protocol={item.protocol} ne={ne} />
    </div>
  )
}

function ParaphraseWritingTask({ item, examCode, ne }) {
  const [drafts, setDrafts] = useState({})
  const [revealed, setRevealed] = useState(false)
  const [showMarks, setShowMarks] = useState(true)

  useEffect(() => {
    setDrafts({})
    setRevealed(false)
  }, [item])

  return (
    <div className="gp-writing-wrap">
      <article className="gp-paper">
        <GoethePaperHeader examCode={examCode} skillLabel="Schreiben" />
        <div className="gp-paper-title-row">
          <strong lang="de">Teil {item.teil} · {item.title}</strong>
          <span>{item.suggestedMin} min · {item.pointsLabel}</span>
        </div>
        <p className="gp-directions" lang="de">{item.directionsDe}</p>

        <div className="gp-para-list">
          {(item.passages || []).map((p) => (
            <div key={p.num} className="gp-para-item">
              <div className="gp-para-orig" lang="de">
                <span className="gp-q-num">{p.num}</span>
                <div>
                  <GoetheAnnotatedText text={p.original} marks={p.marks} active={revealed && showMarks} />
                  <div className="gp-para-cue">
                    <strong>Vorgabe:</strong> <code>{p.cueWord}</code>
                  </div>
                </div>
              </div>
              <input
                type="text"
                className="gp-form-input"
                lang="de"
                value={drafts[p.num] || ''}
                placeholder={ne ? 'यहाँ पुनर्लेखन गर्नुहोस्…' : 'Rewrite the marked passage…'}
                onChange={(e) => setDrafts((d) => ({ ...d, [p.num]: e.target.value }))}
              />
              {revealed && (
                <div className="gp-para-model">
                  <strong lang="de">100%: {p.model}</strong>
                  <span>{ne ? p.why.ne : p.why.en}</span>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="gp-paper-actions">
          <button type="button" className="gp-btn gp-btn-primary" onClick={() => setRevealed((v) => !v)}>
            {revealed ? (ne ? 'उत्तर लुकाउनुहोस्' : 'Hide models') : (ne ? '१००% नमुना हेर्नुहोस्' : 'Reveal 100% models')}
          </button>
          {revealed && <GoetheAnnotationsBar showMarks={showMarks} onToggle={() => setShowMarks((v) => !v)} ne={ne} />}
        </div>
      </article>
      <GoetheProtocolStrip protocol={item.protocol} ne={ne} />
    </div>
  )
}

export default function GoetheWritingStudio({ item, examCode, ne }) {
  const [draft, setDraft] = useState('')
  const [checkedBullets, setCheckedBullets] = useState({})
  const [revealed, setRevealed] = useState(false)
  const [showMarks, setShowMarks] = useState(true)
  const [timerOn, setTimerOn] = useState(false)
  const [secLeft, setSecLeft] = useState((item.suggestedMin || 20) * 60)
  const textareaRef = useRef(null)

  useEffect(() => {
    setDraft('')
    setCheckedBullets({})
    setRevealed(false)
    setTimerOn(false)
    setSecLeft((item.suggestedMin || 20) * 60)
  }, [item])

  useEffect(() => {
    if (!timerOn) return undefined
    const id = setInterval(() => {
      setSecLeft((s) => (s > 0 ? s - 1 : 0))
    }, 1000)
    return () => clearInterval(id)
  }, [timerOn])

  if (item.taskType === 'form') return <FormWritingTask item={item} examCode={examCode} ne={ne} />
  if (item.taskType === 'paraphrase') return <ParaphraseWritingTask item={item} examCode={examCode} ne={ne} />

  const words = countWords(draft)
  const killFloor = item.minWordsKillSwitch || Math.floor((item.targetWords || 80) * 0.5)
  const underKillFloor = words > 0 && words < killFloor
  const isScrambled = item.taskType === 'scrambled-cards'

  const insertChar = (ch) => {
    const el = textareaRef.current
    if (!el) {
      setDraft((d) => d + ch)
      return
    }
    const start = el.selectionStart ?? draft.length
    const end = el.selectionEnd ?? draft.length
    const next = draft.slice(0, start) + ch + draft.slice(end)
    setDraft(next)
    requestAnimationFrame(() => {
      el.focus()
      el.setSelectionRange(start + ch.length, start + ch.length)
    })
  }

  const mm = String(Math.floor(secLeft / 60)).padStart(2, '0')
  const ss = String(secLeft % 60).padStart(2, '0')

  return (
    <div className="gp-writing-wrap">
      <div className="gp-split">
        {/* Left: Official Paper Prompt Sheet */}
        <article className="gp-paper">
          <GoethePaperHeader examCode={examCode} skillLabel="Schreiben" />
          <div className="gp-paper-title-row">
            <strong lang="de">Teil {item.teil} · {item.title}</strong>
            <span>{item.suggestedMin} min · ~{item.targetWords} {ne ? 'शब्द' : 'words'} · {item.pointsLabel}</span>
          </div>
          <p className="gp-directions" lang="de">{item.directionsDe}</p>

          {isScrambled ? (
            <div className="gp-scrambled-cards" lang="de">
              {(item.bullets || []).map((b, i) => (
                <button
                  key={i}
                  type="button"
                  className={`gp-note-card is-tilt-${i % 4}${checkedBullets[i] ? ' is-done' : ''}`}
                  onClick={() => setCheckedBullets((p) => ({ ...p, [i]: !p[i] }))}
                >
                  <span>{b.de}</span>
                  <small>{ne ? b.ne : b.en}</small>
                </button>
              ))}
            </div>
          ) : (
            <ul className="gp-bullet-list">
              {(item.bullets || []).map((b, i) => (
                <li key={i}>
                  <label className="gp-bullet-check">
                    <input
                      type="checkbox"
                      checked={Boolean(checkedBullets[i])}
                      onChange={() => setCheckedBullets((p) => ({ ...p, [i]: !p[i] }))}
                    />
                    <span>
                      <strong lang="de">{b.de}</strong>
                      <small>{ne ? b.ne : b.en}</small>
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          )}

          {/* Draft box */}
          <div className="gp-draft-box">
            <div className="gp-draft-bar">
              <div className="gp-char-keys">
                {GERMAN_CHARS.map((ch) => (
                  <button key={ch} type="button" onClick={() => insertChar(ch)}>{ch}</button>
                ))}
              </div>
              <div className="gp-draft-meta">
                <button
                  type="button"
                  className="gp-timer-btn"
                  onClick={() => setTimerOn((v) => !v)}
                >
                  {timerOn ? `⏸ ${mm}:${ss}` : `▶ ${mm}:${ss}`}
                </button>
                <span className={`gp-word-count${underKillFloor ? ' is-warn' : ''}`}>
                  {words} / ~{item.targetWords}
                </span>
              </div>
            </div>
            <textarea
              ref={textareaRef}
              className="gp-textarea"
              lang="de"
              rows={8}
              value={draft}
              placeholder={ne ? 'यहाँ जर्मनमा लेख्नुहोस् (वा पेपर PDF प्रिन्ट गरेर हातैले लेख्नुहोस्)…' : 'Write your German response here (or print the lined PDF below for pen practice)…'}
              onChange={(e) => setDraft(e.target.value)}
            />
            {underKillFloor && (
              <p className="gp-kill-warn">
                {ne
                  ? `चेतावनी: ${killFloor} शब्दभन्दा कम लेखे Goethe नियमअनुसार पूरै प्रश्नमा ० अंक आउँछ।`
                  : `Warning: under ${killFloor} words (<50% of target) triggers Goethe’s 0-point rule.`}
              </p>
            )}
          </div>

          <div className="gp-paper-actions">
            <button type="button" className="gp-btn gp-btn-primary" onClick={() => setRevealed((v) => !v)}>
              {revealed
                ? (ne ? 'नमुना लुकाउनुहोस्' : 'Hide 100% vs. 65% models')
                : (ne ? '१००% र ६५% नमुना तुलना हेर्नुहोस्' : 'Compare 100% vs. 65% models')}
            </button>
            <button
              type="button"
              className="gp-btn"
              onClick={() => downloadGoetheWritingPdf({
                examCode,
                teil: item.teil,
                title: item.title,
                suggestedMin: item.suggestedMin,
                targetWords: item.targetWords,
                directionsDe: item.directionsDe,
                bullets: item.bullets,
              })}
            >
              <Glyph name="book" size={15} />
              <span>{ne ? 'पेपर PDF प्रिन्ट' : 'Print lined PDF'}</span>
            </button>
          </div>
        </article>

        {/* Right: Goethe Rubric Checklist */}
        <aside className="gp-omr">
          <div className="gp-omr-banner">
            <div className="gp-omr-banner-top">
              <span lang="de">BEWERTUNG</span>
              <span>{item.pointsLabel}</span>
            </div>
            <div className="gp-omr-banner-sub">
              <span>{ne ? 'रजिस्टर' : 'Register'}</span>
              <strong lang="de">{item.register === 'Sie' ? 'Formell (Sie)' : item.register === 'du' ? 'Informell (du)' : 'Sachlich'}</strong>
            </div>
          </div>
          <div className="gp-rubric-list">
            {(item.rubric || []).map((r, i) => (
              <div key={i} className="gp-rubric-row">
                <strong lang="de">{r.criterion}</strong>
                <span>{ne ? r.ne : r.en}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>

      {/* 100/100 vs 65/100 Annotated Model Comparison */}
      {revealed && (
        <section className="gp-models-wrap">
          <div className="gp-models-bar">
            <strong>{ne ? '१००/१०० र ६५/१०० बीचको फरक' : 'Why 100/100 beats 65/100'}</strong>
            <GoetheAnnotationsBar showMarks={showMarks} onToggle={() => setShowMarks((v) => !v)} ne={ne} />
          </div>
          <div className="gp-models-grid">
            <div className="gp-model-card is-top">
              <div className="gp-model-head">
                <strong>{item.model100.score}</strong>
                <span>{ne ? 'पूरा अंक नमुना' : 'Full-marks model'}</span>
              </div>
              <pre className="gp-model-text" lang="de">
                <GoetheAnnotatedText text={item.model100.text} marks={item.model100.marks} active={showMarks} />
              </pre>
              <p className="gp-model-why">{ne ? item.model100.why.ne : item.model100.why.en}</p>
            </div>
            <div className="gp-model-card is-mid">
              <div className="gp-model-head">
                <strong>{item.model65.score}</strong>
                <span>{ne ? 'अंक काटिने कमजोरी' : 'Common 65% pitfalls'}</span>
              </div>
              <pre className="gp-model-text" lang="de">
                <GoetheAnnotatedText text={item.model65.text} marks={item.model65.marks} active={showMarks} />
              </pre>
              <p className="gp-model-why">{ne ? item.model65.why.ne : item.model65.why.en}</p>
            </div>
          </div>
        </section>
      )}

      <GoetheProtocolStrip protocol={item.protocol} ne={ne} />
    </div>
  )
}
