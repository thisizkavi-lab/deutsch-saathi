import { useCallback, useEffect, useId, useMemo, useState } from 'react'
import { UI_STRINGS } from './social-fluency/lib/i18n'
import { speak, stopSpeech } from './social-fluency/lib/speech'
import { createPracticePlayback, idle } from './social-fluency/lib/practicePlayback'
import { createPracticeVoice, emptyVoice } from './social-fluency/lib/practiceVoice'
import PracticeSpeedControl, { clampPracticeRate } from './social-fluency/components/practice/PracticeSpeedControl'
import { SpotArtwork } from './social-fluency/components/SpotArtwork'
import { VocabIllustration, resolveDistinctVocabScenes } from './social-fluency/components/VocabIllustration'
import { recordRecall } from './planner/schedule'
import { useExamShadowingStore } from './examShadowingStore'
import './social-fluency/components/practice/practice-clean.css'
import './social-fluency/components/practice/practice-speed.css'
import './vocabulary-practice-cards.css'
import './exam-shadowing.css'

const SPEED_STORAGE_KEY = 'artico-practice-speed:v1'
const ARTICLE_RX = /^(der|die|das)\s+(.+)$/

function readInitialRate() {
  if (typeof window === 'undefined') return 1.0
  try {
    const raw = window.localStorage.getItem(SPEED_STORAGE_KEY)
    if (!raw) return 1.0
    const parsed = Number(raw)
    return Number.isFinite(parsed) ? clampPracticeRate(parsed) : 1.0
  } catch {
    return 1.0
  }
}

function GermanText({ text, colorArticle = false }) {
  if (!colorArticle || typeof text !== 'string') return <span lang="de">{text}</span>
  const m = text.match(ARTICLE_RX)
  if (!m) return <span lang="de">{text}</span>
  return (
    <span lang="de">
      <span className={`ex-art ex-art-${m[1]}`}>{m[1]}</span> {m[2]}
    </span>
  )
}

const SearchSvg = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="6.5" />
    <path d="m20 20-4.3-4.3" />
  </svg>
)

const SpeakerSvg = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M11 5 6 9H3v6h3l5 4V5Z" />
    <path d="M15 9a4 4 0 0 1 0 6" />
    <path d="M18 6.5a8 8 0 0 1 0 11" />
  </svg>
)

const CheckTickSvg = () => (
  <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3.2 8.4 6.5 11.6 12.8 4.8" />
  </svg>
)

const BookmarkSvg = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 4.5h12a1.5 1.5 0 0 1 1.5 1.5v14.5L12 16l-7.5 4.5V6A1.5 1.5 0 0 1 6 4.5Z" />
  </svg>
)

const CompleteBadgeSvg = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
)

const LoopArrowsSvg = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M17 2.5 21 6.5l-4 4" />
    <path d="M3 11.5v-1a4 4 0 0 1 4-4h14" />
    <path d="m7 21.5-4-4 4-4" />
    <path d="M21 12.5v1a4 4 0 0 1-4 4H3" />
  </svg>
)

const PlaybackSvg = ({ stop }) => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
    {stop ? <rect x="1.5" y="1.5" width="9" height="9" rx="1.25" /> : <path d="M1.5.5v11L11 6Z" />}
  </svg>
)

const MicSvg = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
    <rect x="8.5" y="2" width="7" height="12" rx="3.5" />
    <path d="M5 10.5a7 7 0 0 0 14 0M12 18v4M9 22h6" />
  </svg>
)

function buildChapterItems(examId, chapterNum, shadowing, lesson, chapterScene, chapterSeed) {
  const num = String(chapterNum).padStart(2, '0')
  const phraseList = Array.isArray(shadowing?.phrases) ? shadowing.phrases : []
  const phrases = phraseList.map((p, idx) => ({
    id: p.id,
    kind: 'phrase',
    de: p.de,
    en: p.en,
    ne: p.ne,
    scene: p.scene || chapterScene || 'hello-wave',
    seed: chapterSeed + idx * 17 + 3,
    essential: Boolean(p.essential),
  }))

  const vocabList = Array.isArray(lesson?.vocabulary) ? lesson.vocabulary : []
  const topicSlug = `${examId}-${num}`
  const vocabScenes = resolveDistinctVocabScenes(
    vocabList.map((v) => ({ word: v.en, meaningEn: v.en })),
    topicSlug,
  )

  const vocab = vocabList.map((v, idx) => ({
    id: `${examId}-k${Number(num)}-v${String(idx + 1).padStart(2, '0')}`,
    kind: 'vocab',
    de: v.de,
    plural: v.plural || '',
    en: v.en,
    ne: v.ne,
    vocabScene: vocabScenes[idx],
    topicSlug,
    essential: false,
  }))

  return { phrases, vocab, all: [...phrases, ...vocab] }
}

