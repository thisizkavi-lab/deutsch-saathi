import { useLanguage } from './Language'
import { lazy, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import allTopics from './vocabularyTopics.json'
import { germanTopic, germanVocabulary, germanWord } from '../content/vocabulary/german.js'
function germanSearch(query) {
  const q = query.toLowerCase()
  return Object.entries(germanVocabulary).flatMap(([n, topic]) => Object.keys(topic.words).map(term => ({ n: Number(n), term, word: germanWord(n, term), topic })))
    .filter(({ word }) => word.de.toLowerCase().includes(q) || word.en.toLowerCase().includes(q) || word.ne.includes(query))
    .map(({ n, term, word, topic }) => ({ id: `${n}:${term}`, term: word.de, gloss: { ne: word.ne, en: word.en }, lesson: n, lessonTopic: topic.title.de }))
}
// saathi: only topics with German vocabulary; the German title is the topic name.
const topics = allTopics.filter(topic => germanTopic(topic.sourceLesson)).map(topic => ({ ...topic, topic: germanTopic(topic.sourceLesson).title.de, ja: germanTopic(topic.sourceLesson).title.de }))
import { TOTAL_SOCIAL_LESSONS, VOCABULARY_CHAPTER_ID, formatLessonId } from './social-fluency/catalog'
// Chapter 146's directory should not load hundreds of vocabulary scenes,
// country flags or number illustrations before a topic is selected.
const VocabularyCountriesLesson = lazy(() => import('./VocabularyCountriesLesson'))
const VocabularyNumbersLesson = lazy(() => import('./VocabularyNumbersLesson'))
const VocabularyTopicLesson = lazy(() => import('./VocabularyTopicLesson'))
const VocabularyPractice = lazy(() => import('./VocabularyPractice'))
import Glyph from './Glyph'
import VocabularyTopicStamp from './VocabularyTopicStamp'
import { vocabularyTopicTitle } from './vocabularyTopicTitles'
import { vocabularyDirectoryCopy, vocabularyCount, vocabularyLessonNumber } from './vocabularyDirectoryCopy'
import RecordedVocabularyButton, { VocabularyAudioScope } from './RecordedVocabularyButton'
import './vocabulary.css'
import './vocabulary-directory.css'
import './vocabulary-card-system.css'
import './vocabulary-lesson-header.css'
import LessonModeSwitch, { lessonModeLabel } from './LessonModeSwitch'
import { vocabularyModeHref } from './vocabularyStudyMode'
import { UI_STRINGS } from './social-fluency/lib/i18n'

let searchEnginePromise = null
function loadVocabularySearch() {
  if (!searchEnginePromise) searchEnginePromise = import('./vocabularySearch')
  return searchEnginePromise
}

const vocabularyIndex = `#/lesson/${VOCABULARY_CHAPTER_ID}/study`
const topicHref = (number) => `${vocabularyIndex}/${String(number).padStart(2, '0')}`

function LessonLink({ topic, japanese, lang }) {
  const support = vocabularyTopicTitle(topic.sourceLesson, lang)
  return (
    <li className="vl-lesson-item">
      <a className="vl-lesson-link" href={topicHref(topic.sourceLesson)}
        aria-label={vocabularyLessonNumber(topic.sourceLesson, lang) + ': ' + topic.topic}>
        <VocabularyTopicStamp number={topic.sourceLesson} />
        <span className="vl-lesson-titles">
          <strong lang="de">{topic.topic}</strong>
          <small>
            <span className="vl-topic-number" aria-hidden="true">{String(topic.sourceLesson).padStart(2, '0')}</span>
            {support && <span lang={lang}>{support}</span>}
          </small>
        </span>
        <span className="vl-topic-chevron"><Glyph name="chevronRight" size={17} /></span>
      </a>
      <RecordedVocabularyButton text={topic.topic} topic={topic.sourceLesson} japanese={japanese} className="vl-directory-audio" />
    </li>
  )
}

function HighlightMatch({ text, query }) {
  const clean = String(text || '')
  const needle = String(query || '').trim()
  if (!clean || !needle) return clean
  const idx = clean.toLowerCase().indexOf(needle.toLowerCase())
  if (idx < 0) return clean
  return (
    <>
      {clean.slice(0, idx)}
      <mark className="vl-search-hit">{clean.slice(idx, idx + needle.length)}</mark>
      {clean.slice(idx + needle.length)}
    </>
  )
}

function quickFilterTopics(query,lang) {
  const q = query.trim().toLowerCase()
  if (!q) return topics
  const numeric = /^\d+$/.test(q) ? Number(q) : null
  return topics.filter((topic) => {
    if (numeric !== null && topic.sourceLesson === numeric) return true
    const pad = String(topic.sourceLesson).padStart(2, '0')
    return (
      topic.topic.toLowerCase().includes(q) ||
      topic.ja.toLowerCase().includes(q) ||
      vocabularyTopicTitle(topic.sourceLesson,lang)?.toLowerCase().includes(q) ||
      pad === q
    )
  })
}

function VocabularyIndex({ japanese }) {
  const { activeLanguage: lang, t } = useLanguage()
  const copy = vocabularyDirectoryCopy(lang)
  const [query, setQuery] = useState('')
  const [searchMod, setSearchMod] = useState(null)
  const [loadingSearch, setLoadingSearch] = useState(false)
  const [showAllWords, setShowAllWords] = useState(false)
  const inputRef = useRef(null)

  const trimmed = query.trim()

  const ensureSearchLoaded = () => {
    if (searchMod || loadingSearch) return
    setLoadingSearch(true)
    loadVocabularySearch()
      .then((mod) => {
        setSearchMod(mod)
        setLoadingSearch(false)
      })
      .catch(() => setLoadingSearch(false))
  }

  useEffect(() => {
    if (trimmed) ensureSearchLoaded()
    setShowAllWords(false)
  }, [trimmed])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === '/' && !event.metaKey && !event.ctrlKey && !event.altKey) {
        const tag = event.target?.tagName
        if (tag === 'INPUT' || tag === 'TEXTAREA' || event.target?.isContentEditable) return
        event.preventDefault()
        inputRef.current?.focus()
        ensureSearchLoaded()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [searchMod, loadingSearch])

  const matchingTopics = useMemo(() => {
    if (!trimmed) return topics
    const fast=quickFilterTopics(trimmed, lang)
    if (!searchMod) return fast
    const matching=new Set([...fast,...searchMod.filterVocabularyTopics(trimmed, topics)])
    return topics.filter(topic=>matching.has(topic))
  }, [trimmed, searchMod,lang])

  const wordResults = useMemo(() => {
    // saathi: search the German vocabulary (German headword, Nepali or English meaning).
    if (!trimmed) return { items: [], total: 0 }
    const all = germanSearch(trimmed)
    return { items: all.slice(0, showAllWords ? 200 : 24), total: all.length }
  }, [trimmed, searchMod, showAllWords,lang])

  const count = (n, singular, plural) => vocabularyCount(n, n === 1 ? singular : plural, lang)
  const labelTopics = (n) => count(n, copy.topic, copy.topics)
  const countLabel = !trimmed ? labelTopics(topics.length) : loadingSearch ? copy.loading
    : count(wordResults.total, copy.word, copy.words) + ' · ' + labelTopics(matchingTopics.length)

  return (
    <div className="aw-page vl-page vl-catalog" lang={lang}>
      <a className="vl-back" href="#/courses?social">
        <Glyph name="back" size={17} />{copy.back}
      </a>
      <header className="vl-heading">
        <h1 lang="de">Wortschatz</h1>
        <p className="vl-heading-support" lang={lang}>{t('Vocabulary')}</p>
      </header>

      <section className="vl-directory" aria-labelledby="vl-directory-heading">
        <div className="vl-directory-heading">
          <div className="vl-directory-title">
            <h2 id="vl-directory-heading">{trimmed ? copy.results : copy.all}</h2>
          </div>
          <div className="vl-directory-tools">
            <div className="vl-search-box">
              <svg className="vl-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                ref={inputRef}
                type="search"
                className="vl-search-input"
                value={query}
                onFocus={ensureSearchLoaded}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    setQuery('')
                    e.currentTarget.blur()
                  }
                }}
                placeholder={copy.hint}
                aria-label={copy.search}
                autoComplete="off"
                spellCheck={false}
              />
              {query ? (
                <button
                  type="button"
                  className="vl-search-clear"
                  onClick={() => {
                    setQuery('')
                    inputRef.current?.focus()
                  }}
                  aria-label={copy.clear}
                >
                  ×
                </button>
              ) : (
                <kbd className="vl-search-kbd" aria-hidden="true">/</kbd>
              )}
            </div>
          </div>
          <span className="vl-count" aria-live="polite">{countLabel}</span>
        </div>

        {!trimmed ? (
          <ol className="vl-lesson-list">
            {topics.map((topic) => <LessonLink key={topic.sourceLesson} topic={topic} japanese={japanese} lang={lang} />)}
          </ol>
        ) : (
          <div className="vl-search-results">
            {matchingTopics.length > 0 && (
              <div className="vl-search-group">
                <div className="vl-search-group-head">
                  <h3>{copy.matching}</h3>
                  <span>{matchingTopics.length}</span>
                </div>
                <ol className="vl-lesson-list">
                  {matchingTopics.map((topic) => <LessonLink key={topic.sourceLesson} topic={topic} japanese={japanese} lang={lang} />)}
                </ol>
              </div>
            )}

            {wordResults.items.length > 0 && (
              <div className="vl-search-group">
                <div className="vl-search-group-head">
                  <h3>{copy.phrases}</h3>
                  <span>{wordResults.total}</span>
                </div>
                <ul className="vl-word-hits">
                  {wordResults.items.map((hit) => {
                    const gloss=hit.gloss ? (lang==='ne' ? hit.gloss.ne : hit.gloss.en) : searchMod?.vocabularySearchGloss?.(hit,lang)
                    const audio=null
                    return (
                      <li key={hit.id} className="vl-word-hit">
                        <a className="vl-word-hit-link" href={topicHref(hit.lesson)}>
                          <span className="vl-word-hit-main">
                            <strong lang="de"><HighlightMatch text={hit.term} query={trimmed} /></strong>
                            {gloss && <span className="vl-word-hit-ja" lang={lang}><HighlightMatch text={gloss} query={trimmed} /></span>}
                            {hit.note && <small className="vl-word-hit-note"><HighlightMatch text={hit.note} query={trimmed} /></small>}
                          </span>
                          <span className="vl-word-hit-lesson">
                            <small>{vocabularyLessonNumber(hit.lesson, lang)}</small>
                            <span lang="de">{hit.lessonTopic}</span>
                          </span>
                          <span className="vl-lesson-arrow" aria-hidden="true">→</span>
                        </a>
                        <RecordedVocabularyButton
                          text={audio?.key || hit.term}
                          topic={hit.lesson}
                          fallbackTopic={audio?.fallbackTopic}
                          japanese={japanese}
                          className="vl-search-audio"
                        />
                      </li>
                    )
                  })}
                </ul>
                {wordResults.total > wordResults.items.length && (
                  <button
                    type="button"
                    className="vl-search-more"
                    onClick={() => setShowAllWords(true)}
                  >
                    {copy.more} ({wordResults.total})
                  </button>
                )}
              </div>
            )}

            {!loadingSearch && wordResults.items.length === 0 && matchingTopics.length === 0 && (
              <div className="vl-search-empty" role="status">
                <p>{copy.none}</p>
                <button type="button" className="vl-search-reset" onClick={() => setQuery('')}>
                  {copy.reset}
                </button>
              </div>
            )}
          </div>
        )}
      </section>
      <nav className="vl-bottom-nav" aria-label={copy.navigation}>
        <a href={`#/lesson/${formatLessonId(TOTAL_SOCIAL_LESSONS)}/study`}>← {vocabularyLessonNumber(TOTAL_SOCIAL_LESSONS, lang)}</a>
        <a href="#/progress">{t('Your progress')} →</a>
      </nav>
    </div>
  )
}

