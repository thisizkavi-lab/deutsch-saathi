// In-browser A4 Worksheet PDF Preview Modal for German Essential Grammar.
// Renders a crisp 1-to-1 A4 paper preview directly inside the browser while generating
// a real WinAnsi vector PDF 1.4 Blob (supporting ä, ö, ü, Ä, Ö, Ü, ß) for one-click download.

import React, { useEffect, useMemo, useState } from 'react'
import { GRAMMAR_UI } from './i18n/ui'
import type { GrammarChapter, GrammarLang, WorksheetSection } from './types'
import { buildGrammarWorksheetPdf } from './worksheetPdf'

export interface GrammarPdfPreviewModalProps {
  open: boolean
  chapter: GrammarChapter
  sectionTitle?: string
  lang?: GrammarLang
  initialIncludeAnswers?: boolean
  onClose: () => void
}

function cleanJoin(parts: (string | undefined)[]): string {
  return parts
    .filter(Boolean)
    .join(' ')
    .replace(/\s+([.,!?;:])/g, '$1')
}

function SheetExample({ section }: { section: WorksheetSection }) {
  const ex = section.example
  if (ex.kind === 'slash') {
    const opts = ex.options.map((opt, idx) => (
      <React.Fragment key={opt}>
        {idx > 0 && ' / '}
        <span className={opt === ex.circled ? 'gm-sheet-circled' : undefined}>{opt}</span>
      </React.Fragment>
    ))
    return (
      <div className="gm-sheet-ex" lang="de">
        <span className="gm-sheet-ex-tag">Ex.</span>
        <div className="gm-sheet-ex-lines">
          {ex.speakerA && <p><strong>A:</strong> {ex.speakerA}</p>}
          <p>
            {ex.speakerA && <><strong>B:</strong> </>}
            {ex.before ? `${ex.before} ` : ''}
            ( {opts} )
            {ex.after ? (/^[.,!?;:]/.test(ex.after) ? ex.after : ` ${ex.after}`) : ''}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="gm-sheet-ex" lang="de">
      <span className="gm-sheet-ex-tag">Ex.</span>
      <div className="gm-sheet-ex-lines">
        {ex.speakerA && <p><strong>A:</strong> {ex.speakerA}</p>}
        <p>
          {ex.speakerA && <><strong>B:</strong> </>}
          {cleanJoin([ex.before, ex.cue, '->', `( ${ex.answer} )`, ex.after])}
        </p>
      </div>
    </div>
  )
}

export function GrammarPdfPreviewModal({
  open,
  chapter,
  sectionTitle,
  lang = 'en',
  initialIncludeAnswers = false,
  onClose,
}: GrammarPdfPreviewModalProps) {
  const ui = GRAMMAR_UI[lang]
  const [includeAnswers, setIncludeAnswers] = useState(initialIncludeAnswers)
  const [pdfUrl, setPdfUrl] = useState<string | null>(null)

  useEffect(() => {
    if (open) {
      setIncludeAnswers(initialIncludeAnswers)
    }
  }, [open, initialIncludeAnswers])

  const filename = useMemo(() => {
    const slug = chapter.deTitle
      .toLowerCase()
      .replace(/ä/g, 'ae')
      .replace(/ö/g, 'oe')
      .replace(/ü/g, 'ue')
      .replace(/ß/g, 'ss')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 40)
    return `german-grammatik-${chapter.id}-${slug || 'arbeitsblatt'}${includeAnswers ? '-loesung' : ''}.pdf`
  }, [chapter.id, chapter.deTitle, includeAnswers])

  useEffect(() => {
    if (!open) {
      setPdfUrl(null)
      return undefined
    }
    const bytes = buildGrammarWorksheetPdf(chapter, { sectionTitle, includeAnswers })
    const blob = new Blob([bytes], { type: 'application/pdf' })
    const url = URL.createObjectURL(blob)
    setPdfUrl(url)
    return () => {
      URL.revokeObjectURL(url)
    }
  }, [open, chapter, sectionTitle, includeAnswers])

  useEffect(() => {
    if (!open) return undefined
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  const answerKeyRows = chapter.worksheetSections
    .map((sec) => {
      const items =
        sec.kind === 'slash'
          ? (sec.slashItems ?? []).map((it, idx) => `${idx + 1}) ${it.correct}`)
          : (sec.transformItems ?? []).map((it, idx) => `${idx + 1}) ${it.displayAnswer}`)
      return items.length > 0 ? `Section ${sec.pointNumber}: ${items.join('  |  ')}` : null
    })
    .filter((row): row is string => Boolean(row))

  return (
    <div
      className="gm-pdf-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`Worksheet PDF preview for Chapter ${chapter.id}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="gm-pdf-dialog">
        <div className="gm-pdf-top">
          <div className="gm-pdf-heading">
            <span className="gm-chapter-pill">{chapter.id}</span>
            <span className="gm-pdf-title" lang="de">{ui.pdfModalTitle(chapter.deTitle)}</span>
          </div>

          <div className="gm-pdf-actions">
            <button
              type="button"
              className={`gm-tool-btn${includeAnswers ? ' is-active' : ''}`}
              aria-pressed={includeAnswers}
              onClick={() => setIncludeAnswers((prev) => !prev)}
            >
              {includeAnswers ? ui.pdfAnswersIncluded : ui.pdfIncludeAnswers}
            </button>

            {pdfUrl && (
              <a
                href={pdfUrl}
                download={filename}
                className="gm-pdf-download-btn"
              >
                <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M10 3.5v9.5M6.5 9.5 10 13l3.5-3.5M4 16h12" />
                </svg>
                <span>{ui.pdfDownload}</span>
              </a>
            )}

            <button type="button" className="gm-focus-close" onClick={onClose}>
              <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M5 5l10 10M15 5 5 15" />
              </svg>
              <span>{ui.pdfClose}</span>
            </button>
          </div>
        </div>

        <div className="gm-pdf-stage">
          <article className="gm-a4-sheet" aria-label="A4 worksheet PDF preview">
            <header className="gm-sheet-top">
              <div className="gm-sheet-brand-row">
                <div className="gm-sheet-logo-group">
                  <span className="gm-sheet-wordmark" aria-label="German">
                    German<span className="gm-sheet-wordmark-dot">.</span>
                  </span>
                  <span className="gm-sheet-subbrand">Grammatik Arbeitsblatt</span>
                </div>
                <span className="gm-sheet-meta">
                  Chapter {chapter.id} ({chapter.cefr})
                  {sectionTitle ? ` · ${sectionTitle}` : ''}
                </span>
              </div>
              <div className="gm-sheet-fields">
                <span>Name: <i className="gm-sheet-line is-name" /></span>
                <span>Datum: <i className="gm-sheet-line is-date" /></span>
              </div>
              <div className="gm-sheet-title-box">
                <h2 className="gm-sheet-title" lang="de">{chapter.id}. {chapter.deTitle}</h2>
                <p className="gm-sheet-sub">{chapter.enTitle}</p>
              </div>
            </header>

            <div className="gm-sheet-body">
              {chapter.worksheetSections.map((sec) => (
                <section key={sec.pointNumber} className="gm-sheet-sec">
                  <div className="gm-sheet-sec-head">
                    <span className="gm-sheet-badge">{sec.pointNumber}</span>
                    <div>
                      <h3>{sec.heading.en}</h3>
                      <p>{sec.instruction.en}</p>
                    </div>
                  </div>

                  <SheetExample section={sec} />

                  {sec.kind === 'slash' && sec.slashItems && (
                    <ol className="gm-sheet-ol" lang="de">
                      {sec.slashItems.map((item) => (
                        <li key={item.id}>
                          {item.speakerA && <p><strong>A:</strong> {item.speakerA}</p>}
                          <p>
                            {item.speakerA && <><strong>B:</strong> </>}
                            {item.before ? `${item.before} ` : ''}
                            ({' '}
                            {item.options.map((opt, oi) => (
                              <React.Fragment key={opt}>
                                {oi > 0 && ' / '}
                                <span
                                  className={
                                    includeAnswers && opt === item.correct
                                      ? 'gm-sheet-circled'
                                      : undefined
                                  }
                                >
                                  {opt}
                                </span>
                              </React.Fragment>
                            ))}{' '}
                            )
                            {item.after
                              ? /^[.,!?;:]/.test(item.after)
                                ? item.after
                                : ` ${item.after}`
                              : ''}
                          </p>
                        </li>
                      ))}
                    </ol>
                  )}

                  {sec.kind === 'transform' && sec.transformItems && (
                    <ol className="gm-sheet-ol" lang="de">
                      {sec.transformItems.map((item) => (
                        <li key={item.id}>
                          <p>
                            {item.before ? `${item.before} ` : ''}
                            <strong>{item.cue}</strong>
                            {' -> '}
                            {includeAnswers ? (
                              <span>( <strong className="gm-sheet-ans">{item.displayAnswer}</strong> )</span>
                            ) : (
                              <span>( <span className="gm-sheet-blank" /> )</span>
                            )}
                            {item.after
                              ? /^[.,!?;:]/.test(item.after)
                                ? item.after
                                : ` ${item.after}`
                              : ''}
                          </p>
                        </li>
                      ))}
                    </ol>
                  )}
                </section>
              ))}

              <section className="gm-sheet-sec">
                <div className="gm-sheet-sec-head">
                  <span className="gm-sheet-badge is-own">+</span>
                  <div>
                    <h3>Your turn</h3>
                    <p>{chapter.yourTurn.cue.en}</p>
                  </div>
                </div>
                <div className="gm-sheet-ex" lang="de">
                  <span className="gm-sheet-ex-tag">Ex.</span>
                  <div className="gm-sheet-ex-lines">
                    <p><em>{chapter.yourTurn.example}</em></p>
                  </div>
                </div>
                <div className="gm-sheet-write-lines" aria-hidden="true">
                  <span />
                  <span />
                </div>
              </section>

              {includeAnswers && answerKeyRows.length > 0 && (
                <aside className="gm-sheet-key" lang="de">
                  <strong>Answer Key</strong>
                  {answerKeyRows.map((row) => (
                    <p key={row}>{row}</p>
                  ))}
                </aside>
              )}
            </div>
          </article>
        </div>
      </div>
    </div>
  )
}