function ItemArtwork({ item, className }) {
  if (item.kind === 'vocab') {
    return (
      <div className={className ? `prac-art-wrap ${className}` : 'prac-art-wrap'} aria-hidden="true">
        <VocabIllustration
          word={item.en}
          meaningEn={item.en}
          topicSlug={item.topicSlug}
          sceneOverride={item.vocabScene}
        />
      </div>
    )
  }
  return (
    <div className={className ? `prac-art-wrap ${className}` : 'prac-art-wrap'} aria-hidden="true">
      <SpotArtwork scene={item.scene} framing="spot" seed={item.seed} />
    </div>
  )
}

function PickerTile({ item, selected, rating, playing, ne, lang, ui, onToggle, onPreview }) {
  const ratingText =
    rating === 'needs-work' ? ui.needsWork
      : rating === 'practicing' ? ui.practicing
        : rating === 'comfortable' ? ui.comfortable
          : ''
  const meaning = ne ? item.ne : item.en

  return (
    <article
      className={`prac-phrase-tile ex-shadow-tile${selected ? ' is-selected' : ''}`}
      onClick={() => onToggle(item.id)}
    >
      <div className="prac-tile-media">
        <ItemArtwork item={item} />

        {rating && (
          <span
            className={`prac-tile-status-dot is-${rating}`}
            title={ratingText}
            aria-label={ratingText}
          />
        )}

        <label className="prac-tile-check-wrap" onClick={(e) => e.stopPropagation()}>
          <input
            type="checkbox"
            checked={selected}
            onChange={() => onToggle(item.id)}
            aria-label={item.de}
          />
          <span className="prac-tile-check" aria-hidden="true">
            {selected && <CheckTickSvg />}
          </span>
        </label>
      </div>

      <div className="prac-tile-body">
        <div className="ex-shadow-tile-copy">
          <span className="prac-tile-phrase">
            <GermanText text={item.de} colorArticle={item.kind === 'vocab'} />
          </span>
          {item.plural && (
            <span className="ex-shadow-tile-pl" lang="de">{item.plural}</span>
          )}
          {meaning && (
            <span className="ex-shadow-tile-mean" lang={lang}>{meaning}</span>
          )}
        </div>

        <button
          type="button"
          className={`prac-tile-audio${playing ? ' is-playing' : ''}`}
          onClick={(e) => {
            e.stopPropagation()
            onPreview(item)
          }}
          title={item.kind === 'vocab' ? ui.hearWordLabel : ui.listen}
          aria-label={`${item.kind === 'vocab' ? ui.hearWordLabel : ui.listen}: ${item.de}`}
        >
          <SpeakerSvg />
        </button>
      </div>
    </article>
  )
}

