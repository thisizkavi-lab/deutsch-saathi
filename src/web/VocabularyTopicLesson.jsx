import { lazy, useEffect, useMemo, useRef, useState } from 'react'
import organized from './vocabularyOrganized.json'
import { useLanguage } from './Language'
import { UI_STRINGS } from './social-fluency/lib/i18n'
import { speak, stopSpeech } from './social-fluency/lib/speech'
import { vocabularyVisual } from './vocabularyVisual'
import VocabularyBodyArt from './VocabularyBodyArt'
import VocabularyColorSwatch from './VocabularyColorSwatch'
import RecordedVocabularyButton from './RecordedVocabularyButton'
import VocabularyBodyMotion from './VocabularyBodyMotion'
import VocabVectorArt from './vocab-svg/VocabVectorArt'
import { vocabularyFirstOccurrence } from './vocabularyDedup'
import { vocabularyModeHref, vocabularyReviewAudioTopic } from './vocabularyStudyMode'
import { vocabularyReviewedAudio } from './vocabularyReviewedMedia'
import { vocabularyStudyPlan } from './vocabularyStudyInventory'
import { vocabularyEditorialNote, vocabularyStudyGloss, vocabularyStudyGroupGermanTitle, vocabularyStudyGroupTitle } from './vocabularyStudyLocale'
import { timeStudyDuration, timeStudyNote, timeStudySceneNote } from './vocabularyTimeSupport'
import { vocabularyOpinionNote } from './vocabularyOpinionSupport'
import { vocabularyStudyAction, vocabularyStudyActionGloss, vocabularyStudyNote, vocabularyStudyObject, vocabularyStudyObjectCovers } from './vocabularyStudyGrouping'
import { countryPracticeGroups } from './vocabularyCountryPractice'
import { numberGroups } from './vocabularyLesson02'
import Glyph from './Glyph'
import { getCachedGermanVocabUsage, hasGermanVocabUsage, loadGermanVocabUsage } from './germanVocabUsage'
import './vocabulary-topic.css'
import { germanTopic, germanWord } from '../content/vocabulary/german.js'
import GermanHeadword from './GermanHeadword'
import './vocabulary-study-cards.css'

const lessons = new Map(organized.lessons.map(lesson => [lesson.sourceLesson, lesson]))
const VocabularySharingStudy = lazy(() => import('./VocabularySharingStudy'))
const VocabularyHouseStudy = lazy(() => import('./VocabularyHouseStudy'))
const VocabularyNeighborhoodStudy = lazy(() => import('./VocabularyNeighborhoodStudy'))
const VocabularyChoreArtwork = lazy(() => import('./VocabularyChoreScene').then(module => ({ default: module.VocabularyChoreArtwork })))
const VocabularyActionCardArt = lazy(() => import('./VocabularyActionExample').then(module => ({ default: module.VocabularyActionCardArt })))
const VocabularyFamilyStudy = lazy(() => import('./VocabularyFamilyStudy'))
const VocabularyBodyStudy = lazy(() => import('./VocabularyBodyStudy'))

const languages = ['en', 'ja', 'ne', 'zh', 'ko']
const calendarLabels = {
  short: ['Short form', '略語', 'छोटकरी रूप', '缩写', '줄임말'],
  month: ['Month', '月の名前', 'महिना', '月份', '월 이름'],
  span: ['Unit or span', '時間の単位', 'समयको एकाइ', '时间单位', '시간 단위'],
  duration: ['How long?', '長さ', 'कति समय?', '时长', '얼마나 길어요?'],
  weekNote: [
    'Calendars use these short forms. Say the full names when you speak. Tues. and Thurs. are also common.',
    'カレンダーでは略語を使います。話すときは正式名を使います。Tues. や Thurs. もよく見かけます。',
    'पात्रोमा छोटकरी रूप लेखिन्छ। बोल्दा पूरा नाम भन्नुस्।',
    '日历上常用缩写，口语中用全称。',
    '달력에는 줄임말을 쓰지만 말할 때는 전체 이름을 쓰세요.',
  ],
  monthNote: [
    'May is usually written in full. You may also see Sept. for September.',
    'May は通常そのまま書きます。',
    'May प्रायः पूरा लेखिन्छ।',
    'May 通常不缩写。',
    'May는 대개 그대로 써요.',
  ],
  spanNote: [
    'A month has 28 to 31 days.',
    '月の日数は28〜31日です。',
    'महिनामा २८ देखि ३१ दिन हुन्छन्।',
    '一个月有 28 到 31 天。',
    '한 달은 28~31일이에요.',
  ],
}
const copy = (key, lang) => calendarLabels[key][Math.max(0, languages.indexOf(lang))]