function VocabularyLessonHeader({ topic, lang, copy, japanese, localized }) {
  const header = useRef(null)
  const [localBack,setLocalBack]=useState(false)
  useLayoutEffect(()=>{
    const app=header.current?.closest('.aw-app')
    const trail=app?.querySelector(`.aw-breadcrumbs a[href="#/lesson/${VOCABULARY_CHAPTER_ID}/study"]`)
    const measure=()=>{
      const rect=trail?.getBoundingClientRect()
      setLocalBack(!rect || rect.width<1 || rect.height<1 || getComputedStyle(trail).visibility==='hidden')
    }
    measure()
    const observer=typeof ResizeObserver==='function' ? new ResizeObserver(measure) : null
    if (trail) observer?.observe(trail)
    window.addEventListener('resize',measure)
    return ()=>{
      observer?.disconnect()
      window.removeEventListener('resize',measure)
    }
  },[])
  const stamp=<VocabularyTopicStamp number={topic.sourceLesson} />
  const ui=UI_STRINGS[lang]||UI_STRINGS.en
  return <header ref={header} className="vl-heading vl-detail-heading vl-lesson-masthead">
    {localBack
      ? <a className="vl-lesson-stampbox has-return" href={vocabularyIndex} aria-label={copy.indexLink}>
          {stamp}<span className="vl-lesson-stamp-return" aria-hidden="true"><Glyph name="back" size={13} /></span>
        </a>
      : <span className="vl-lesson-stampbox">{stamp}</span>}
    <div className="vl-lesson-identity">
      <p className="vl-lesson-id">{vocabularyLessonNumber(topic.sourceLesson,lang)}</p>
      <div className="vl-detail-title-row">
        <h1 lang="de">{topic.topic}</h1>
        <RecordedVocabularyButton text={topic.topic} japanese={japanese} className="vl-topic-audio"
          labels={{play:ui.hearWordLabel,pause:ui.stopAudio,pending:ui.audioUnavailable,failed:ui.audioUnavailable}}/>
      </div>
      {localized && localized!==topic.topic && <p className="vl-subtitle" lang={lang}>{localized}</p>}
    </div>
  </header>
}