function ShadowFocusSession({
  chapterKey,
  items,
  ne,
  lang,
  ui,
  ratings,
  isSaved,
  needsWorkCount,
  nextChapterHref,
  onRate,
  onToggleSave,
  onExit,
  onRetryNeedsWork,
}) {
  const [index, setIndex] = useState(0)
  const [hidden, setHidden] = useState(false)
  const [completed, setCompleted] = useState(false)
  const [audio, setAudio] = useState(idle)
  const [voice, setVoice] = useState(emptyVoice)
  // Shadowing defaults to pausing after each German line so Lakshmi has a beat to repeat aloud.
  const [speakingPause, setSpeakingPause] = useState(true)
  const [speechRate, setSpeechRate] = useState(readInitialRate)
  const [speedOpen, setSpeedOpen] = useState(false)
  const phraseId = useId()

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(SPEED_STORAGE_KEY, speechRate.toFixed(2))
      } catch {
        /* ignore */
      }
    }
  }, [speechRate])

  useEffect(() => {
    setIndex(0)
    setCompleted(false)
    setSpeedOpen(false)
  }, [chapterKey, items])

  const item = items[index] ?? items[0]
  const targetSpoken = item?.de ?? ''

  const player = useMemo(
    () => createPracticePlayback(`exam-shadow-${item?.id}`, targetSpoken, setAudio),
    [item?.id, targetSpoken],
  )
  const recorder = useMemo(() => createPracticeVoice(player.stop, setVoice), [player])

  const stopAll = useCallback(() => {
    player.stop()
    recorder.clear()
  }, [player, recorder])

  useEffect(() => {
    player.configure(speechRate, speakingPause)
  }, [player, speechRate, speakingPause])

  useEffect(() => {
    if (completed) return
    const stopWhenHidden = () => {
      if (document.hidden) {
        player.stop()
        recorder.interrupt()
      }
    }
    document.addEventListener('visibilitychange', stopWhenHidden)
    window.addEventListener('pagehide', stopAll)
    if (targetSpoken) player.toggleListen(true)
    return () => {
      document.removeEventListener('visibilitychange', stopWhenHidden)
      window.removeEventListener('pagehide', stopAll)
      stopAll()
    }
  }, [player, recorder, completed, targetSpoken, stopAll])

  const handleToggleListen = useCallback(() => {
    recorder.interrupt()
    player.toggleListen()
  }, [recorder, player])

  const handleToggleLoop = useCallback(() => {
    recorder.interrupt()
    player.toggleLoop()
  }, [recorder, player])

  const handlePrev = useCallback(() => {
    if (index <= 0) return
    stopAll()
    setSpeedOpen(false)
    setIndex((n) => Math.max(0, n - 1))
  }, [index, stopAll])

  const handleNextOrFinish = useCallback(() => {
    stopAll()
    setSpeedOpen(false)
    if (index + 1 < items.length) {
      setIndex((n) => n + 1)
    } else {
      setCompleted(true)
    }
  }, [index, items.length, stopAll])

  const handleExit = useCallback(() => {
    stopAll()
    setSpeedOpen(false)
    onExit()
  }, [onExit, stopAll])

  useEffect(() => {
    if (completed || !item) return
    const onKeyDown = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const target = e.target
      const tag = target?.tagName
      const checkbox = target instanceof HTMLInputElement && target.type === 'checkbox'
      if ((tag === 'INPUT' && !checkbox) || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) {
        return
      }
      if (e.code === 'Space' || e.key === ' ') {
        if (tag === 'BUTTON' || checkbox) return
        e.preventDefault()
        handleToggleListen()
        return
      }
      if (e.key === 'l' || e.key === 'L') {
        e.preventDefault()
        handleToggleLoop()
        return
      }
      if (e.key === 'h' || e.key === 'H') {
        e.preventDefault()
        setHidden((h) => !h)
        return
      }
      if (e.key === '1') {
        e.preventDefault()
        onRate(item.id, 'needs-work')
        return
      }
      if (e.key === '2') {
        e.preventDefault()
        onRate(item.id, 'practicing')
        return
      }
      if (e.key === '3') {
        e.preventDefault()
        onRate(item.id, 'comfortable')
        return
      }
      if (e.key === 'ArrowLeft' && index > 0) {
        e.preventDefault()
        handlePrev()
        return
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault()
        handleNextOrFinish()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [completed, handleNextOrFinish, handlePrev, handleToggleListen, handleToggleLoop, index, item, onRate])

  if (!item) return null

  if (completed) {
    return (
      <div className="ip-session prac-focus-wrap">
        <section className="ip-complete" aria-labelledby="ex-shadow-complete-heading">
          <div className="ip-complete-icon" aria-hidden="true">
            <CompleteBadgeSvg />
          </div>
          <h2 id="ex-shadow-complete-heading">{ne ? 'अभ्यास पूरा भयो' : 'Session complete'}</h2>
          <p>
            {items.length} {ne ? 'वाक्य र शब्द अभ्यास गरियो' : 'items shadowed'}
          </p>

          <div className="ip-complete-actions">
            {needsWorkCount > 0 && (
              <button
                type="button"
                className="ip-secondary"
                onClick={() => {
                  stopAll()
                  onRetryNeedsWork()
                }}
              >
                {ui.needsWork} ({needsWorkCount})
              </button>
            )}
            <button
              type="button"
              className="ip-secondary"
              onClick={() => {
                stopAll()
                setIndex(0)
                setCompleted(false)
              }}
            >
              {ne ? 'फेरि अभ्यास गर्नुहोस्' : 'Practice again'}
            </button>
            <button type="button" className="ip-secondary" onClick={handleExit}>
              {ui.changeSelection}
            </button>
          </div>

          {nextChapterHref && (
            <div className="ex-shadow-complete-next">
              <a className="ip-primary" href={nextChapterHref} onClick={() => stopAll()}>
                {ne ? 'अर्को अध्याय' : 'Next chapter'} →
              </a>
            </div>
          )}
        </section>
      </div>
    )
  }

  const saved = isSaved(item.id)
  const currentRating = ratings[item.id]
  const progressPercent = Math.min(100, ((index + 1) / items.length) * 100)
  const recording = voice.status === 'recordingVoice'
  const requesting = voice.status === 'micRequest'
  const playingVoice = voice.status === 'playingVoice'
  const cue = voice.status !== 'idle' ? ui[voice.status]
    : audio.yourTurn ? ui.repeatNow
      : audio.mode === 'loop' ? ui.listeningLoop
        : audio.mode === 'listen' ? ui.playingAudio : ''
  const tone = playingVoice || audio.yourTurn ? 'repeat'
    : voice.status === 'idle' || requesting ? 'listen' : 'record'
  const meaning = ne ? item.ne : item.en

  return (
    <div className="ip-session prac-focus-wrap">
      <div className="ip-session-top">
        <button type="button" className="ip-text-button ex-shadow-back-btn" onClick={handleExit}>
          ← {ui.changeSelection}
        </button>
        <span className="prac-focus-counter">
          {index + 1} / {items.length}
        </span>
      </div>

      <div className="ip-session-position" aria-hidden="true">
        <span style={{ width: `${progressPercent}%` }} />
      </div>

      <div className="ip-focus-card ar-v3-focus-card prac-focus-card">
        <div className="prac-focus-top-row">
          <button
            type="button"
            className="prac-hide-pill"
            aria-expanded={!hidden}
            aria-controls={phraseId}
            aria-keyshortcuts="H"
            onClick={() => setHidden((h) => !h)}
          >
            {hidden ? ui.showExpression : ui.hideExpression}
          </button>

          <button
            type="button"
            className={`ip-save ex-shadow-save${saved ? ' is-saved' : ''}`}
            aria-pressed={saved}
            onClick={() => onToggleSave(item.id)}
          >
            <BookmarkSvg />
            <span>{saved ? (ne ? 'सेभ भयो' : 'Saved') : (ne ? 'सेभ' : 'Save')}</span>
          </button>
        </div>

        <ItemArtwork item={item} className="prac-focus-artwork" />

        <div className="prac-phrase-body">
          <div className="prac-cue-slot" role="status" aria-atomic="true" lang={lang}>
            {cue && (
              <span className={`prac-cue is-${tone}`}>
                <span className="prac-cue-dot" aria-hidden="true" />
                {cue}
              </span>
            )}
          </div>
          <h2
            key={item.id}
            id={phraseId}
            className={`ip-focus-phrase prac-focus-phrase${item.kind === 'vocab' ? ' is-vocab-word' : ''}`}
            lang="de"
            aria-hidden={hidden}
          >
            <GermanText text={item.de} colorArticle={item.kind === 'vocab'} />
          </h2>
          {item.plural && !hidden && (
            <p className="ex-shadow-focus-pl" lang="de">{item.plural}</p>
          )}
          {meaning && (
            <p className="ex-shadow-focus-mean" lang={lang}>{meaning}</p>
          )}
        </div>

        <div className="ip-session-audio ar-practice-controls prac-audio-row">
          <button type="button" className="ip-listen" onClick={handleToggleListen}>
            <PlaybackSvg stop={audio.mode === 'listen'} />
            {audio.mode === 'listen' ? ui.stopAudio : ui.listen}
          </button>

          <button
            type="button"
            className={`ip-secondary ar-loop-btn${audio.mode === 'loop' ? ' is-active' : ''}`}
            aria-pressed={audio.mode === 'loop'}
            onClick={handleToggleLoop}
          >
            {audio.mode === 'loop' ? <PlaybackSvg stop /> : <LoopArrowsSvg />}
            <span>{audio.mode === 'loop' ? ui.stopLoop : ui.shadowLoop}</span>
          </button>

          <PracticeSpeedControl
            ui={ui}
            rate={speechRate}
            setRate={setSpeechRate}
            open={speedOpen}
            onOpenChange={setSpeedOpen}
          />

          <div className="prac-voice-controls">
            <button
              type="button"
              className="ip-secondary prac-record"
              aria-pressed={recording}
              onClick={recorder.toggleRecord}
            >
              {recording ? <PlaybackSvg stop /> : <MicSvg />}
              {recording ? ui.stopRecording : requesting ? ui.cancelRecording : ui.recordVoice}
            </button>
            {voice.hasClip && (
              <button
                type="button"
                className="ip-secondary prac-my-voice"
                aria-pressed={playingVoice}
                disabled={recording || requesting}
                onClick={recorder.togglePlayback}
              >
                <PlaybackSvg stop={playingVoice} />
                {playingVoice ? ui.stopAudio : ui.playMyVoice}
              </button>
            )}
          </div>
        </div>

        {audio.mode === 'loop' && (
          <div className="ar-loop-status">
            <span className="ar-loop-count">
              {audio.yourTurn ? ui.shadowYourTurn : ui.shadowLoop} ×{audio.count}
            </span>
            <label>
              <input
                type="checkbox"
                checked={speakingPause}
                onChange={(e) => setSpeakingPause(e.target.checked)}
              />
              {ui.pauseForMe}
            </label>
          </div>
        )}
        {audio.failed && <p className="ex-shadow-audio-err" role="status">{ui.audioUnavailable}</p>}

        <div className="prac-rating-bar" role="group" aria-label={ui.rateHowItFelt}>
          <button
            type="button"
            className="prac-rate-pill is-needs-work"
            aria-pressed={currentRating === 'needs-work'}
            onClick={() => onRate(item.id, currentRating === 'needs-work' ? null : 'needs-work')}
          >
            <span className="ip-rating-dot" aria-hidden="true" />
            <span>{ui.needsWork}</span>
          </button>

          <button
            type="button"
            className="prac-rate-pill is-practicing"
            aria-pressed={currentRating === 'practicing'}
            onClick={() => onRate(item.id, currentRating === 'practicing' ? null : 'practicing')}
          >
            <span className="ip-rating-dot" aria-hidden="true" />
            <span>{ui.practicing}</span>
          </button>

          <button
            type="button"
            className="prac-rate-pill is-comfortable"
            aria-pressed={currentRating === 'comfortable'}
            onClick={() => onRate(item.id, currentRating === 'comfortable' ? null : 'comfortable')}
          >
            <span className="ip-rating-dot" aria-hidden="true" />
            <span>{ui.comfortable}</span>
          </button>
        </div>
      </div>

      <div className="ip-session-nav prac-session-nav">
        <button
          type="button"
          className="ip-secondary"
          disabled={index === 0}
          onClick={handlePrev}
        >
          ← {ui.prevCard}
        </button>
        <button type="button" className="ip-primary" onClick={handleNextOrFinish}>
          {index + 1 >= items.length ? (ne ? 'समाप्त' : 'Finish') : ui.nextCard} →
        </button>
      </div>
    </div>
  )
}

export default function ExamShadowingPractice({
  examId,
  chapterNum,
  shadowing,
  lesson,
  chapterScene,
  chapterSeed,
  nextChapterHref,
  activeLanguage,
  ne,
}) {
  const lang = ne ? 'ne' : 'en'
  const ui = UI_STRINGS[lang] || UI_STRINGS.en
  const chapterKey = `${examId}:${String(chapterNum).padStart(2, '0')}`

  const { selectedByChapter, ratings, isSaved, setSelected, setRating, toggleSaved } = useExamShadowingStore()

  const { phrases, vocab, all } = useMemo(
    () => buildChapterItems(examId, chapterNum, shadowing, lesson, chapterScene, chapterSeed),
    [examId, chapterNum, shadowing, lesson, chapterScene, chapterSeed],
  )

  const byId = useMemo(() => new Map(all.map((it) => [it.id, it])), [all])

  const essentialIds = useMemo(() => {
    const core = phrases.filter((p) => p.essential).map((p) => p.id)
    if (core.length > 0) return core
    return phrases.slice(0, Math.min(8, phrases.length)).map((p) => p.id)
  }, [phrases])

  const selectedIds = useMemo(() => {
    const stored = selectedByChapter[chapterKey]
    if (stored !== undefined) {
      const valid = stored.filter((id) => byId.has(id))
      if (stored.length > 0 && valid.length === 0) return essentialIds
      const set = new Set(valid)
      return all.filter((it) => set.has(it.id)).map((it) => it.id)
    }
    const set = new Set(essentialIds)
    return all.filter((it) => set.has(it.id)).map((it) => it.id)
  }, [selectedByChapter, chapterKey, byId, essentialIds, all])

  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds])

  const [scope, setScope] = useState('all')
  const [query, setQuery] = useState('')
  const [playingId, setPlayingId] = useState(null)
  const [sessionActive, setSessionActive] = useState(false)
  const [sessionIds, setSessionIds] = useState([])
  const [sessionNonce, setSessionNonce] = useState(0)

  useEffect(() => {
    stopSpeech()
    setPlayingId(null)
    setSessionActive(false)
    setScope('all')
    setQuery('')
    return () => stopSpeech()
  }, [chapterKey])

  const counts = useMemo(() => {
    let needsWork = 0
    let practicing = 0
    let comfortable = 0
    let saved = 0
    for (const it of all) {
      const r = ratings[it.id]
      if (r === 'needs-work') needsWork++
      else if (r === 'practicing') practicing++
      else if (r === 'comfortable') comfortable++
      if (isSaved(it.id)) saved++
    }
    return {
      all: all.length,
      essential: essentialIds.length,
      phrases: phrases.length,
      vocab: vocab.length,
      needsWork,
      practicing,
      comfortable,
      saved,
    }
  }, [all, essentialIds.length, phrases.length, vocab.length, ratings, isSaved])

  const essentialSet = useMemo(() => new Set(essentialIds), [essentialIds])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return all.filter((it) => {
      if (q) {
        return (
          it.de.toLowerCase().includes(q)
          || (it.plural && it.plural.toLowerCase().includes(q))
          || it.en.toLowerCase().includes(q)
          || it.ne.toLowerCase().includes(q)
        )
      }
      if (scope === 'essential') return essentialSet.has(it.id)
      if (scope === 'phrases') return it.kind === 'phrase'
      if (scope === 'vocab') return it.kind === 'vocab'
      if (scope === 'saved') return isSaved(it.id)
      if (scope === 'needs-work' || scope === 'practicing' || scope === 'comfortable') {
        return ratings[it.id] === scope
      }
      return true
    })
  }, [all, query, scope, essentialSet, ratings, isSaved])

  const filteredPhrases = useMemo(() => filtered.filter((it) => it.kind === 'phrase'), [filtered])
  const filteredVocab = useMemo(() => filtered.filter((it) => it.kind === 'vocab'), [filtered])

  const toggleItem = useCallback((id) => {
    const next = new Set(selectedIds)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    setSelected(chapterKey, all.filter((it) => next.has(it.id)).map((it) => it.id))
  }, [selectedIds, setSelected, chapterKey, all])

  const selectVisible = useCallback(() => {
    const next = new Set(selectedIds)
    for (const it of filtered) next.add(it.id)
    setSelected(chapterKey, all.filter((it) => next.has(it.id)).map((it) => it.id))
  }, [selectedIds, filtered, setSelected, chapterKey, all])

  const clearSelection = useCallback(() => {
    setSelected(chapterKey, [])
  }, [setSelected, chapterKey])

  const previewItem = useCallback((item) => {
    setPlayingId(item.id)
    speak(item.de, {
      recordingId: `exam-shadow-${item.id}`,
      voiceGender: 'female',
      onEnd: () => setPlayingId((cur) => (cur === item.id ? null : cur)),
      onCancel: () => setPlayingId((cur) => (cur === item.id ? null : cur)),
      onError: () => setPlayingId((cur) => (cur === item.id ? null : cur)),
    })
  }, [])

  const startSession = useCallback(() => {
    if (!selectedIds.length) return
    stopSpeech()
    setPlayingId(null)
    setSessionIds(selectedIds)
    setSessionNonce((n) => n + 1)
    setSessionActive(true)
  }, [selectedIds])

  const needsWorkIds = useMemo(
    () => all.filter((it) => ratings[it.id] === 'needs-work').map((it) => it.id),
    [all, ratings],
  )

  const retryNeedsWork = useCallback(() => {
    if (!needsWorkIds.length) return
    stopSpeech()
    setSelected(chapterKey, needsWorkIds)
    setSessionIds(needsWorkIds)
    setSessionNonce((n) => n + 1)
    setSessionActive(true)
  }, [needsWorkIds, setSelected, chapterKey])

  const sessionItems = useMemo(
    () => sessionIds.map((id) => byId.get(id)).filter(Boolean),
    [sessionIds, byId],
  )

  const handleRate = useCallback((id, rating) => {
    setRating(id, rating)
    recordRecall(id, rating)
  }, [setRating])

  if (!all.length) {
    return <p className="ex-empty">{ne ? 'अभ्यास वाक्यहरू लोड हुँदै छन्…' : 'Shadowing items loading…'}</p>
  }

  return (
    <div className="ex-shadow vpr ip-page prac-clean-root">
      {sessionActive && sessionItems.length > 0 ? (
        <ShadowFocusSession
          key={`${chapterKey}-${sessionNonce}`}
          chapterKey={chapterKey}
          items={sessionItems}
          ne={ne}
          lang={activeLanguage}
          ui={ui}
          ratings={ratings}
          isSaved={isSaved}
          needsWorkCount={needsWorkIds.length}
          nextChapterHref={nextChapterHref}
          onRate={handleRate}
          onToggleSave={toggleSaved}
          onExit={() => {
            stopSpeech()
            setSessionActive(false)
          }}
          onRetryNeedsWork={retryNeedsWork}
        />
      ) : (
        <section className="prac-picker-card" aria-labelledby="ex-shadow-picker-heading">
          <div className="prac-picker-header">
            <div className="prac-picker-title-wrap">
              <h2 id="ex-shadow-picker-heading">
                {ne ? 'दोहोर्‍याएर बोल्ने वाक्य र शब्द छान्नुहोस्' : 'Choose phrases & words to shadow'}
              </h2>
            </div>

            <button
              type="button"
              className="ip-primary prac-start-btn"
              disabled={selectedIds.length === 0}
              onClick={startSession}
            >
              <span>{ne ? 'छानिएका अभ्यास गर्नुहोस्' : 'Practice selected'}</span>
              <span className="ip-button-count">{selectedIds.length}</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="prac-toolbar">
            <div className="prac-scope-pills" role="group" aria-label={ne ? 'फिल्टर' : 'Filter items'}>
              <button
                type="button"
                className={`prac-pill${scope === 'all' && !query ? ' is-active' : ''}`}
                aria-pressed={scope === 'all' && !query}
                onClick={() => { setQuery(''); setScope('all') }}
              >
                {ui.practiceFilterAll} <span>{counts.all}</span>
              </button>

              {counts.essential > 0 && (
                <button
                  type="button"
                  className={`prac-pill${scope === 'essential' && !query ? ' is-active' : ''}`}
                  aria-pressed={scope === 'essential' && !query}
                  onClick={() => { setQuery(''); setScope('essential') }}
                >
                  {ne ? 'मुख्य' : 'Essential'} <span>{counts.essential}</span>
                </button>
              )}

              {counts.phrases > 0 && (
                <button
                  type="button"
                  className={`prac-pill${scope === 'phrases' && !query ? ' is-active' : ''}`}
                  aria-pressed={scope === 'phrases' && !query}
                  onClick={() => { setQuery(''); setScope('phrases') }}
                >
                  {ui.practiceFilterPhrases} <span>{counts.phrases}</span>
                </button>
              )}

              {counts.vocab > 0 && (
                <button
                  type="button"
                  className={`prac-pill${scope === 'vocab' && !query ? ' is-active' : ''}`}
                  aria-pressed={scope === 'vocab' && !query}
                  onClick={() => { setQuery(''); setScope('vocab') }}
                >
                  {ui.practiceFilterWords} <span>{counts.vocab}</span>
                </button>
              )}

              {counts.saved > 0 && (
                <button
                  type="button"
                  className={`prac-pill${scope === 'saved' && !query ? ' is-active' : ''}`}
                  aria-pressed={scope === 'saved' && !query}
                  onClick={() => { setQuery(''); setScope('saved') }}
                >
                  {ne ? 'सेभ गरिएका' : 'Saved'} <span>{counts.saved}</span>
                </button>
              )}

              {counts.needsWork > 0 && (
                <button
                  type="button"
                  className={`prac-pill${scope === 'needs-work' && !query ? ' is-active' : ''}`}
                  aria-pressed={scope === 'needs-work' && !query}
                  onClick={() => { setQuery(''); setScope('needs-work') }}
                >
                  {ui.needsWork} <span>{counts.needsWork}</span>
                </button>
              )}

              {counts.practicing > 0 && (
                <button
                  type="button"
                  className={`prac-pill${scope === 'practicing' && !query ? ' is-active' : ''}`}
                  aria-pressed={scope === 'practicing' && !query}
                  onClick={() => { setQuery(''); setScope('practicing') }}
                >
                  {ui.practicing} <span>{counts.practicing}</span>
                </button>
              )}

              {counts.comfortable > 0 && (
                <button
                  type="button"
                  className={`prac-pill${scope === 'comfortable' && !query ? ' is-active' : ''}`}
                  aria-pressed={scope === 'comfortable' && !query}
                  onClick={() => { setQuery(''); setScope('comfortable') }}
                >
                  {ui.comfortable} <span>{counts.comfortable}</span>
                </button>
              )}
            </div>

            <div className="prac-toolbar-right">
              <label className="prac-search">
                <SearchSvg />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={ne ? 'खोज्नुहोस्…' : 'Filter phrases & words…'}
                  aria-label={ne ? 'खोज्नुहोस्' : 'Filter phrases and words'}
                />
              </label>

              <div className="prac-quick-links">
                <button
                  type="button"
                  onClick={selectVisible}
                  disabled={filtered.length === 0}
                >
                  {ui.selectAll}
                </button>
                <button
                  type="button"
                  onClick={clearSelection}
                  disabled={selectedIds.length === 0}
                >
                  {ui.clearSelection}
                </button>
              </div>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="ip-empty prac-empty">
              <h3>{ne ? 'मिल्ने वाक्य वा शब्द भेटिएन।' : 'No matching phrases or words.'}</h3>
              <button
                type="button"
                className="ip-secondary"
                onClick={() => { setQuery(''); setScope('all') }}
              >
                {ui.practiceFilterAll}
              </button>
            </div>
          ) : (
            <div className="ex-shadow-sections">
              {filteredPhrases.length > 0 && (
                <div className="ex-shadow-section">
                  <div className="ex-shadow-sec-head">
                    <h3 lang="de">Sätze &amp; Redemittel</h3>
                    <span className="ex-shadow-sec-sub" lang={activeLanguage}>
                      {ne ? 'वाक्य र अभिव्यक्ति' : 'Phrases & Sentences'} · {filteredPhrases.length}
                    </span>
                  </div>
                  <div className="prac-visual-grid">
                    {filteredPhrases.map((it) => (
                      <PickerTile
                        key={it.id}
                        item={it}
                        selected={selectedSet.has(it.id)}
                        rating={ratings[it.id]}
                        playing={playingId === it.id}
                        ne={ne}
                        lang={activeLanguage}
                        ui={ui}
                        onToggle={toggleItem}
                        onPreview={previewItem}
                      />
                    ))}
                  </div>
                </div>
              )}

              {filteredVocab.length > 0 && (
                <div className="ex-shadow-section">
                  <div className="ex-shadow-sec-head">
                    <h3 lang="de">Wortschatz</h3>
                    <span className="ex-shadow-sec-sub" lang={activeLanguage}>
                      {ne ? 'शब्दकोश' : 'Vocabulary'} · {filteredVocab.length}
                    </span>
                  </div>
                  <div className="prac-visual-grid">
                    {filteredVocab.map((it) => (
                      <PickerTile
                        key={it.id}
                        item={it}
                        selected={selectedSet.has(it.id)}
                        rating={ratings[it.id]}
                        playing={playingId === it.id}
                        ne={ne}
                        lang={activeLanguage}
                        ui={ui}
                        onToggle={toggleItem}
                        onPreview={previewItem}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      )}
    </div>
  )
}