function slugKey(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48)
}

function StudyAudio({ term, topic, lang, ...props }) {
  const ui = UI_STRINGS[lang] || UI_STRINGS.en
  if (germanTopic(topic)) {
    return (
      <RecordedVocabularyButton
        text={term}
        term={term}
        topic={topic}
        labels={{ play: ui.hearWordLabel, pause: ui.stopAudio, pending: ui.audioUnavailable, failed: ui.audioUnavailable }}
        {...props}
      />
    )
  }
  const original = vocabularyReviewedAudio(term, topic)
  const prior = topic === 38 && term === 'PIN' ? undefined : vocabularyFirstOccurrence(term, topic)?.chapter
  const fallback = (original?.topic !== topic && original?.topic) || vocabularyReviewAudioTopic(topic, term) || (prior < topic ? prior : undefined)
  return (
    <RecordedVocabularyButton
      text={original?.key || term}
      topic={topic}
      fallbackTopic={fallback}
      japanese={lang === 'ja'}
      labels={{ play: ui.hearWordLabel, pause: ui.stopAudio, pending: ui.audioUnavailable, failed: ui.audioUnavailable }}
      {...props}
    />
  )
}

function GermanSentenceAudio({ term, spokenText, topic, lang }) {
  const ui = UI_STRINGS[lang] || UI_STRINGS.en
  const [playing, setPlaying] = useState(false)
  const cancelRef = useRef(null)

  useEffect(() => {
    return () => {
      cancelRef.current?.()
      cancelRef.current = null
    }
  }, [spokenText])

  const handleClick = (event) => {
    event.stopPropagation()
    if (playing) {
      cancelRef.current?.()
      cancelRef.current = null
      setPlaying(false)
      return
    }
    stopSpeech()
    setPlaying(true)
    const recordingId = `vocab-usage-${String(topic).padStart(2, '0')}-${slugKey(term)}`
    cancelRef.current = speak(spokenText, {
      recordingId,
      voiceGender: 'female',
      onEnd: () => {
        cancelRef.current = null
        setPlaying(false)
      },
      onCancel: () => {
        cancelRef.current = null
        setPlaying(false)
      },
      onError: () => {
        cancelRef.current = null
        setPlaying(false)
      },
    })
  }

  const label = playing ? ui.stopAudio : ui.hearWordLabel
  return (
    <button
      type="button"
      className={`artico-speak${playing ? ' is-playing' : ''}`}
      title={label}
      aria-label={`${label}: ${spokenText}`}
      aria-pressed={playing}
      onClick={handleClick}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {playing
          ? <path d="M9 5v14m6-14v14" />
          : <path d="M11 5 6 9H3v6h3l5 4V5Zm4 4a5 5 0 0 1 0 6m3-9a9 9 0 0 1 0 12" />}
      </svg>
    </button>
  )
}

function Gloss({ term, topic, lang, override, element: Tag = 'small' }) {
  if (lang === 'en' && !germanTopic(topic)) return null
  const meaning = vocabularyStudyGloss(term, topic, lang, override?.[term])
  return meaning ? <Tag lang={lang} className="vlt-meaning">{meaning}</Tag> : null
}