function VocabularyLesson({ topic, japanese, topicMode, topicPhase, topicWord, learning, save }) {
  const {activeLanguage} = useLanguage()
  const ui=UI_STRINGS[activeLanguage] || UI_STRINGS.en
  const copy=vocabularyDirectoryCopy(activeLanguage)
  const localized=vocabularyTopicTitle(topic.sourceLesson,activeLanguage)
  const practice=topicMode==='practice'
  const position = topics.findIndex(item => item.sourceLesson === topic.sourceLesson)
  const previous = topics[position - 1]
  const next = topics[position + 1]

  return (
    <div className="aw-page vl-page vl-detail-page">
      <VocabularyLessonHeader topic={topic} lang={activeLanguage} copy={copy} japanese={japanese} localized={localized} />

      <div className="vl-mode-bar">
        <LessonModeSwitch className="vl-vocabulary-modes" mode={practice ? 'practice' : 'study'}
          studyHref={vocabularyModeHref(topic.sourceLesson)}
          practiceHref={vocabularyModeHref(topic.sourceLesson, 'practice', practice ? topicPhase : null, practice ? topicWord : null)}
          study={ui.study} practice={ui.practice}
          label={lessonModeLabel(activeLanguage)} />
      </div>
      <Suspense fallback={<p className="vlt-empty" role="status">{copy.loadingLesson}</p>}>
        {practice ? <VocabularyPractice key={topic.sourceLesson} topic={topic} phase={topicPhase} bookmarkWord={topicWord}
            japanese={japanese} savedIds={learning?.saved} onSave={save} />
          : germanTopic(topic.sourceLesson)
            ? <VocabularyTopicLesson key={topic.sourceLesson} topic={topic} japanese={japanese} />
            : topic.sourceLesson === 1
              ? <VocabularyCountriesLesson japanese={japanese} showMode={false} />
              : topic.sourceLesson === 2
                ? <VocabularyNumbersLesson japanese={japanese} showInlinePractice={false} />
                : <VocabularyTopicLesson key={topic.sourceLesson} topic={topic} japanese={japanese} />}
      </Suspense>

      <nav className="vl-lesson-navigation vl-lesson-pager" aria-label={copy.lessonNav}>
        {[[previous,'previous'],[next,'next']].map(([target,direction])=>target && (
          <a key={direction} className="vl-pager-link" data-direction={direction} href={topicHref(target.sourceLesson)}
            rel={direction==='previous'?'prev':'next'}>
            <span className="vl-pager-icon" aria-hidden="true"><Glyph name="back" size={17} /></span>
            <span className="vl-pager-copy">
              <small>{copy[direction]}</small>
              <strong lang="de">{target.topic}</strong>
            </span>
          </a>
        ))}
      </nav>
    </div>
  )
}

export default function Vocabulary({ route, learning, save }) {
  const { language } = useLanguage()
  const japanese = language === 'ja'
  const selected = topics.find((topic) => topic.sourceLesson === Number(route.topic))

  return (
    <VocabularyAudioScope topic={selected?.sourceLesson}>
      {selected ? <VocabularyLesson topic={selected} japanese={japanese} topicMode={route.topicMode} topicPhase={route.topicPhase}
          topicWord={route.topicWord} learning={learning} save={save} /> : <VocabularyIndex japanese={japanese} />}
    </VocabularyAudioScope>
  )
}
