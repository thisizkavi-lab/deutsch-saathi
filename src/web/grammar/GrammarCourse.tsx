// German Essential Grammar UI (100 atomic chapters across 10 sections, A1 to C2).
// Exact artico-web DK Visual Notes + Irodori Paper Worksheet + Focus Theater + A4 PDF Preview.
// German (lang="de") is ALWAYS primary; English (en) and natural Kathmandu Nepali (ne) are supporting glosses.

import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { useLanguage } from '../Language'
import { SpotArtwork } from '../social-fluency/components/SpotArtwork'
import {
  getGrammarChapterMeta,
  getGrammarSectionMeta,
  GRAMMAR_CHAPTERS,
  GRAMMAR_SECTIONS,
} from './curriculum.js'
import { evaluateYourTurn, isTransformCorrect } from './evaluators'
import { useGrammarAudio, type UseGrammarAudioResult } from './grammarAudio'
import { loadGrammarState, saveGrammarState, type GrammarCourseState } from './grammarState'
import { getCachedGrammarChapter, loadGrammarChapter } from './sectionLoader'
import { GrammarFocusTheater } from './GrammarFocusTheater'
import { GrammarPdfPreviewModal } from './GrammarPdfPreviewModal'
import { AnnotatedGrammarText, ChapterRecapRows, GrammarRecapModal } from './GrammarRecapModal'
import { buildChapterToneLexicon } from './grammarAnnotator'
import { GRAMMAR_UI, normalizeGrammarLang } from './i18n/ui'
import type {
  AnnotatedPart,
  GrammarChapter,
  GrammarLang,
  GrammarPoint,
  HeroLine,
  WorksheetSection,
} from './types'
import './grammar.css'

export interface GrammarRoute {
  path: string
  page: string
  lesson?: string
  mode?: 'study' | 'practice'
}

function grammarHref(lessonId?: string, mode?: 'study' | 'practice'): string {
  if (!lessonId) return '#/grammar'
  return mode === 'practice' ? `#/grammar/${lessonId}?mode=practice` : `#/grammar/${lessonId}`
}

function partsToText(parts: AnnotatedPart[]): string {
  return parts.map((p) => p.text).join('').replace(/\s+/g, ' ').trim()
}

/* --- Minimal Studio Audio Trigger Icon Button --- */
function AudioIconButton({
  playing,
  loading,
  label,
  size = 'md',
  onClick,
}: {
  playing: boolean
  loading: boolean
  label: string
  size?: 'sm' | 'md'
  onClick: () => void
}) {
  const iconPx = size === 'sm' ? 13 : 15
  return (
    <button
      type="button"
      className={`gm-audio-btn is-${size}${playing ? ' is-playing' : ''}${loading ? ' is-loading' : ''}`}
      aria-label={label}
      aria-pressed={playing}
      title={label}
      onClick={onClick}
    >
      {playing ? (
        <svg viewBox="0 0 18 18" width={iconPx - 2} height={iconPx - 2} fill="currentColor" aria-hidden="true">
          <rect x="4" y="4" width="10" height="10" rx="2" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" width={iconPx} height={iconPx} fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M11 5 6 9H3v6h3l5 4V5Z" />
          <path d="M15.5 8.8a4.8 4.8 0 0 1 0 6.4" />
          <path d="M18.8 6a8.6 8.6 0 0 1 0 12" />
        </svg>
      )}
    </button>
  )
}

/* --- Minimal Distinct Person-Head Icons for Two-Speaker Dialogues --- */
function SpeakerHeadIcon({ speaker }: { speaker: 'A' | 'B' }) {
  const isA = speaker === 'A'
  return (
    <span
      className={`gm-spk-avatar ${isA ? 'is-a' : 'is-b'}`}
      role="img"
      aria-label={`Speaker ${speaker}`}
      title={`Speaker ${speaker}`}
    >
      {isA ? (
        <svg viewBox="0 0 20 20" width="14" height="14" fill="none" aria-hidden="true">
          <circle cx="10" cy="7" r="3.1" fill="currentColor" />
          <path d="M4.2 16.5c.6-2.9 2.9-4.5 5.8-4.5s5.2 1.6 5.8 4.5" fill="currentColor" />
        </svg>
      ) : (
        <svg viewBox="0 0 20 20" width="14" height="14" fill="none" aria-hidden="true">
          <circle cx="10" cy="7" r="2.9" stroke="currentColor" strokeWidth="1.75" />
          <path d="M4.5 16.2c.7-2.6 2.7-4.1 5.5-4.1s4.8 1.5 5.5 4.1" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        </svg>
      )}
    </span>
  )
}