function Visual({ visual, practice, japanese, still }) {
  if (visual?.type === 'flag') {
    return (
      <img
        className="vsc-flag-img"
        src={`${import.meta.env.BASE_URL}assets/vocabulary/course-flags-native/${visual.code}.svg`}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
      />
    )
  }
  if (visual?.type === 'number-cue') {
    return <span className="vsc-number-tile" aria-hidden="true">{visual.cue}</span>
  }
  if (visual?.type === 'chore-action') return <VocabularyChoreArtwork term={visual.term} />
  if (visual?.type === 'color-swatch') return <VocabularyColorSwatch color={visual.color} variant={visual.variant} />
  if (visual?.type === 'body-motion') return <VocabularyBodyMotion term={visual.term} practice={practice} japanese={japanese} still={still} />
  if (visual?.type === 'vector-svg') return <VocabVectorArt lesson={visual.lesson} term={visual.term} still={still} />
  if (visual?.type === 'body-sprite') {
    const col = visual.index % 8
    const row = Math.floor(visual.index / 8)
    return (
      <span
        className="vlt-body-sprite"
        aria-hidden="true"
        style={{
          backgroundImage: 'url("' + visual.src + '")',
          backgroundPosition: (col * 100 / 7) + '% ' + (row * 100 / 3) + '%',
        }}
      />
    )
  }
  if (visual?.type === 'body-art') return <VocabularyBodyArt term={visual.term} />
  if (!visual || (visual.type !== 'png' && visual.type !== 'library-png')) return null
  return (
    <img
      className={'vlt-png' + (visual.type === 'library-png' ? ' vlt-library-png' : '')}
      src={visual.src}
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
    />
  )
}

export function VocabularyTermVisual({ term, topic, practice, japanese, still }) {
  const visual = vocabularyVisual(term, topic)
  return visual ? <span className="vlt-visual"><Visual visual={visual} practice={practice} japanese={japanese} still={still} /></span> : null
}

const FLIP_COPY = {
  en: { eyebrow: 'Im Gespräch', flipToBack: 'Show spoken German example', flipToFront: 'Back to word card' },
  ne: { eyebrow: 'Im Gespräch · बोलचालमा', flipToBack: 'बोलचालको जर्मन उदाहरण हेर्नुहोस्', flipToFront: 'शब्द कार्डमा फर्कनुहोस्' },
}

function FlipGlyph() {
  return <Glyph name="repeat" size={14} />
}

function SpokenHighlight({ sentence, highlight }) {
  if (!highlight) return sentence
  const escaped = highlight.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const match = sentence.match(new RegExp(`(${escaped})`, 'i'))
  if (!match || match.index == null) return sentence
  const start = match.index
  const end = start + match[0].length
  return (
    <>
      {sentence.slice(0, start)}
      <mark className="vsc-spoken-mark">{sentence.slice(start, end)}</mark>
      {sentence.slice(end)}
    </>
  )
}

