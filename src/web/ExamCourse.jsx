import { useEffect, useMemo, useState } from 'react'
import { useLanguage } from './Language'
import Glyph from './Glyph'
import LessonModeSwitch, { lessonModeLabel } from './LessonModeSwitch'
import { findExamLevel } from '../content/exam/catalog'
import { redemittelForChapter, redemittelForLevel } from '../content/exam/redemittel'
import { findCoreLesson, findExamShadowing, findRedemittelGloss, getCachedExamLevelContent, loadExamLevelContent } from '../content/exam/coreLessons'
import { speak } from './social-fluency/lib/speech'
import { EXAM_SKILL_ART } from './examSkillArt'
import { SpotArtwork } from './social-fluency/components/SpotArtwork'
import { PersonAvatar } from './social-fluency/components/PersonAvatar'
import { VocabIllustration, resolveDistinctVocabScenes } from './social-fluency/components/VocabIllustration'
import ExamShadowingPractice from './ExamShadowingPractice'
import ExamOverview from './ExamOverview'
import GoetheSkillView from './exam-prep/GoetheSkillView'
import GoetheFullMockEngine from './exam-prep/GoetheFullMockEngine'
import GoetheAttemptsView from './exam-prep/GoetheAttemptsView'
import './exam-course.css'

const SKILLS = [
  { id: 'hoeren', de: 'Hören', en: 'Listening', ne: 'सुन्ने', art: 'skillListening' },
  { id: 'lesen', de: 'Lesen', en: 'Reading', ne: 'पढ्ने', art: 'skillReading' },
  { id: 'schreiben', de: 'Schreiben', en: 'Writing', ne: 'लेख्ने', art: 'skillWriting' },
  { id: 'sprechen', de: 'Sprechen', en: 'Speaking', ne: 'बोल्ने', art: 'skillSpeaking' },
]

const ARTICLE_RX = /^(der|die|das)\s+(.+)$/

function GermanWordText({ text }) {
  const m = typeof text === 'string' ? text.match(ARTICLE_RX) : null
  if (!m) return <span lang="de">{text}</span>
  return (
    <span lang="de">
      <span className={`ex-art ex-art-${m[1]}`}>{m[1]}</span> {m[2]}
    </span>
  )
}

function SpeakBtn({ text }) {
  const [active, setActive] = useState(false)
  return (
    <button
      type="button"
      className={`ex-speak-btn${active ? ' is-playing' : ''}`}
      aria-label={`Listen: ${text}`}
      onClick={() => {
        setActive(true)
        speak(text, {
          voiceGender: 'female',
          onEnd: () => setActive(false),
          onError: () => setActive(false),
          onCancel: () => setActive(false),
        })
      }}
    >
      <Glyph name="speaker" size={16} />
    </button>
  )
}