/* --- Delicate DK-Style Curved SVG Micro-Arrow --- */
function CurvedArrowIcon({
  dir,
  pos = 'bottom',
}: {
  dir: 'left' | 'center' | 'right'
  pos?: 'top' | 'bottom'
}) {
  if (pos === 'top') {
    return (
      <svg className="gm-arrow-svg is-top" viewBox="0 0 22 18" width="20" height="16" fill="none" aria-hidden="true">
        <path d="M18 3C11 3 8 8 8 15" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
        <path d="M5 11.5L8 15.5L11.2 11.8" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  if (dir === 'left') {
    return (
      <svg className="gm-arrow-svg" viewBox="0 0 22 18" width="20" height="16" fill="none" aria-hidden="true">
        <path d="M19 15C11 15 8 10 8 3" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
        <path d="M5 6.5L8 2.5L11.2 6.2" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  if (dir === 'right') {
    return (
      <svg className="gm-arrow-svg" viewBox="0 0 22 18" width="20" height="16" fill="none" aria-hidden="true">
        <path d="M3 15C11 15 14 10 14 3" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
        <path d="M10.8 6.2L14 2.5L17 6.5" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  return (
    <svg className="gm-arrow-svg" viewBox="0 0 22 18" width="20" height="16" fill="none" aria-hidden="true">
      <path d="M18 15C11 15 9 10 9 3" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" />
      <path d="M6 6.5L9 2.5L12.2 6.2" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/* --- Semantic-Colored German Sentence --- */
function ColoredParts({ parts }: { parts: AnnotatedPart[] }) {
  return (
    <>
      {parts.map((part, idx) =>
        part.tone ? (
          <span key={idx} className={`gm-tone-${part.tone}`}>
            {part.text}
          </span>
        ) : (
          <React.Fragment key={idx}>{part.text}</React.Fragment>
        ),
      )}
    </>
  )
}

/* --- Giant German Hero Sentence with Curved Micro-Arrows & ALWAYS-Visible Gloss --- */
function HeroAnnotatedSentence({
  line,
  lang,
  cueId,
  audio,
  listenLabel,
  stopLabel,
}: {
  line: HeroLine
  lang: GrammarLang
  cueId: string
  audio: UseGrammarAudioResult
  listenLabel: string
  stopLabel: string
}) {
  const hasTop = line.parts.some((p) => p.arrow && p.pos === 'top')
  const hasBottom = line.parts.some((p) => p.arrow && p.pos !== 'top')
  const lineRef = useRef<HTMLParagraphElement | null>(null)
  const spokenText = useMemo(() => partsToText(line.parts), [line.parts])
  const gloss = line.gloss?.[lang] || line.gloss?.en || null
  const isPlaying = audio.activeCueId === cueId && audio.activeDialogueGroup === null
  const isLoading = audio.loadingCueId === cueId

  useLayoutEffect(() => {
    const el = lineRef.current
    if (!el) return undefined
    const clamp = () => {
      const card = el.closest('.gm-dk-main') as HTMLElement | null
      if (!card) return
      const cardRect = card.getBoundingClientRect()
      const pad = 14
      const minX = cardRect.left + pad
      const maxX = cardRect.right - pad
      const callouts = el.querySelectorAll<HTMLElement>('.gm-callout')
      callouts.forEach((node) => {
        node.style.setProperty('--gm-shift-x', '0px')
        const rect = node.getBoundingClientRect()
        let shift = 0
        if (rect.left < minX) {
          shift = Math.ceil(minX - rect.left)
        } else if (rect.right > maxX) {
          shift = -Math.ceil(rect.right - maxX)
        }
        if (shift !== 0) {
          node.style.setProperty('--gm-shift-x', `${shift}px`)
        }
      })
    }
    clamp()
    window.addEventListener('resize', clamp)
    return () => window.removeEventListener('resize', clamp)
  }, [line, lang])

  return (
    <div className={`gm-hero-block${isPlaying ? ' is-speaking' : ''}`}>
      <div className="gm-hero-row has-audio">
        <div
          className={
            'gm-hero-audio-slot' +
            (hasTop ? ' has-top-arrow' : '') +
            (hasBottom ? ' has-bottom-arrow' : '')
          }
        >
          <AudioIconButton
            playing={isPlaying}
            loading={isLoading}
            label={isPlaying ? stopLabel : listenLabel}
            size="md"
            onClick={() => audio.playText(cueId, spokenText)}
          />
        </div>
        <p
          ref={lineRef}
          lang="de"
          className={
            'gm-hero-line' +
            (hasTop ? ' has-top-arrow' : '') +
            (hasBottom ? ' has-bottom-arrow' : '')
          }
        >
          {line.parts.map((part, idx) => {
            if (!part.arrow) {
              return part.tone ? (
                <span key={idx} className={`gm-tone-${part.tone}`}>
                  {part.text}
                </span>
              ) : (
                <React.Fragment key={idx}>{part.text}</React.Fragment>
              )
            }
            const arrowText = part.arrow[lang] || part.arrow.en
            const dir = part.align ?? 'right'
            const pos = part.pos ?? 'bottom'
            return (
              <span
                key={idx}
                className={`gm-annotated-tok gm-tone-${part.tone ?? 'a'}`}
              >
                {part.text}
                <span className={`gm-callout is-${pos} is-${dir}`} lang={lang} aria-label={arrowText}>
                  {pos === 'top' ? (
                    <>
                      <CurvedArrowIcon dir="center" pos="top" />
                      <span className="gm-callout-text">{arrowText}</span>
                    </>
                  ) : dir === 'left' ? (
                    <>
                      <span className="gm-callout-text">{arrowText}</span>
                      <CurvedArrowIcon dir="right" pos="bottom" />
                    </>
                  ) : (
                    <>
                      <CurvedArrowIcon dir="left" pos="bottom" />
                      <span className="gm-callout-text">{arrowText}</span>
                    </>
                  )}
                </span>
              </span>
            )
          })}
        </p>
      </div>
      {gloss && <p className="gm-hero-gloss is-indented" lang={lang}>{gloss}</p>}
    </div>
  )
}

/* --- DK-Visual + Irodori Atomic Study Card (1 Single Idea Per Card) --- */
function GrammarPointCard({
  chapterNumber,
  point,
  lexicon,
  lang,
  audio,
}: {
  chapterNumber: number
  point: GrammarPoint
  lexicon: ReturnType<typeof buildChapterToneLexicon>
  lang: GrammarLang
  audio: UseGrammarAudioResult
}) {
  const ui = GRAMMAR_UI[lang]
  const explainText = point.explain[lang] || point.explain.en
  const memoText = point.memo ? (point.memo[lang] || point.memo.en) : null
  const buildCaption = point.build?.caption ? (point.build.caption[lang] || point.build.caption.en) : undefined
  const dialogueGroup = `p${point.number}-d`
  const dialoguePlaying = audio.activeDialogueGroup === dialogueGroup
  const dialogueLoading = audio.loadingCueId === dialogueGroup
  const dialogueTurns = useMemo(
    () =>
      point.dialogue.map((line, idx) => ({
        cueId: `p${point.number}-d${idx}`,
        text: partsToText(line.parts),
      })),
    [point.number, point.dialogue],
  )
  const artTone = point.sceneTone ?? (point.number === 2 ? 'b' : 'a')

  return (
    <section className="gm-dk-unit" aria-label={`Point ${point.number}: ${point.title.de}`}>
      <article className="gm-dk-main">
        <div className="gm-dk-head">
          <span className="gm-num-badge" aria-hidden="true">{point.number}</span>
          <div className="gm-head-title-wrap">
            <h2 lang="de">{point.title.de}</h2>
            <span className="gm-head-sub" lang={lang}>{point.title[lang] || point.title.en}</span>
          </div>
        </div>

        <div className={`gm-dk-body${point.scene ? ' has-art' : ''}`}>
          <div className="gm-dk-core">
            <p className="gm-dk-explain" lang={lang}>{explainText}</p>

            <div className="gm-heroes-stack">
              {point.heroes.map((hero, idx) => (
                <HeroAnnotatedSentence
                  key={idx}
                  line={hero}
                  lang={lang}
                  cueId={`p${point.number}-h${idx}`}
                  audio={audio}
                  listenLabel={ui.listenLine}
                  stopLabel={ui.stopAudio}
                />
              ))}
            </div>
          </div>

          {point.scene && (
            <div className={`gm-dk-art is-tone-${artTone}`}>
              <SpotArtwork scene={point.scene} framing="spot" seed={chapterNumber * 7 + point.number} />
            </div>
          )}
        </div>

        {point.build && (
          <div className="gm-build-wrap">
            {buildCaption && <p className="gm-build-cap" lang={lang}>{buildCaption}</p>}
            <div className="gm-build-scroll">
              <table className="gm-build-table">
                <thead>
                  <tr>
                    {point.build.headers.map((h, i) => (
                      <th
                        key={i}
                        scope="col"
                        className={h.tone ? `is-col-${h.tone}` : ''}
                      >
                        {h.label[lang] || h.label.en}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody lang="de">
                  {point.build.rows.map((row, ri) => (
                    <tr key={ri}>
                      {row.map((cell, ci) => (
                        <td
                          key={ci}
                          className={cell.tone ? `gm-tone-${cell.tone} is-bold` : ''}
                        >
                          {cell.text}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {memoText && (
          <aside className="gm-pin-memo" aria-label="Note" lang={lang}>
            {memoText.split('\n').map((para, idx) => (
              <p key={idx} className="gm-memo-para">
                {idx === 0 && <strong className="gm-note-label">{ui.notePrefix}</strong>}
                <AnnotatedGrammarText text={para} lexicon={lexicon} mode="note" />
              </p>
            ))}
          </aside>
        )}
      </article>

      <div className="gm-dk-connector" aria-hidden="true" />
      <div className="gm-dk-more">
        {point.moreExamples && point.moreExamples.length > 0 && (
          <div className="gm-more-block">
            <span className="gm-more-label">{ui.moreExamples}</span>
            <ul className="gm-more-grid">
              {point.moreExamples.map((ex, idx) => {
                const cueId = `p${point.number}-m${idx}`
                const spokenText = partsToText(ex.parts)
                const playing = audio.activeCueId === cueId && audio.activeDialogueGroup === null
                const loading = audio.loadingCueId === cueId
                const gloss = ex.gloss?.[lang] || ex.gloss?.en || null
                return (
                  <li key={idx} className={`gm-more-item${playing ? ' is-speaking' : ''}`}>
                    <AudioIconButton
                      playing={playing}
                      loading={loading}
                      label={playing ? ui.stopAudio : ui.listenLine}
                      size="sm"
                      onClick={() => audio.playText(cueId, spokenText)}
                    />
                    <div className="gm-more-copy">
                      <span className="gm-more-en" lang="de">
                        <ColoredParts parts={ex.parts} />
                      </span>
                      {gloss && <span className="gm-gloss-line" lang={lang}>{gloss}</span>}
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        )}

        <div className="gm-dialogue" aria-label={ui.inTalk}>
          <div className="gm-dialogue-head">
            <span className="gm-ex-tag">{ui.inTalk}</span>
            <button
              type="button"
              className={`gm-play-exchange-btn${dialoguePlaying ? ' is-playing' : ''}${dialogueLoading ? ' is-loading' : ''}`}
              aria-pressed={dialoguePlaying}
              onClick={() => audio.playDialogue(point.number, dialogueTurns)}
            >
              {dialoguePlaying ? (
                <svg viewBox="0 0 18 18" width="11" height="11" fill="currentColor" aria-hidden="true">
                  <rect x="4" y="4" width="10" height="10" rx="2" />
                </svg>
              ) : (
                <svg viewBox="0 0 20 20" width="13" height="13" fill="currentColor" aria-hidden="true">
                  <path d="M6.5 4.8v10.4L15.4 10 6.5 4.8Z" />
                </svg>
              )}
              <span>{dialoguePlaying ? ui.stopAudio : ui.playExchange}</span>
            </button>
          </div>

          <div className="gm-dialogue-lines">
            {point.dialogue.map((line, idx) => {
              const turnCueId = `p${point.number}-d${idx}`
              const spokenText = partsToText(line.parts)
              const turnSpeaking = audio.activeCueId === turnCueId
              const turnSoloPlaying = turnSpeaking && audio.activeDialogueGroup === null
              const turnLoading = audio.loadingCueId === turnCueId
              const gloss = line.gloss?.[lang] || line.gloss?.en || null
              return (
                <div key={idx} className={`gm-d-line${turnSpeaking ? ' is-speaking' : ''}`}>
                  <SpeakerHeadIcon speaker={line.speaker} />
                  <div className="gm-d-copy">
                    <span className="gm-d-en" lang="de">
                      <ColoredParts parts={line.parts} />
                    </span>
                    {gloss && <span className="gm-gloss-line" lang={lang}>{gloss}</span>}
                  </div>
                  <AudioIconButton
                    playing={turnSoloPlaying}
                    loading={turnLoading}
                    label={turnSoloPlaying ? ui.stopAudio : ui.listenLine}
                    size="sm"
                    onClick={() => audio.playText(turnCueId, spokenText)}
                  />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

/* --- Authentic Irodori Worksheet Section (Ex. + Inline Slash-Choice OR Arrow-Transform) --- */
function WorksheetSectionBlock({
  section,
  lang,
  exBadge,
  slashPicks,
  transformInputs,
  showAnswers,
  onPickSlash,
  onChangeTransform,
}: {
  section: WorksheetSection
  lang: GrammarLang
  exBadge: string
  slashPicks: Record<string, string>
  transformInputs: Record<string, string>
  showAnswers: boolean
  onPickSlash: (itemId: string, option: string) => void
  onChangeTransform: (itemId: string, val: string) => void
}) {
  return (
    <section className="gm-ws-section">
      <div className="gm-ws-head">
        <span className="gm-num-badge" aria-hidden="true">{section.pointNumber}</span>
        <div>
          <h2 lang={lang}>{section.heading[lang] || section.heading.en}</h2>
          <p className="gm-ws-inst" lang={lang}>{section.instruction[lang] || section.instruction.en}</p>
        </div>
      </div>

      <div className="gm-ws-ex" aria-label="Solved example">
        <span className="gm-ws-ex-badge">{exBadge}</span>
        <div className="gm-ws-ex-body" lang="de">
          {section.example.kind === 'slash' ? (
            <>
              {section.example.speakerA && (
                <p className="gm-ws-line">
                  <SpeakerHeadIcon speaker="A" /> <span>{section.example.speakerA}</span>
                </p>
              )}
              <p className="gm-ws-line">
                {section.example.speakerA && <SpeakerHeadIcon speaker="B" />}
                <span>
                  {section.example.before}{' '}
                  <span className="gm-paren">
                    ({' '}
                    {section.example.options.map((opt, oi) => (
                      <React.Fragment key={opt}>
                        {oi > 0 && <span className="gm-slash"> / </span>}
                        <span className={opt === section.example.circled ? 'gm-circled-ex' : ''}>
                          {opt}
                        </span>
                      </React.Fragment>
                    ))}{' '}
                    )
                  </span>{' '}
                  {section.example.after}
                </span>
              </p>
            </>
          ) : (
            <p className="gm-ws-line">
              <span>
                {section.example.before ? `${section.example.before} ` : ''}
                <span className="gm-cue-word">{section.example.cue}</span>
                <span className="gm-arrow"> -&gt; </span>
                <span className="gm-paren">
                  ( <span className="gm-solved-grey">{section.example.answer}</span> )
                </span>
                {section.example.after ? ` ${section.example.after}` : ''}
              </span>
            </p>
          )}
        </div>
      </div>

      {section.kind === 'slash' && section.slashItems && (
        <ol className="gm-ws-ol" lang="de">
          {section.slashItems.map((item) => {
            const picked = slashPicks[item.id] ?? ''
            return (
              <li key={item.id} className="gm-ws-li">
                {item.speakerA && (
                  <p className="gm-ws-line">
                    <SpeakerHeadIcon speaker="A" /> <span>{item.speakerA}</span>
                  </p>
                )}
                <p className="gm-ws-line">
                  {item.speakerA && <SpeakerHeadIcon speaker="B" />}
                  <span>
                    {item.before}{' '}
                    <span className="gm-paren" role="group" aria-label="Choose one option">
                      ({' '}
                      {item.options.map((opt, oi) => {
                        const isPicked = picked === opt
                        const isRight = opt === item.correct
                        const showKey = showAnswers && isRight
                        const cls =
                          'gm-inline-opt' +
                          (isPicked && isRight ? ' is-right' : '') +
                          (isPicked && !isRight ? ' is-wrong' : '') +
                          (!isPicked && showKey ? ' is-key' : '')
                        return (
                          <React.Fragment key={opt}>
                            {oi > 0 && <span className="gm-slash"> / </span>}
                            <button
                              type="button"
                              className={cls}
                              aria-pressed={isPicked}
                              onClick={() => onPickSlash(item.id, opt)}
                            >
                              {opt}
                            </button>
                          </React.Fragment>
                        )
                      })}{' '}
                      )
                    </span>{' '}
                    {item.after}
                  </span>
                </p>
              </li>
            )
          })}
        </ol>
      )}

      {section.kind === 'transform' && section.transformItems && (
        <ol className="gm-ws-ol" lang="de">
          {section.transformItems.map((item) => {
            const val = transformInputs[item.id] ?? ''
            const ok = isTransformCorrect(val, item.accepted)
            const hasInput = val.trim().length > 0
            return (
              <li key={item.id} className="gm-ws-li">
                <div className="gm-tf-row">
                  {item.before && <span className="gm-tf-before">{item.before}</span>}
                  <span className="gm-cue-word">{item.cue}</span>
                  <span className="gm-arrow" aria-hidden="true">-&gt;</span>
                  <span className="gm-tf-paren">
                    (
                    <input
                      type="text"
                      className={`gm-tf-input${ok ? ' is-right' : hasInput ? ' is-filled' : ''}`}
                      value={val}
                      aria-label={`Transform ${item.cue}`}
                      placeholder={showAnswers ? item.displayAnswer : ''}
                      onChange={(e) => onChangeTransform(item.id, e.target.value)}
                    />
                    )
                  </span>
                  {item.after && <span className="gm-tf-after">{item.after}</span>}
                  {ok && (
                    <span className="gm-tf-ok" aria-label="Correct">
                      <svg viewBox="0 0 18 18" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M4 9.5 7.4 12.8 14 5.8" />
                      </svg>
                    </span>
                  )}
                  {showAnswers && !ok && (
                    <span className="gm-tf-reveal">{item.displayAnswer}</span>
                  )}
                </div>
              </li>
            )
          })}
        </ol>
      )}
    </section>
  )
}

const GRAMMAR_SECTION_SESSION_KEY = 'german.grammar.section.v1'
const GRAMMAR_SEARCH_SESSION_KEY = 'german.grammar.search.v1'

function readSessionSection(): number {
  if (typeof window === 'undefined') return 1
  try {
    const raw = Number(window.sessionStorage.getItem(GRAMMAR_SECTION_SESSION_KEY))
    if (GRAMMAR_SECTIONS.some((s) => s.id === raw)) return raw
  } catch {
    // ignore storage failures
  }
  return 1
}

function writeSessionSection(sectionId: number) {
  if (typeof window === 'undefined') return
  try {
    window.sessionStorage.setItem(GRAMMAR_SECTION_SESSION_KEY, String(sectionId))
  } catch {
    // ignore
  }
}

function readSessionSearch(): string {
  if (typeof window === 'undefined') return ''
  try {
    return window.sessionStorage.getItem(GRAMMAR_SEARCH_SESSION_KEY) ?? ''
  } catch {
    return ''
  }
}

function writeSessionSearch(val: string) {
  if (typeof window === 'undefined') return
  try {
    if (val) window.sessionStorage.setItem(GRAMMAR_SEARCH_SESSION_KEY, val)
    else window.sessionStorage.removeItem(GRAMMAR_SEARCH_SESSION_KEY)
  } catch {
    // ignore
  }
}

function revealPickerOption(panel: HTMLElement | null, option: Element | null) {
  if (!option || !panel || !panel.contains(option)) return
  const optEl = option as HTMLElement
  if (optEl.offsetTop < panel.scrollTop) panel.scrollTop = optEl.offsetTop
  const bottom = optEl.offsetTop + optEl.offsetHeight
  if (bottom > panel.scrollTop + panel.clientHeight) {
    panel.scrollTop = bottom - panel.clientHeight
  }
}

function GrammarSectionPicker({
  sectionId,
  lang,
  onSelect,
}: {
  sectionId: number
  lang: GrammarLang
  onSelect: (nextId: number) => void
}) {
  const ui = GRAMMAR_UI[lang]
  const current = GRAMMAR_SECTIONS.find((s) => s.id === sectionId) ?? GRAMMAR_SECTIONS[0]
  const currentIndex = GRAMMAR_SECTIONS.indexOf(current)
  const [active, setActive] = useState(-1)
  const opened = active >= 0
  const pickerRef = useRef<HTMLDivElement | null>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const listRef = useRef<HTMLDivElement | null>(null)
  const listId = 'gm-section-listbox'

  const secSupport = (sec: (typeof GRAMMAR_SECTIONS)[number]) =>
    lang === 'ne' ? sec.neTitle : sec.enTitle

  useLayoutEffect(() => {
    if (!opened) return undefined
    const viewport = pickerRef.current?.closest('main') as HTMLElement | null
    const visualViewport = window.visualViewport
    const position = () => {
      const panel = listRef.current
      const bar = pickerRef.current?.parentElement?.getBoundingClientRect()
      if (!panel || !bar) return
      const frame = viewport?.getBoundingClientRect()
      const visibleTop = visualViewport?.offsetTop ?? 0
      const visibleBottom = visibleTop + (visualViewport?.height ?? window.innerHeight)
      const above = bar.top - Math.max(visibleTop, frame?.top ?? 0) - 8
      const below = Math.min(visibleBottom, frame?.bottom ?? visibleBottom) - bar.bottom - 8
      const up = below < 320 && above > below
      const side = up ? 'above' : 'below'
      const maxHeight = `${Math.max(120, Math.floor(up ? above : below))}px`
      if (panel.dataset.side === side && panel.style.maxHeight === maxHeight) return
      panel.dataset.side = side
      panel.style.maxHeight = maxHeight
      revealPickerOption(panel, document.activeElement)
    }
    position()
    const closeOutside = (event: PointerEvent) => {
      if (!pickerRef.current?.contains(event.target as Node)) setActive(-1)
    }
    const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(position) : null
    if (viewport) observer?.observe(viewport)
    if (pickerRef.current?.parentElement) observer?.observe(pickerRef.current.parentElement)
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('scroll', position, true)
    window.addEventListener('resize', position)
    visualViewport?.addEventListener('resize', position)
    return () => {
      observer?.disconnect()
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('scroll', position, true)
      window.removeEventListener('resize', position)
      visualViewport?.removeEventListener('resize', position)
    }
  }, [opened])

  useLayoutEffect(() => {
    if (!opened) return
    const panel = listRef.current
    const option = panel?.children[active] as HTMLElement | undefined
    option?.focus({ preventScroll: true })
    revealPickerOption(panel, option ?? null)
  }, [active, opened])

  const close = () => {
    setActive(-1)
    triggerRef.current?.focus({ preventScroll: true })
  }

  const choose = (nextId: number) => {
    close()
    onSelect(nextId)
  }

  const handleKeys = (event: React.KeyboardEvent) => {
    const last = GRAMMAR_SECTIONS.length - 1
    if (event.key === 'Escape' && opened) close()
    else if (event.key === 'Home') setActive(0)
    else if (event.key === 'End') setActive(last)
    else if (event.key === 'ArrowDown') setActive(opened ? Math.min(active + 1, last) : currentIndex)
    else if (event.key === 'ArrowUp') setActive(opened ? Math.max(active - 1, 0) : currentIndex)
    else return
    event.preventDefault()
  }

  return (
    <div
      className="gm-picker"
      ref={pickerRef}
      onKeyDown={handleKeys}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setActive(-1)
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        className="gm-unit-trigger"
        aria-haspopup="listbox"
        aria-controls={opened ? listId : undefined}
        aria-expanded={opened}
        onClick={() => (opened ? close() : setActive(currentIndex))}
      >
        <span className="gm-part-art" aria-hidden="true">
          <SpotArtwork scene={current.thumbScene} framing="spot" seed={current.id * 11} />
        </span>
        <span className="gm-part-caption">
          <span className="gm-part-badge">{ui.sectionLabel(String(current.id).padStart(2, '0'))}</span>
          <strong lang="de">{current.deTitle}</strong>
        </span>
        <svg className="gm-unit-chevron" viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5.5 7.5 10 12l4.5-4.5" />
        </svg>
      </button>

      {opened && (
        <div ref={listRef} className="gm-unit-list" role="listbox" aria-label="Grammar sections" id={listId}>
          {GRAMMAR_SECTIONS.map((sec, idx) => {
            const selected = sec.id === current.id
            const rangeText = ui.rangeLabel(
              String(sec.rangeStart).padStart(3, '0'),
              String(sec.rangeEnd).padStart(3, '0'),
            )
            return (
              <button
                key={sec.id}
                role="option"
                type="button"
                tabIndex={idx === active ? 0 : -1}
                aria-selected={selected}
                onClick={() => choose(sec.id)}
              >
                <span className="gm-part-art" aria-hidden="true">
                  <SpotArtwork scene={sec.thumbScene} framing="spot" seed={sec.id * 11} />
                </span>
                <span className="gm-option-caption">
                  <small>{ui.sectionLabel(String(sec.id).padStart(2, '0'))} · {secSupport(sec)}</small>
                  <strong lang="de">{sec.deTitle}</strong>
                </span>
                <span className="gm-unit-range">{rangeText}</span>
                <span className="gm-option-check" aria-hidden="true">
                  {selected && (
                    <svg viewBox="0 0 18 18" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 9.5 7.4 12.8 14 5.8" />
                    </svg>
                  )}
                </span>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}

/* --- Unified German Essential Grammar Hub (10 Sections, 100 Chapters) --- */
function GrammarHub({
  state,
  lang,
}: {
  state: GrammarCourseState
  lang: GrammarLang
}) {
  const ui = GRAMMAR_UI[lang]
  const [selectedSection, setSelectedSection] = useState<number>(readSessionSection)
  const [query, setQuery] = useState<string>(readSessionSearch)
  const completedSet = useMemo(() => new Set(state.completedLessons), [state.completedLessons])

  const startedSet = useMemo(() => {
    const ids = new Set<string>()
    for (const key of Object.keys(state.slashPicks)) {
      const m = key.match(/^(\d{3})-/)
      if (m) ids.add(m[1])
    }
    for (const key of Object.keys(state.transformInputs)) {
      const m = key.match(/^(\d{3})-/)
      if (m && state.transformInputs[key]?.trim()) ids.add(m[1])
    }
    for (const key of Object.keys(state.ownDrafts)) {
      const m = key.match(/^(\d{3})-/)
      if (m && state.ownDrafts[key]?.trim()) ids.add(m[1])
    }
    return ids
  }, [state.slashPicks, state.transformInputs, state.ownDrafts])

  useEffect(() => {
    writeSessionSection(selectedSection)
  }, [selectedSection])

  useEffect(() => {
    writeSessionSearch(query)
  }, [query])

  const trimmedQuery = query.trim().toLowerCase()
  const chapterNumberQuery = /^\d+$/.test(trimmedQuery) ? Number(trimmedQuery) : null

  const queryTokens = useMemo(
    () =>
      trimmedQuery
        .replace(/[\/,]+/g, ' ')
        .split(/\s+/)
        .filter((tok) => tok && tok !== 'vs' && tok !== 'vs.'),
    [trimmedQuery],
  )

  const currentSection = useMemo(
    () => GRAMMAR_SECTIONS.find((s) => s.id === selectedSection) ?? GRAMMAR_SECTIONS[0],
    [selectedSection],
  )

  const currentSectionChapters = useMemo(
    () => GRAMMAR_CHAPTERS.filter((ch) => ch.sectionId === currentSection.id),
    [currentSection.id],
  )

  const searchGroups = useMemo(() => {
    if (!trimmedQuery) return []
    return GRAMMAR_SECTIONS.map((sec) => {
      const secHay = `${sec.id} section ${String(sec.id).padStart(2, '0')} ${sec.deTitle} ${sec.enTitle} ${sec.neTitle} ${sec.enSubtitle} ${sec.neSubtitle}`.toLowerCase()
      const secMatch = queryTokens.length > 0 && queryTokens.every((tok) => secHay.includes(tok))
      const items = GRAMMAR_CHAPTERS.filter((ch) => {
        if (ch.sectionId !== sec.id) return false
        if (chapterNumberQuery !== null) return ch.number === chapterNumberQuery
        if (secMatch) return true
        const hay = `${ch.id} ${ch.number} ${ch.cefr} ${ch.searchTerms ?? ''} ${ch.deTitle} ${ch.enTitle} ${ch.neTitle} ${ch.patternPreview}`.toLowerCase()
        return queryTokens.every((tok) => hay.includes(tok))
      })
      return { section: sec, items }
    }).filter((g) => g.items.length > 0)
  }, [trimmedQuery, chapterNumberQuery, queryTokens])

  const completedCount = useMemo(
    () => GRAMMAR_CHAPTERS.filter((ch) => completedSet.has(ch.id)).length,
    [completedSet],
  )

  const renderChapterRows = (items: typeof GRAMMAR_CHAPTERS) => (
    <div className="gm-chapters-card" role="list">
      {items.map((lesson) => {
        const isDone = completedSet.has(lesson.id)
        const isStarted = !isDone && startedSet.has(lesson.id)
        const supportTitle = lang === 'ne' ? lesson.neTitle : lesson.enTitle
        return (
          <a
            key={lesson.id}
            role="listitem"
            href={grammarHref(lesson.id, 'study')}
            className={`gm-chapter-row${isDone ? ' is-completed' : ''}`}
          >
            <span className="gm-row-num">
              {isDone ? (
                <svg viewBox="0 0 18 18" width="15" height="15" fill="none" aria-label="Completed">
                  <path d="M4 9.5 7.4 12.8 14 5.8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                lesson.id
              )}
            </span>
            <span className="gm-row-title">
              <span className="gm-row-main" lang="de">{lesson.deTitle}</span>
              <small className="gm-row-snippet" lang={lang}>{supportTitle}</small>
            </span>
            <span className="gm-row-cefr">{lesson.cefr}</span>
            {isStarted && (
              <span className="gm-row-progress-dot" aria-label="In progress" title="In progress" />
            )}
            <span className="gm-row-arrow" aria-hidden="true" />
          </a>
        )
      })}
    </div>
  )

  const currentSecSupport = lang === 'ne' ? currentSection.neSubtitle : currentSection.enSubtitle
  const currentRangeText = ui.rangeLabel(
    String(currentSection.rangeStart).padStart(3, '0'),
    String(currentSection.rangeEnd).padStart(3, '0'),
  )

  return (
    <div className="gm-hub-map">
      <div className="gm-map-header">
        <header className="gm-map-heading">
          <div className="gm-hub-title-row">
            <h1 lang="de">{ui.essentialGrammar}</h1>
            {completedCount > 0 && (
              <span className="gm-hub-progress" aria-label={ui.doneCount(completedCount, GRAMMAR_CHAPTERS.length)}>
                {ui.doneCount(completedCount, GRAMMAR_CHAPTERS.length)}
              </span>
            )}
          </div>
          <p className="gm-hub-lead" lang={lang}>{ui.hubLead}</p>
        </header>

        <div className="gm-map-find">
          <label className="gm-map-search">
            <svg className="gm-map-search-icon" viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="9" cy="9" r="5.5" />
              <path d="M13.5 13.5 17 17" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={ui.searchPlaceholder}
              aria-label={ui.searchAria}
            />
          </label>
        </div>
      </div>

      {trimmedQuery ? (
        <div className="gm-search-results">
          {searchGroups.length === 0 ? (
            <div className="gm-empty-state">
              <p>{ui.noMatches(query.trim())}</p>
              <div className="gm-empty-actions">
                <button
                  type="button"
                  className="gm-tool-btn"
                  onClick={() => setQuery('')}
                >
                  {ui.showAllChapters}
                </button>
              </div>
            </div>
          ) : (
            searchGroups.map(({ section, items }) => (
              <section key={section.id} className="gm-result-group" aria-label={section.deTitle}>
                <h2>
                  <span>{ui.sectionLabel(String(section.id).padStart(2, '0'))}</span>
                  <span lang="de">{section.deTitle}</span>
                </h2>
                {renderChapterRows(items)}
              </section>
            ))
          )}
        </div>
      ) : (
        <section className="gm-unit-section" aria-label={currentSection.deTitle}>
          <div className="gm-unit-bar">
            <GrammarSectionPicker
              sectionId={currentSection.id}
              lang={lang}
              onSelect={setSelectedSection}
            />
            <span className="gm-unit-range">{currentRangeText}</span>
          </div>
          <p className="gm-unit-subtitle" lang={lang}>{currentSecSupport}</p>
          {renderChapterRows(currentSectionChapters)}
        </section>
      )}
    </div>
  )
}

export default function GrammarCourse({ route }: { route: GrammarRoute }) {
  const { activeLanguage } = useLanguage()
  const lang = normalizeGrammarLang(activeLanguage)
  const ui = GRAMMAR_UI[lang]

  const [state, setState] = useState<GrammarCourseState>(loadGrammarState)
  const [focusOpen, setFocusOpen] = useState(false)
  const [focusIdx, setFocusIdx] = useState(0)
  const [showAnswers, setShowAnswers] = useState(false)
  const [pdfOpen, setPdfOpen] = useState(false)
  const [recapModal, setRecapModal] = useState<'notes' | 'complete' | null>(null)

  const chapterMeta = getGrammarChapterMeta(route.lesson)
  const [lesson, setLesson] = useState<GrammarChapter | null>(() =>
    getCachedGrammarChapter(route.lesson),
  )
  const [loadErr, setLoadErr] = useState<string | null>(null)

  const audio = useGrammarAudio(chapterMeta?.id)

  const updateState = useCallback((updater: (prev: GrammarCourseState) => GrammarCourseState) => {
    setState((prev) => {
      const next = updater(prev)
      saveGrammarState(next)
      return next
    })
  }, [])

  const mode: 'study' | 'practice' = route.mode === 'practice' ? 'practice' : 'study'

  useEffect(() => {
    setFocusOpen(false)
    setFocusIdx(0)
    setShowAnswers(false)
    setPdfOpen(false)
    setRecapModal(null)
    audio.stop()
  }, [chapterMeta?.id, mode, audio.stop])

  useEffect(() => {
    if (!chapterMeta) {
      setLesson(null)
      setLoadErr(null)
      return undefined
    }
    writeSessionSection(chapterMeta.sectionId)
    const cached = getCachedGrammarChapter(chapterMeta.id)
    if (cached) {
      setLesson(cached)
      setLoadErr(null)
    }
    let active = true
    loadGrammarChapter(chapterMeta.id)
      .then((loaded) => {
        if (!active) return
        setLesson(loaded)
        setLoadErr(loaded ? null : ui.loadError)
      })
      .catch(() => {
        if (!active) return
        setLoadErr(ui.loadError)
      })
    return () => {
      active = false
    }
  }, [chapterMeta?.id, ui.loadError])

  const handleFocusIndexChange = useCallback(
    (next: number) => {
      audio.stop()
      setFocusIdx(next)
    },
    [audio],
  )

  const handleCloseFocus = useCallback(() => {
    audio.stop()
    setFocusOpen(false)
  }, [audio])

  if (!chapterMeta) {
    return (
      <div className="aw-page gm-page" lang={lang}>
        <GrammarHub state={state} lang={lang} />
      </div>
    )
  }

  if (!lesson || lesson.id !== chapterMeta.id) {
    return (
      <div className="aw-page gm-page" lang={lang}>
        <div className="gm-shell">
          <div className="gm-sticky-bar">
            <a href={grammarHref()} className="gm-back-btn">
              <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12.5 5 7.5 10l5 5" />
              </svg>
              <span lang="de">{ui.essentialGrammar}</span>
            </a>
            <span className="gm-loading-code">{ui.chapterLabel(chapterMeta.id)}</span>
            <span />
          </div>
          <div className="gm-dk-main gm-loading-card">
            <h1 lang="de">{chapterMeta.deTitle}</h1>
            <p className="gm-dk-explain">{loadErr ?? ui.loadingChapter}</p>
          </div>
        </div>
      </div>
    )
  }

  const sectionMeta = getGrammarSectionMeta(lesson.sectionId)
  const displaySubtitle = lang === 'ne' ? lesson.neSubtitle : lesson.enSubtitle
  const colorKeyA = lesson.colorKey.aLabel[lang] || lesson.colorKey.aLabel.en
  const colorKeyB = lesson.colorKey.bLabel[lang] || lesson.colorKey.bLabel.en

  const lessonIndex = GRAMMAR_CHAPTERS.findIndex((l) => l.id === lesson.id)
  const prevLesson = lessonIndex > 0 ? GRAMMAR_CHAPTERS[lessonIndex - 1] : null
  const nextLesson =
    lessonIndex >= 0 && lessonIndex < GRAMMAR_CHAPTERS.length - 1
      ? GRAMMAR_CHAPTERS[lessonIndex + 1]
      : null

  const isCompleted = state.completedLessons.includes(lesson.id)
  const ownVal = state.ownDrafts[lesson.yourTurn.id] ?? ''
  const ownFeedback = evaluateYourTurn(lesson.yourTurn.checkRule, ownVal, {
    lang,
    minWordsMessage: ui.yourTurnMinWords(lesson.yourTurn.checkRule.minWords ?? 4),
    defaultSuccess: ui.yourTurnDefaultSuccess,
  })

  const handlePickSlash = (itemId: string, option: string) => {
    updateState((prev) => ({
      ...prev,
      slashPicks: { ...prev.slashPicks, [itemId]: option },
    }))
  }

  const handleChangeTransform = (itemId: string, val: string) => {
    updateState((prev) => ({
      ...prev,
      transformInputs: { ...prev.transformInputs, [itemId]: val },
    }))
  }

  const handleChangeOwn = (val: string) => {
    updateState((prev) => ({
      ...prev,
      ownDrafts: { ...prev.ownDrafts, [lesson.yourTurn.id]: val },
    }))
  }

  const handleResetWorksheet = () => {
    updateState((prev) => {
      const slashPicks = { ...prev.slashPicks }
      const transformInputs = { ...prev.transformInputs }
      for (const sec of lesson.worksheetSections) {
        for (const s of sec.slashItems ?? []) delete slashPicks[s.id]
        for (const t of sec.transformItems ?? []) delete transformInputs[t.id]
      }
      return { ...prev, slashPicks, transformInputs }
    })
    setShowAnswers(false)
  }

  const handleToggleComplete = () => {
    const wasCompleted = state.completedLessons.includes(lesson.id)
    updateState((prev) => {
      const exists = prev.completedLessons.includes(lesson.id)
      return {
        ...prev,
        completedLessons: exists
          ? prev.completedLessons.filter((id) => id !== lesson.id)
          : [...prev.completedLessons, lesson.id],
      }
    })
    if (!wasCompleted) {
      setRecapModal('complete')
    }
  }

  const handleRecapNavigate = (href: string) => {
    audio.stop()
    setRecapModal(null)
    setFocusOpen(false)
    window.location.hash = href.replace(/^#/, '')
  }

  const chapterLexicon = buildChapterToneLexicon(lesson)

  const studyCards: React.ReactNode[] = lesson.points.map((point) => (
    <GrammarPointCard
      key={`${lesson.id}-p${point.number}`}
      chapterNumber={lesson.number}
      point={point}
      lexicon={chapterLexicon}
      lang={lang}
      audio={audio}
    />
  ))

  const focusRecapSlide: React.ReactNode = (
    <div key={`${lesson.id}-recap`} className="gm-dk-main gm-focus-recap">
      <span className="gm-recap-pill">{ui.recapPillReview(lesson.id)}</span>
      <h2 className="gm-recap-heading">{ui.recapHeading}</h2>
      <ChapterRecapRows chapter={lesson} lang={lang} />
      <div className="gm-focus-recap-cta">
        <button
          type="button"
          className="gm-primary-cta"
          onClick={() => handleRecapNavigate(grammarHref(lesson.id, 'practice'))}
        >
          <span>{ui.recapMoveToWorksheet}</span>
          <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 10h10M11 6l4 4-4 4" />
          </svg>
        </button>
      </div>
    </div>
  )

  const practiceSlides: React.ReactNode[] = [
    ...lesson.worksheetSections.map((sec) => (
      <div key={`${lesson.id}-ws-${sec.pointNumber}`} className="gm-dk-main">
        <WorksheetSectionBlock
          section={sec}
          lang={lang}
          exBadge={ui.solvedExampleBadge}
          slashPicks={state.slashPicks}
          transformInputs={state.transformInputs}
          showAnswers={showAnswers}
          onPickSlash={handlePickSlash}
          onChangeTransform={handleChangeTransform}
        />
      </div>
    )),
    <div key={`${lesson.id}-own`} className="gm-dk-main">
      <section className="gm-ws-section">
        <div className="gm-ws-head">
          <span className="gm-num-badge is-own" aria-hidden="true">+</span>
          <div>
            <h2>{ui.yourTurnHeading}</h2>
            <p className="gm-ws-inst" lang={lang}>{lesson.yourTurn.cue[lang] || lesson.yourTurn.cue.en}</p>
          </div>
        </div>
        <div className="gm-ws-ex">
          <span className="gm-ws-ex-badge">{ui.solvedExampleBadge}</span>
          <p className="gm-ws-line gm-solved-grey" lang="de">{lesson.yourTurn.example}</p>
        </div>
        <textarea
          id={`own-${lesson.yourTurn.id}-focus`}
          className="gm-own-input"
          lang="de"
          rows={2}
          value={ownVal}
          placeholder={lesson.yourTurn.placeholder[lang] || lesson.yourTurn.placeholder.en}
          onChange={(e) => handleChangeOwn(e.target.value)}
        />
        {ownFeedback.tone !== 'empty' && (
          <p className={`gm-own-feedback is-${ownFeedback.tone}`} aria-live="polite" lang={lang}>
            {ownFeedback.message}
          </p>
        )}
      </section>
    </div>,
  ]

  const focusSlides = mode === 'practice' ? practiceSlides : [...studyCards, focusRecapSlide]
  const clampedFocusIdx = Math.min(focusIdx, Math.max(0, focusSlides.length - 1))

  return (
    <div className="aw-page gm-page" lang={lang}>
      <div className="gm-shell">
        <div className="gm-sticky-bar">
          <a href={grammarHref()} className="gm-back-btn">
            <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12.5 5 7.5 10l5 5" />
            </svg>
            <span lang="de">{ui.essentialGrammar}</span>
          </a>

          <nav className="gm-mode-switch" aria-label="Chapter mode" data-mode={mode}>
            <span className="gm-mode-thumb" aria-hidden="true" />
            <a
              href={grammarHref(lesson.id, 'study')}
              className={mode === 'study' ? 'is-active' : ''}
              aria-current={mode === 'study' ? 'page' : undefined}
            >
              {ui.notesTab}
            </a>
            <a
              href={grammarHref(lesson.id, 'practice')}
              className={mode === 'practice' ? 'is-active' : ''}
              aria-current={mode === 'practice' ? 'page' : undefined}
            >
              {ui.worksheetTab}
            </a>
          </nav>

          <div className="gm-sticky-actions">
            {mode === 'study' && audio.ready && (
              <button
                type="button"
                className={`gm-speed-btn${audio.slow ? ' is-slow' : ''}`}
                aria-pressed={audio.slow}
                title={ui.speedTitle}
                onClick={audio.toggleSlow}
              >
                {audio.slow ? ui.slowSpeed : ui.normalSpeed}
              </button>
            )}
            <button
              type="button"
              className="gm-focus-btn"
              onClick={() => {
                audio.stop()
                setFocusIdx(0)
                setFocusOpen(true)
              }}
            >
              <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3.5 7.5v-4h4M16.5 7.5v-4h-4M3.5 12.5v4h4M16.5 12.5v4h-4" />
              </svg>
              <span>{ui.focusBtn}</span>
            </button>
          </div>
        </div>

        <header className="gm-lesson-header">
          <div className="gm-lesson-kicker">
            <span className="gm-chapter-pill">{lesson.id} · {lesson.cefr}</span>
            {sectionMeta && <span className="gm-section-crumb" lang="de">{sectionMeta.deTitle}</span>}
          </div>
          <h1 lang="de">{lesson.deTitle}</h1>
          <p className="gm-lesson-sub" lang={lang}>{displaySubtitle}</p>
          {mode === 'study' && (
            <div className="gm-color-key" aria-label="Color guide">
              <span className="gm-key-chip is-a">
                <span className="gm-key-dot" aria-hidden="true" />
                {colorKeyA}
              </span>
              <span className="gm-key-chip is-b">
                <span className="gm-key-dot" aria-hidden="true" />
                {colorKeyB}
              </span>
            </div>
          )}
        </header>

        {mode === 'study' ? (
          <div className="gm-flow-stack">{studyCards}</div>
        ) : (
          <div className="gm-worksheet-paper">
            <div className="gm-ws-toolbar">
              <span className="gm-ws-sheet-title" lang="de">{ui.worksheetTitle(lesson.id)}</span>
              <div className="gm-ws-tools">
                <button
                  type="button"
                  className={`gm-tool-btn${showAnswers ? ' is-active' : ''}`}
                  onClick={() => setShowAnswers((prev) => !prev)}
                >
                  {showAnswers ? ui.hideAnswers : ui.showAnswers}
                </button>
                <button type="button" className="gm-tool-btn" onClick={handleResetWorksheet}>
                  {ui.resetWorksheet}
                </button>
                <button type="button" className="gm-tool-btn" onClick={() => setPdfOpen(true)}>
                  {ui.printPdf}
                </button>
              </div>
            </div>

            {lesson.worksheetSections.map((sec) => (
              <WorksheetSectionBlock
                key={`${lesson.id}-sheet-${sec.pointNumber}`}
                section={sec}
                lang={lang}
                exBadge={ui.solvedExampleBadge}
                slashPicks={state.slashPicks}
                transformInputs={state.transformInputs}
                showAnswers={showAnswers}
                onPickSlash={handlePickSlash}
                onChangeTransform={handleChangeTransform}
              />
            ))}

            <section className="gm-ws-section">
              <div className="gm-ws-head">
                <span className="gm-num-badge is-own" aria-hidden="true">+</span>
                <div>
                  <h2>{ui.yourTurnHeading}</h2>
                  <p className="gm-ws-inst" lang={lang}>{lesson.yourTurn.cue[lang] || lesson.yourTurn.cue.en}</p>
                </div>
              </div>
              <div className="gm-ws-ex">
                <span className="gm-ws-ex-badge">{ui.solvedExampleBadge}</span>
                <p className="gm-ws-line gm-solved-grey" lang="de">{lesson.yourTurn.example}</p>
              </div>
              <textarea
                id={`own-${lesson.yourTurn.id}`}
                className="gm-own-input"
                lang="de"
                rows={2}
                value={ownVal}
                placeholder={lesson.yourTurn.placeholder[lang] || lesson.yourTurn.placeholder.en}
                onChange={(e) => handleChangeOwn(e.target.value)}
              />
              {ownFeedback.tone !== 'empty' && (
                <p className={`gm-own-feedback is-${ownFeedback.tone}`} aria-live="polite" lang={lang}>
                  {ownFeedback.message}
                </p>
              )}
            </section>

            <div className="gm-done-row">
              <button
                type="button"
                className={`gm-done-btn${isCompleted ? ' is-done' : ''}`}
                onClick={handleToggleComplete}
              >
                {isCompleted ? ui.chapterCompleted : ui.markComplete}
              </button>
            </div>
          </div>
        )}

        <footer className="gm-lesson-footer">
          {prevLesson ? (
            <a href={grammarHref(prevLesson.id, 'study')} className="gm-secondary-cta">
              <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12.5 5 7.5 10l5 5" />
              </svg>
              <span>{prevLesson.id}</span>
            </a>
          ) : (
            <span />
          )}

          {mode === 'study' ? (
            <button
              type="button"
              className="gm-primary-cta"
              onClick={() => {
                audio.stop()
                setRecapModal('notes')
              }}
            >
              <span>{ui.nextWorksheet}</span>
              <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 10h10M11 6l4 4-4 4" />
              </svg>
            </button>
          ) : nextLesson ? (
            <a href={grammarHref(nextLesson.id, 'study')} className="gm-primary-cta">
              <span>{ui.nextChapter(nextLesson.deTitle)}</span>
              <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 10h10M11 6l4 4-4 4" />
              </svg>
            </a>
          ) : (
            <a href={grammarHref()} className="gm-primary-cta">
              <span>{ui.allChapters}</span>
              <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 10h10M11 6l4 4-4 4" />
              </svg>
            </a>
          )}
        </footer>
      </div>

      <GrammarFocusTheater
        open={focusOpen}
        title={lesson.deTitle}
        lang={lang}
        total={focusSlides.length}
        index={clampedFocusIdx}
        audioReady={mode === 'study' && audio.ready}
        slow={audio.slow}
        onToggleSlow={audio.toggleSlow}
        onIndexChange={handleFocusIndexChange}
        onClose={handleCloseFocus}
      >
        {focusSlides[clampedFocusIdx]}
      </GrammarFocusTheater>

      <GrammarPdfPreviewModal
        open={pdfOpen}
        chapter={lesson}
        sectionTitle={sectionMeta?.deTitle}
        lang={lang}
        initialIncludeAnswers={showAnswers}
        onClose={() => setPdfOpen(false)}
      />

      <GrammarRecapModal
        open={recapModal !== null}
        variant={recapModal ?? 'notes'}
        chapter={lesson}
        lang={lang}
        nextLesson={nextLesson}
        worksheetHref={grammarHref(lesson.id, 'practice')}
        nextChapterHref={
          nextLesson ? grammarHref(nextLesson.id, 'study') : grammarHref()
        }
        onClose={() => setRecapModal(null)}
        onNavigate={handleRecapNavigate}
      />
    </div>
  )
}
