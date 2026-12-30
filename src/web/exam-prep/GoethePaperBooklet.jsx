import React from 'react'
import Glyph from '../Glyph'
import { GoetheAnnotatedText } from './GoetheAnnotatedText'
import { playSingleGermanLine } from './GoetheAudioConsole'
import { assignExamVoices } from './examVoices'

function renderInlineGaps(text, marks, showMarks) {
  const gapRx = /(\[\d+\s*\.\.\.\]|\[\d+\])/g
  if (!gapRx.test(text)) {
    return <GoetheAnnotatedText text={text} marks={marks} active={showMarks} />
  }
  return text.split(gapRx).map((chunk, i) => {
    if (/^\[(\d+)(\s*\.\.\.)?\]$/.test(chunk)) {
      const inner = chunk.slice(1, -1).trim()
      return <span key={i} className="gp-gap-box">{inner}</span>
    }
    return <React.Fragment key={i}><GoetheAnnotatedText text={chunk} marks={marks} active={showMarks} /></React.Fragment>
  })
}

export function GoethePaperHeader({ examCode, skillLabel, rightSub = 'KANDIDATENBLÄTTER', variant = 'ÜBUNGSSATZ' }) {
  return (
    <div className="gp-paper-masthead" lang="de" aria-hidden="true">
      <div className="gp-mh-cell is-dark">
        {examCode === 'A1' ? 'START DEUTSCH 1' : `ZERTIFIKAT ${examCode}`}
      </div>
      <div className="gp-mh-cell is-mid">{skillLabel.toUpperCase()}</div>
      <div className="gp-mh-cell is-soft">{variant}</div>
      <div className="gp-mh-cell is-light">{rightSub}</div>
    </div>
  )
}

export function GoethePaperFooter({ pageNum = 1, examCode = 'B1' }) {
  return (
    <div className="gp-paper-footer" lang="de" aria-hidden="true">
      <span className="gp-paper-ver">Vs_Goethe_{examCode}</span>
      <span>Seite {pageNum}</span>
      <span />
    </div>
  )
}