function RedemittelView({ exam, ne, contentReady }) {
  const byChapter = useMemo(() => redemittelForLevel(exam.id), [exam.id])
  const chapters = useMemo(() => Object.keys(byChapter).map(Number).sort((a, b) => a - b), [byChapter])
  const [selectedCh, setSelectedCh] = useState(0)
  const [query, setQuery] = useState('')

  useEffect(() => {
    setSelectedCh(0)
    setQuery('')
  }, [exam.id])

  const q = query.trim().toLowerCase()
  const visibleChapters = selectedCh ? [selectedCh] : chapters

  const sections = useMemo(() => {
    const out = []
    for (const ch of visibleChapters) {
      for (const sec of byChapter[ch] ?? []) {
        const phrases = q
          ? sec.phrases.filter((p) => {
              const g = findRedemittelGloss(exam.id, p)
              return p.toLowerCase().includes(q)
                || sec.topic.toLowerCase().includes(q)
                || (g?.en && g.en.toLowerCase().includes(q))
                || (g?.ne && g.ne.toLowerCase().includes(q))
            })
          : sec.phrases
        if (phrases.length) out.push({ ch, topic: sec.topic, phrases })
      }
    }
    return out
  }, [exam.id, visibleChapters, byChapter, q, contentReady])

  return (
    <div className="ex-workspace">
      <div className="ex-rm-head">
        <div>
          <h1 className="ex-title" lang="de">Redemittel</h1>
          <p className="ex-support-sub" lang={ne ? 'ne' : 'en'}>{ne ? 'उपयोगी वाक्यांश' : 'Useful phrases'}</p>
        </div>
        <input
          type="search"
          className="ex-rm-search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={ne ? 'वाक्यांश खोज्नुहोस्' : 'Find a phrase'}
          aria-label={ne ? 'वाक्यांश खोज्नुहोस्' : 'Find a phrase'}
        />
      </div>

      <div className="ex-rm-pills">
        <button
          type="button"
          className={`ex-rm-pill${selectedCh === 0 ? ' is-active' : ''}`}
          onClick={() => setSelectedCh(0)}
        >
          {ne ? 'सबै' : 'All'}
        </button>
        {chapters.map((ch) => (
          <button
            key={ch}
            type="button"
            className={`ex-rm-pill${selectedCh === ch ? ' is-active' : ''}`}
            onClick={() => setSelectedCh(ch)}
          >
            {String(ch).padStart(2, '0')}
          </button>
        ))}
      </div>

      {sections.length ? sections.map((sec, i) => (
        <section key={`${sec.ch}-${sec.topic}-${i}`} className="ex-rm-section">
          <h2 className="ex-subhead" lang="de">{sec.topic}</h2>
          <div className="ex-list">
            {sec.phrases.map((phrase, pi) => {
              const gloss = findRedemittelGloss(exam.id, phrase)
              return (
                <div key={`${phrase}-${pi}`} className="ex-list-row ex-rm-row">
                  <SpeakBtn text={phrase} />
                  <div className="ex-rm-body">
                    <span className="ex-rm-phrase" lang="de">{phrase}</span>
                    {gloss && <span className="ex-rm-gloss" lang={ne ? 'ne' : 'en'}>{ne ? gloss.ne : gloss.en}</span>}
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      )) : (
        <p className="ex-empty">{ne ? 'मिल्ने वाक्यांश भेटिएन।' : 'No matching phrases.'}</p>
      )}
    </div>
  )
}

function ChapterVocabularyGrid({ items, topicSlug, activeLanguage, ne }) {
  const scenes = useMemo(
    () => resolveDistinctVocabScenes(items.map((v) => ({ word: v.en, meaningEn: v.en })), topicSlug),
    [items, topicSlug],
  )
  return (
    <div className="ex-vocab-grid">
      {items.map((v, vi) => (
        <article key={`${v.de}-${vi}`} className="ex-vocab-card">
          <div className="ex-vocab-art" aria-hidden="true">
            <VocabIllustration
              word={v.en}
              meaningEn={v.en}
              topicSlug={topicSlug}
              sceneOverride={scenes[vi]}
            />
          </div>
          <div className="ex-vocab-copy">
            <strong className="ex-vocab-de">
              <GermanWordText text={v.de} />
            </strong>
            {v.plural && <span className="ex-vocab-pl" lang="de">{v.plural}</span>}
            <span className="ex-vocab-mean" lang={activeLanguage}>{ne ? v.ne : v.en}</span>
          </div>
          <SpeakBtn text={v.de} />
        </article>
      ))}
    </div>
  )
}

export default function ExamCourse({ route }) {
  const { activeLanguage } = useLanguage()
  const ne = activeLanguage === 'ne'
  const exam = findExamLevel(route.exam)
  const examId = exam?.id ?? null
  const [loadedLevel, setLoadedLevel] = useState(() => (examId && getCachedExamLevelContent(examId) ? examId : null))
  const [loadFailed, setLoadFailed] = useState(false)

  useEffect(() => {
    setLoadFailed(false)
    if (!examId) return
    if (getCachedExamLevelContent(examId)) {
      setLoadedLevel(examId)
      return
    }
    let cancelled = false
    loadExamLevelContent(examId).then(() => {
      if (!cancelled) setLoadedLevel(examId)
    }).catch(() => {
      if (!cancelled) setLoadFailed(true)
    })
    return () => { cancelled = true }
  }, [examId])

  if (!exam) return null
  const contentReady = loadedLevel === exam.id || Boolean(getCachedExamLevelContent(exam.id)) || loadFailed

  const area = route.area || 'home'
  const mode = route.view === 'practice' ? 'practice' : 'study'
  const base = `#/application/exam/${exam.id}`

  if (area === 'home') {
    return (
      <div className="ex-workspace" lang={activeLanguage}>
        <h1 className="ex-title">Goethe {exam.code}</h1>

        <section className="ex-core-hero" aria-label={ne ? 'मुख्य कोर्स' : 'Core Course'}>
          <div className="ex-core-copy">
            <h2>{ne ? 'मुख्य कोर्स' : 'Core Course'}</h2>
            <div className="ex-core-actions">
              <a className="ex-core-primary" href={`${base}/core/study`}>
                <Glyph name="book" size={18} />
                {ne ? 'अध्ययन' : 'Study'}
                <Glyph name="arrow" size={17} />
              </a>
              <a className="ex-core-secondary" href={`${base}/core/practice`}>
                <Glyph name="headphones" size={18} />
                {ne ? 'अभ्यास' : 'Practice'}
              </a>
            </div>
          </div>
          <a className="ex-core-art" href={`${base}/core/study`} tabIndex={-1} aria-hidden="true">
            <img alt="" src={EXAM_SKILL_ART.coreCourse} />
          </a>
        </section>

        <div className="ex-skill-grid">
          {SKILLS.map((skill) => (
            <a key={skill.id} className="ex-tile" data-skill={skill.id} href={`${base}/${skill.id}/study`}>
              <div>
                <div className="ex-tile-title">
                  <h2 lang="de">{skill.de}</h2>
                  <span className="ex-tile-support" lang={activeLanguage}>{ne ? skill.ne : skill.en}</span>
                </div>
                <Glyph name="arrow" size={22} />
              </div>
              <img alt="" src={EXAM_SKILL_ART[skill.art]} />
            </a>
          ))}
        </div>

        <a className="ex-home-row" href={`${base}/mock/practice`}>
          <Glyph name="check" size={23} />
          <strong>{ne ? 'नमुना परीक्षाहरू' : 'Mock Tests'}</strong>
          <Glyph name="arrow" size={20} />
        </a>

        <a className="ex-home-row" href={`${base}/overview/study`}>
          <Glyph name="compass" size={23} />
          <strong>{ne ? `Goethe ${exam.code} बारे` : `Everything about Goethe ${exam.code}`}</strong>
          <Glyph name="arrow" size={20} />
        </a>
      </div>
    )
  }

  if (area === 'core') {
    const activeMod = route.module
      ? exam.coreModules.find((m) => m.num === route.module)
      : null

    if (activeMod) {
      const modIdx = exam.coreModules.findIndex((m) => m.num === activeMod.num)
      const prevMod = modIdx > 0 ? exam.coreModules[modIdx - 1] : null
      const nextMod = modIdx >= 0 && modIdx < exam.coreModules.length - 1 ? exam.coreModules[modIdx + 1] : null
      const lesson = findCoreLesson(exam.id, activeMod.num)
      const shadowing = findExamShadowing(exam.id, activeMod.num)
      const chRedemittel = redemittelForChapter(exam.id, Number(activeMod.num))
      const chapterScene = lesson?.scene || activeMod.scene || 'hello-wave'
      const chapterSeed = (modIdx + 1) * 13 + exam.id.charCodeAt(0)

      return (
        <div className="ex-workspace" lang={activeLanguage}>
          <div className="ex-skill-head">
            <div>
              <h1 lang="de">{activeMod.num} · {activeMod.de}</h1>
              <LessonModeSwitch
                mode={mode}
                studyHref={`${base}/core/study/${activeMod.num}`}
                practiceHref={`${base}/core/practice/${activeMod.num}`}
                study={ne ? 'अध्ययन' : 'Study'}
                practice={ne ? 'अभ्यास' : 'Practice'}
                label={lessonModeLabel(activeLanguage)}
              />
            </div>
            <div className="ex-chapter-hero-art" aria-hidden="true">
              <SpotArtwork scene={chapterScene} framing="spot" seed={chapterSeed} />
            </div>
          </div>

          {!contentReady ? (
            <p className="ex-empty" role="status">{ne ? 'पाठ लोड हुँदै छ…' : 'Loading chapter…'}</p>
          ) : mode === 'practice' ? (
            <ExamShadowingPractice
              examId={exam.id}
              chapterNum={activeMod.num}
              shadowing={shadowing}
              lesson={lesson}
              chapterScene={chapterScene}
              chapterSeed={chapterSeed}
              nextChapterHref={nextMod ? `${base}/core/practice/${nextMod.num}` : null}
              activeLanguage={activeLanguage}
              ne={ne}
            />
          ) : (
            <div className="ex-chapter-study">
              {lesson ? (
                <>
                  {lesson.dialogues.map((dlg, di) => (
                    <section key={dlg.id} className="ex-section ex-surface-card">
                      <div className="ex-card-head">
                        <h2 className="ex-subhead">
                          <span lang="de">{dlg.title}</span>
                          {dlg.support && <span className="ex-subhead-support" lang={activeLanguage}>{ne ? dlg.support.ne : dlg.support.en}</span>}
                        </h2>
                        {(dlg.scene || chapterScene) && (
                          <div className="ex-dlg-art" aria-hidden="true">
                            <SpotArtwork scene={dlg.scene || chapterScene} framing="spot" seed={chapterSeed + di + 1} />
                          </div>
                        )}
                      </div>
                      <div className="ex-list">
                        {dlg.turns.map((turn, i) => (
                          <div key={i} className="ex-turn-row">
                            <PersonAvatar avatar={turn.avatar} who={turn.speaker} speakerIndex={i % 2} size={36} className="ex-turn-avatar" />
                            <div className="ex-turn-body">
                              <span className="ex-turn-who" lang="de">{turn.speaker}</span>
                              <p className="ex-turn-de" lang="de">{turn.de}</p>
                              <p className="ex-turn-gloss" lang={activeLanguage}>{ne ? turn.ne : turn.en}</p>
                            </div>
                            <SpeakBtn text={turn.de} />
                          </div>
                        ))}
                      </div>
                    </section>
                  ))}

                  {lesson.grammar.map((g, gi) => (
                    <section key={`${g.title}-${gi}`} className="ex-section ex-surface-card">
                      <h2 className="ex-subhead">
                        <span lang="de">{g.title}</span>
                        {g.support && <span className="ex-subhead-support" lang={activeLanguage}>{ne ? g.support.ne : g.support.en}</span>}
                      </h2>
                      <p className="ex-gram-note" lang={activeLanguage}>{ne ? g.note.ne : g.note.en}</p>
                      <div className="ex-table-wrap">
                        <table className="ex-table" lang="de">
                          <thead>
                            <tr>{g.head.map((h) => <th key={h}>{h}</th>)}</tr>
                          </thead>
                          <tbody>
                            {g.rows.map((row, ri) => (
                              <tr key={ri}>{row.map((cell, ci) => <td key={ci}>{cell}</td>)}</tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      {g.examples?.length > 0 && (
                        <div className="ex-gram-examples">
                          {g.examples.map((ex, ei) => (
                            <div key={ei} className="ex-gram-example">
                              <SpeakBtn text={ex.de} />
                              <div className="ex-rm-body">
                                <span className="ex-rm-phrase" lang="de">{ex.de}</span>
                                <span className="ex-rm-gloss" lang={activeLanguage}>{ne ? ex.ne : ex.en}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </section>
                  ))}

                  <section className="ex-section">
                    <h2 className="ex-subhead">
                      <span lang="de">Wortschatz</span>
                      <span className="ex-subhead-support" lang={activeLanguage}>{ne ? 'शब्दकोश' : 'Vocabulary'}</span>
                    </h2>
                    <ChapterVocabularyGrid
                      items={lesson.vocabulary}
                      topicSlug={`${exam.id}-${activeMod.num}`}
                      activeLanguage={activeLanguage}
                      ne={ne}
                    />
                  </section>
                </>
              ) : (
                <>
                  {activeMod.topics?.length > 0 && (
                    <section className="ex-section">
                      <h2 className="ex-subhead">
                        <span lang="de">Teil A · Themen</span>
                        <span className="ex-subhead-support" lang={activeLanguage}>{ne ? 'विषयहरू' : 'Topics'}</span>
                      </h2>
                      <div className="ex-list">
                        {activeMod.topics.map((topic, ti) => (
                          <div key={topic} className="ex-list-row">
                            <span className="ex-list-num">A{ti + 1}</span>
                            <span className="ex-list-title" lang="de">{topic}</span>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {activeMod.grammar?.length > 0 && (
                    <section className="ex-section">
                      <h2 className="ex-subhead">
                        <span lang="de">Teil C · Grammatik</span>
                        <span className="ex-subhead-support" lang={activeLanguage}>{ne ? 'व्याकरण' : 'Grammar'}</span>
                      </h2>
                      <div className="ex-list">
                        {activeMod.grammar.map((gram, gi) => (
                          <div key={gram} className="ex-list-row">
                            <span className="ex-list-num">C{gi + 1}</span>
                            <span className="ex-list-title" lang="de">{gram}</span>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}
                </>
              )}

              {chRedemittel.length > 0 && (
                <section className="ex-section ex-surface-card">
                  <h2 className="ex-subhead">
                    <span lang="de">Teil D · Redemittel</span>
                    <span className="ex-subhead-support" lang={activeLanguage}>{ne ? 'उपयोगी वाक्यांश' : 'Useful phrases'}</span>
                  </h2>
                  {chRedemittel.map((sec, si) => (
                    <div key={`${sec.topic}-${si}`} className="ex-rm-group">
                      <h3 className="ex-rm-topic" lang="de">{sec.topic}</h3>
                      <div className="ex-list">
                        {sec.phrases.map((phrase, pi) => {
                          const gloss = findRedemittelGloss(exam.id, phrase)
                          return (
                            <div key={`${phrase}-${pi}`} className="ex-list-row ex-rm-row">
                              <SpeakBtn text={phrase} />
                              <div className="ex-rm-body">
                                <span className="ex-rm-phrase" lang="de">{phrase}</span>
                                {gloss && <span className="ex-rm-gloss" lang={activeLanguage}>{ne ? gloss.ne : gloss.en}</span>}
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  ))}
                </section>
              )}
            </div>
          )}

          <nav className="ex-chapter-pager" aria-label={ne ? 'अध्याय नेभिगेसन' : 'Chapter navigation'}>
            {prevMod ? (
              <a className="ex-core-secondary" href={`${base}/core/${mode}/${prevMod.num}`}>
                ← {prevMod.num}
              </a>
            ) : <span />}
            {nextMod && (
              <a className="ex-core-secondary" href={`${base}/core/${mode}/${nextMod.num}`}>
                {nextMod.num} →
              </a>
            )}
          </nav>
        </div>
      )
    }

    return (
      <div className="ex-workspace" lang={activeLanguage}>
        <div className="ex-skill-head">
          <div>
            <h1>{ne ? 'मुख्य कोर्स' : 'Core Course'}</h1>
            <LessonModeSwitch
              mode={mode}
              studyHref={`${base}/core/study`}
              practiceHref={`${base}/core/practice`}
              study={ne ? 'अध्ययन' : 'Study'}
              practice={ne ? 'अभ्यास' : 'Practice'}
              label={lessonModeLabel(activeLanguage)}
            />
          </div>
          <img alt="" src={EXAM_SKILL_ART.coreCourse} />
        </div>
        <div className="ex-list">
          {exam.coreModules.map((m, mi) => (
            <a key={m.id} className="ex-list-row ex-chapter-row" href={`${base}/core/${mode}/${m.num}`}>
              <span className="ex-chapter-thumb" aria-hidden="true">
                <SpotArtwork scene={m.scene || 'hello-wave'} framing="spot" seed={(mi + 1) * 13 + exam.id.charCodeAt(0)} />
              </span>
              <span className="ex-list-num">{m.num}</span>
              <span className="ex-list-title" lang="de">{m.de}</span>
              <Glyph name="chevronRight" size={19} />
            </a>
          ))}
        </div>
      </div>
    )
  }

  if (area === 'overview') {
    return <ExamOverview exam={exam} base={base} activeLanguage={activeLanguage} ne={ne} />
  }

  const activeSkill = SKILLS.find((s) => s.id === area)
  if (activeSkill) {
    return (
      <GoetheSkillView
        exam={exam}
        activeSkill={activeSkill}
        mode={mode}
        base={base}
        activeLanguage={activeLanguage}
        ne={ne}
      />
    )
  }

  if (area === 'mock') {
    return <GoetheFullMockEngine exam={exam} activeLanguage={activeLanguage} ne={ne} />
  }

  if (area === 'language') {
    return <RedemittelView exam={exam} ne={ne} contentReady={contentReady} />
  }

  return <GoetheAttemptsView exam={exam} activeLanguage={activeLanguage} ne={ne} />
}