function VocabCard({ entry, topic, lang, override, usageTable }) {
  const [term, sourceNote, extraMeta] = entry
  const [flipped, setFlipped] = useState(false)
  const german = germanWord(topic, term)
  const localizedNote = german
    ? null
    : (topic === 3 ? timeStudySceneNote(term, lang) || timeStudyNote(term, lang) : topic === 6 ? vocabularyOpinionNote(term, lang) : null) || vocabularyEditorialNote(term, topic, lang)
  const note = german ? null : localizedNote || (lang === 'en' ? vocabularyStudyNote(sourceNote) : null)
  const action = extraMeta ? null : vocabularyStudyAction(topic, term)
  const visual = extraMeta?.flag
    ? { type: 'flag', code: extraMeta.flag }
    : extraMeta?.cue
      ? { type: 'number-cue', cue: extraMeta.cue }
      : action
        ? null
        : vocabularyVisual(term, topic)
  const hasArt = Boolean(action || visual)
  const ja = lang === 'ja'
  const actionGloss = action ? vocabularyStudyActionGloss(term, lang) : null
  const usage = usageTable?.[term] ?? null

  if (!usage) {
    return (
      <article className={'vlt-card vsc-card ' + (hasArt ? 'vlt-image-card' : 'vlt-text-card')} data-study-term={term}>
        {action
          ? <VocabularyActionCardArt term={term} topic={topic} />
          : visual && <span className="vlt-visual"><Visual visual={visual} japanese={ja} /></span>}
        <div className="vlt-card-copy">
          {german ? <GermanHeadword word={german} className="vlt-term" /> : <strong className="vlt-term" lang="en">{term}</strong>}
          {actionGloss && !german
            ? <span className="vlt-meaning" lang={lang}>{actionGloss}</span>
            : <Gloss term={term} topic={topic} lang={lang} override={override} element="span" />}
          {note && <span className="vlt-source-note" lang={localizedNote ? lang : 'en'}>{note}</span>}
        </div>
        <StudyAudio term={term} topic={topic} lang={lang} />
      </article>
    )
  }

  const flipCopy = FLIP_COPY[lang] || FLIP_COPY.en
  // German is ALWAYS the target language, so BOTH en and ne show their supporting translation!
  const translation = lang === 'ne' ? usage.ne : usage.en
  const handleToggle = (event) => {
    if (event.target instanceof Element && event.target.closest('button, a')) return
    stopSpeech()
    setFlipped((value) => !value)
  }
  const handleKeyDown = (event) => {
    if (event.target !== event.currentTarget) return
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      stopSpeech()
      setFlipped((value) => !value)
    }
  }

  return (
    <article
      className={'vlt-card vsc-card vsc-flippable ' + (hasArt ? 'vlt-image-card' : 'vlt-text-card') + (flipped ? ' is-flipped' : '')}
      data-study-term={term}
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label={`${german?.de || term} · ${flipped ? flipCopy.flipToFront : flipCopy.flipToBack}`}
      onClick={handleToggle}
      onKeyDown={handleKeyDown}
    >
      <div className="vsc-flip-inner">
        <div className="vsc-face vsc-face-front" aria-hidden={flipped || undefined}>
          {action
            ? <VocabularyActionCardArt term={term} topic={topic} />
            : visual && <span className="vlt-visual"><Visual visual={visual} japanese={ja} /></span>}
          <div className="vlt-card-copy">
            {german ? <GermanHeadword word={german} className="vlt-term" /> : <strong className="vlt-term" lang="en">{term}</strong>}
            {actionGloss && !german
              ? <span className="vlt-meaning" lang={lang}>{actionGloss}</span>
              : <Gloss term={term} topic={topic} lang={lang} override={override} element="span" />}
            {note && <span className="vlt-source-note" lang={localizedNote ? lang : 'en'}>{note}</span>}
          </div>
          <span className="vsc-flip-hint" aria-hidden="true"><FlipGlyph /></span>
          <StudyAudio term={term} topic={topic} lang={lang} />
        </div>
        <div className="vsc-face vsc-face-back" aria-hidden={!flipped || undefined}>
          <div className="vsc-back-head">
            <span className="vsc-back-eyebrow" lang="de">{flipCopy.eyebrow}</span>
            <span className="vsc-back-return" aria-hidden="true"><FlipGlyph /></span>
          </div>
          <div className="vsc-back-body">
            <p className="vsc-spoken-line" lang="de">
              „<SpokenHighlight sentence={usage.de} highlight={usage.highlight} />“
            </p>
            {translation && <p className="vsc-spoken-translation" lang={lang}>{translation}</p>}
          </div>
          <div className="vsc-back-foot">
            {usage.cue && <span className="vsc-spoken-cue" lang="de">{usage.cue}</span>}
          </div>
          <GermanSentenceAudio term={term} spokenText={usage.de} topic={topic} lang={lang} />
        </div>
      </div>
    </article>
  )
}