/** Shaded official grey Beispiel box (exact match to Goethe-Institut Modellsatz pages) */
export function GoetheBeispielBand({ beispiel }) {
  if (!beispiel) return null
  const items = Array.isArray(beispiel) ? beispiel : [beispiel]
  return (
    <div className="gp-beispiel" lang="de" aria-label="Beispiel">
      <div className="gp-beispiel-title">Beispiel</div>
      <div className="gp-beispiel-rows">
        {items.map((b, idx) => {
          const isWide = b.format === 'rf' || b.format === 'jn'
          const opts = b.options || (b.format === 'jn'
            ? [{ key: 'Ja', label: 'Ja' }, { key: 'Nein', label: 'Nein' }]
            : b.format === 'rf'
              ? [{ key: 'Richtig', label: 'Richtig' }, { key: 'Falsch', label: 'Falsch' }]
              : [])
          return (
            <div key={idx} className="gp-print-row is-beispiel">
              <div className="gp-print-left">
                <span className="gp-print-num">{b.num ?? '0'}</span>
                <span className="gp-print-stem">{b.prompt}</span>
              </div>
              <div className={`gp-print-right${isWide ? ' is-wide' : ''}`}>
                {isWide ? (
                  opts.map((o) => {
                    const crossed = o.key === b.answer
                    return (
                      <span key={o.key} className={`gp-print-rect${crossed ? ' is-crossed' : ''}`}>
                        {o.label || o.key}
                      </span>
                    )
                  })
                ) : opts.length > 0 ? (
                  opts.map((o) => {
                    const crossed = o.key === b.answer
                    return (
                      <div key={o.key} className="gp-print-choice">
                        <span className={`gp-print-sq${crossed ? ' is-crossed' : ''}`}>
                          {crossed ? '✕' : o.key}
                        </span>
                        <span>{o.text || o.label || o.key}</span>
                      </div>
                    )
                  })
                ) : (
                  <span className="gp-print-sol">Lösung: <strong>{b.answer}</strong></span>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export function GoetheDocumentFrame({ doc, showMarks = false }) {
  if (!doc) return null
  const { docType = 'article', header, subhead, paragraphs = [], cards = [], extraTexts = [] } = doc

  if (docType === 'ads' || docType === 'opinions') {
    return (
      <div className={`gp-doc-grid is-${docType}`} lang="de">
        {header && <div className="gp-doc-grid-head">{header}</div>}
        <div className="gp-cards-grid">
          {cards.map((c) => (
            <article key={c.key} className="gp-mini-doc">
              <div className="gp-mini-doc-top">
                <span className="gp-mini-key">{c.key}</span>
                <strong>{c.title}</strong>
              </div>
              {c.meta && <div className="gp-mini-meta">{c.meta}</div>}
              <p>
                <GoetheAnnotatedText text={c.de} marks={c.marks} active={showMarks} />
              </p>
            </article>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="gp-doc-stack">
      <div className={`gp-doc is-${docType}`} lang="de">
        {docType === 'blog' && (
          <div className="gp-browser-bar" aria-hidden="true">
            <span /><span /><span />
            <div className="gp-browser-url">{header || 'meinblog.de'}</div>
          </div>
        )}
        {docType === 'email' && (
          <div className="gp-email-bar">
            {header && <div><strong>Betreff:</strong> {header}</div>}
            {subhead && <div className="gp-email-sub">{subhead}</div>}
          </div>
        )}
        {docType !== 'blog' && docType !== 'email' && (header || subhead) && (
          <div className="gp-doc-head">
            {header && <h3>{header}</h3>}
            {subhead && <p className="gp-doc-sub">{subhead}</p>}
          </div>
        )}
        {docType === 'blog' && subhead && <p className="gp-doc-date">{subhead}</p>}

        <div className="gp-doc-body">
          {paragraphs.map((p, i) => (
            <p key={i}>
              {renderInlineGaps(p.de, p.marks, showMarks)}
            </p>
          ))}
        </div>
      </div>

      {/* Optional sentence/heading bank for gap-sentences or rules-headings (B2 T2/T5, C1 T3, C2 T3) */}
      {extraTexts.length > 0 && (
        <div className="gp-bank-box" lang="de">
          {extraTexts.map((ex) => (
            <div key={ex.key} className="gp-bank-row">
              <span className="gp-print-sq">{ex.key}</span>
              <span>{ex.de}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

/**
 * Exact Goethe-Institut printed question row:
 * - Zero rounded card wrappers around questions in exam mode
 * - Crisp 2-column print layout: bold num + light/regular German stem left;
 *   sharp 1px [ Richtig ] [ Falsch ] rectangles OR sharp [a][b][c] squares right
 * - Expands pointed arrow explanations & trap decode ONLY after reveal/submit
 */
export function GoetheQuestionBlock({
  q,
  selected,
  revealed,
  showMarks,
  onSelect,
  ne,
  groupLabel = null,
}) {
  const isWide = q.format === 'rf' || q.format === 'jn'
  const isDense = (q.options?.length || 0) > 5

  return (
    <div className={`gp-print-q${revealed ? (selected === q.answer ? ' is-right' : ' is-wrong') : ''}`}>
      {groupLabel && <div className="gp-text-group-label" lang="de">{groupLabel}</div>}

      <div className={`gp-print-row${isDense ? ' is-stacked' : ''}`}>
        <div className="gp-print-left">
          <span className="gp-print-num">{q.num}</span>
          <div className="gp-print-stem-wrap">
            <span className="gp-print-stem" lang="de">{q.prompt}</span>
            {q.promptNote && <span className="gp-q-note">{ne ? q.promptNote.ne : q.promptNote.en}</span>}
          </div>
        </div>

        <div className={`gp-print-right${isWide ? ' is-wide' : ''}${isDense ? ' is-dense' : ''}`}>
          {(q.options || []).map((opt) => {
            const isPicked = selected === opt.key
            const isRight = opt.key === q.answer
            let cls = isWide ? 'gp-print-rect-btn' : 'gp-print-choice-btn'
            if (revealed) {
              if (isRight) cls += ' is-right'
              else if (isPicked) cls += ' is-wrong'
            } else if (isPicked) {
              cls += ' is-picked'
            }
            const why = q.whyOptions?.[opt.key]
            if (isWide) {
              return (
                <button
                  key={opt.key}
                  type="button"
                  className={cls}
                  disabled={revealed}
                  aria-pressed={isPicked}
                  onClick={() => onSelect?.(q.num, opt.key)}
                >
                  <span lang="de">{opt.label || opt.key}</span>
                  {((!revealed && isPicked) || (revealed && (isPicked || isRight))) && (
                    <span className="gp-rect-x" aria-hidden="true">✕</span>
                  )}
                </button>
              )
            }
            const optCaption = opt.text || (opt.label && opt.label !== opt.key ? opt.label : '')
            return (
              <button
                key={opt.key}
                type="button"
                className={cls}
                disabled={revealed}
                aria-pressed={isPicked}
                aria-label={optCaption ? `${opt.key}: ${optCaption}` : `Option ${opt.key}`}
                onClick={() => onSelect?.(q.num, opt.key)}
              >
                <span className="gp-print-sq" aria-hidden="true">
                  {(!revealed && isPicked) || (revealed && (isPicked || isRight)) ? '✕' : opt.key}
                </span>
                {(optCaption || (revealed && why && !isDense)) && (
                  <span className="gp-print-choice-body">
                    {optCaption && <span lang="de">{optCaption}</span>}
                    {revealed && why && !isDense && (
                      <span className="gp-q-opt-why">→ {ne ? why.ne : why.en}</span>
                    )}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* For R/F, Ja/Nein, or dense a..j/0 rows, show per-option arrows cleanly below on reveal */}
      {revealed && (isWide || isDense) && q.whyOptions && (
        <div className="gp-wide-whys">
          {(q.options || [])
            .filter((o) => o.key === q.answer || o.key === selected || isWide)
            .map((o) => {
              const w = q.whyOptions[o.key]
              if (!w) return null
              const isRight = o.key === q.answer
              return (
                <div key={o.key} className={`gp-wide-why${isRight ? ' is-right' : ''}`}>
                  <strong lang="de">{o.label || o.key}:</strong> {ne ? w.ne : w.en}
                </div>
              )
            })}
        </div>
      )}

      {revealed && (
        <div className="gp-decode-box">
          <div className="gp-decode-head">
            {q.trapTag && (
              <span className="gp-trap-chip">
                <strong lang="de">{q.trapTag.de}</strong>
                {' · '}
                {ne ? q.trapTag.ne : q.trapTag.en}
              </span>
            )}
            {q.evidence && (
              <span className="gp-evidence-chip" lang="de">„{q.evidence}“</span>
            )}
          </div>
          {(q.decodeNote || q.explain) && (
            <p className="gp-decode-note">
              {ne ? (q.decodeNote || q.explain).ne : (q.decodeNote || q.explain).en}
            </p>
          )}
        </div>
      )}
    </div>
  )
}

export function GoetheTranscriptDecode({ turns = [], showMarks, activeTurnIdx, onPlayTurn, ne, heading = 'Transkript' }) {
  if (!turns.length) return null
  const voicedTurns = assignExamVoices(turns)
  return (
    <div className="gp-transcript">
      <div className="gp-transcript-head">
        <strong lang="de">{heading}</strong>
        <span>{ne ? 'कुनै पनि लाइनमा क्लिक गरेर सुन्नुहोस्' : 'Click any line to replay'}</span>
      </div>
      <div className="gp-transcript-lines">
        {voicedTurns.map((turn, idx) => (
          <button
            key={idx}
            type="button"
            className={`gp-tr-line${activeTurnIdx === idx ? ' is-playing' : ''}`}
            onClick={() => playSingleGermanLine(turn, () => onPlayTurn?.(idx), () => onPlayTurn?.(-1))}
          >
            <span className="gp-tr-icon" aria-hidden="true">
              <Glyph name="speaker" size={14} />
            </span>
            <span className="gp-tr-who" lang="de">{turn.speaker}</span>
            <span className="gp-tr-text" lang="de">
              <GoetheAnnotatedText text={turn.de} marks={turn.marks} active={showMarks} />
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

export function GoetheProtocolStrip({ protocol = [], ne }) {
  if (!protocol.length) return null
  return (
    <div className="gp-protocol">
      {protocol.map((step, i) => (
        <div key={i} className="gp-protocol-item">
          <span className="gp-protocol-label">{ne ? step.label.ne : step.label.en}</span>
          <p>{ne ? step.ne : step.en}</p>
        </div>
      ))}
    </div>
  )
}