export default function VocabularyTopicLesson({ topic, japanese }) {
  const { activeLanguage: lang } = useLanguage()
  const number = topic.sourceLesson
  const lesson = lessons.get(number)
  const german = germanTopic(number)

  const [usageTable, setUsageTable] = useState(() => getCachedGermanVocabUsage(number))
  useEffect(() => {
    let cancelled = false
    if (!hasGermanVocabUsage(number)) {
      setUsageTable(null)
      return undefined
    }
    const cached = getCachedGermanVocabUsage(number)
    if (cached) {
      setUsageTable(cached)
      return undefined
    }
    loadGermanVocabUsage(number).then((table) => {
      if (!cancelled) setUsageTable(table)
    })
    return () => { cancelled = true }
  }, [number])

  const groups = useMemo(() => {
    if (german && number === 1) {
      return countryPracticeGroups().map((group) => ({
        title: group.title,
        items: group.items
          .filter((item) => germanWord(1, item.term))
          .map((item) => [item.term, null, item.flag ? { flag: item.flag } : null]),
      }))
    }
    if (german && number === 2) {
      return numberGroups.map((group) => ({
        title: group.en,
        items: group.items
          .filter((item) => germanWord(2, item.term))
          .map((item) => [item.term, null, item.cue ? { cue: item.cue } : null]),
      }))
    }
    if (german) {
      return (lesson?.groups || []).map((group, index) => {
        let items = group.items
        if (number === 5 && index === 0 && germanWord(5, 'white')) {
          items = [...items, ['white']]
        }
        return {
          ...group,
          items: items.filter(([term]) => germanWord(number, term)),
        }
      })
    }
    return (lesson?.groups || []).map((group, index) =>
      number === 5 && index === 0
        ? { ...group, items: group.items.filter(([term]) => term !== 'colors') }
        : number === 14 && index === 0
          ? {
              ...group,
              items: group.items
                .filter(([term]) => term !== 'body, parts of')
                .flatMap(entry => entry[0] === 'eyelashes' ? [entry, ['eyelid'], ['pupil'], ['iris']] : [entry]),
            }
          : group,
    )
  }, [lesson, number, german])

  const practiceHref = vocabularyModeHref(number, 'practice')
  const override = lang === 'ja' ? vocabularyStudyPlan(number)?.jaGloss : null

  if (!lesson && !(german && (number === 1 || number === 2))) return null
  if (number === 20 && !german) return <div className="vlt-lesson"><VocabularyFamilyStudy /></div>
  if (number === 9 && !german) return <div className="vlt-lesson"><VocabularyHouseStudy groups={groups} japanese={japanese} practiceHref={practiceHref} /></div>
  if (number === 14 && !german) {
    return (
      <div className="vlt-lesson">
        <VocabularyBodyStudy
          groups={groups}
          japanese={japanese}
          practiceHref={practiceHref}
          renderVisual={entry => <Visual visual={vocabularyVisual(entry[0], 14)} japanese={japanese} />}
        />
      </div>
    )
  }

  return (
    <div className="vlt-lesson vsc-study" data-vocabulary-card-study={number} lang={lang}>
      {groups.map((group, index) => {
        const germanGroupTitle = vocabularyStudyGroupGermanTitle(number, index)
        const supportTitle = vocabularyStudyGroupTitle(number, index, lang) || group.title
        const id = 'vlt-group-' + number + '-' + index
        const object = german ? null : vocabularyStudyObject(number, index)
        const cards = group.items.filter(([term]) => german || !vocabularyStudyObjectCovers(number, index, term))
        if (german && !cards.length) return null
        return (
          <section className="vlt-group vsc-group" key={index} aria-labelledby={id} data-study-group={index}>
            <h2 id={id} className="vlt-group-title">
              {germanGroupTitle ? (
                <>
                  <span lang="de">{germanGroupTitle}</span>
                  {supportTitle && supportTitle !== germanGroupTitle && (
                    <span className="vlt-group-support" lang={lang}>{supportTitle}</span>
                  )}
                </>
              ) : (
                <span lang={supportTitle === group.title ? 'en' : lang}>{supportTitle}</span>
              )}
            </h2>
            {object === 'business-card' || object === 'email'
              ? <div data-study-object={object}><VocabularySharingStudy group={index} items={group.items} relatedItems={groups[0]?.items} japanese={japanese} /></div>
              : object === 'street-map'
                ? <div data-study-object={object}><VocabularyNeighborhoodStudy japanese={japanese} /></div>
                : null}
            {!!cards.length && (
              <div className="vlt-grid vsc-grid">
                {cards.map((entry, at) => (
                  <VocabCard
                    key={entry[0] + ':' + at}
                    entry={entry}
                    topic={number}
                    lang={lang}
                    override={override}
                    usageTable={usageTable}
                  />
                ))}
              </div>
            )}
          </section>
        )
      })}
    </div>
  )
}
