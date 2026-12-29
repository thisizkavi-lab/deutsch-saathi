import { useLanguage } from './Language'
import { isArticoIOS } from './iosCourseHost'
import { useEffect, useState } from 'react'
import { Button, Heading, Icon } from './components'
import CurriculumIcon, { foundationIcon } from './CurriculumIcon'
import { introductionAliases } from '../course/introductions'
import { parseVocabularyBookmark, vocabularyModeHref } from './vocabularyStudyMode'
import { learningStages } from './pathway'
import { foundationSteps, savedItems } from './content'
import ApplicationDirectory from './ApplicationDirectory'
import {
  VOCABULARY_CHAPTER_ID,
  socialUnits,
} from './social-fluency/catalog'
import { chapterLabels, socialChapterGermanTitle, socialChapterSupportTitle, socialPartAliases, socialPartLabel, socialUnitGermanTitle, socialUnitSupportTitle, topicLabels, unitLabels } from './social-fluency/navigationLabels'
import SocialMap from './social-fluency/SocialMap'
import './library-readable.css'
import CourseDirectory from './CourseDirectory'

const VOCABULARY_HINT = {
  en: 'Curated German vocabulary — every noun with der / die / das.',
  ja: 'German vocabulary.',
  ne: 'छानिएका जर्मन शब्दहरू — हरेक नाम der / die / das सहित।',
  zh: 'German vocabulary.',
  ko: 'German vocabulary.',
}

const GRAMMAR_HINT = {
  en: 'Curated German grammar (A1 to C2) with Nepali bridges.',
  ja: 'German grammar.',
  ne: 'A1 देखि C2 सम्मको जर्मन व्याकरण — नेपाली उदाहरणसहित।',
  zh: 'German grammar.',
  ko: 'German grammar.',
}

function CourseLesson({ href, number, iconName, title, support, titleLang = 'de', active = false, recommended = false }) {
  const { language, activeLanguage, t } = useLanguage()
  return (
    <a className={'rl-vertical-lesson' + (active ? ' is-current' : '')} href={href}
      aria-current={active ? 'location' : undefined}>
      <span className="rl-vertical-lesson-number">{number}</span>
      {iconName && <CurriculumIcon name={iconName} size={19} />}
      <span className="rl-vertical-lesson-title">
        <span className="rl-vertical-lesson-head">
          <span lang={titleLang}>{title}</span>
          {recommended && <small className="rl-lesson-recommended">{language === 'ja' ? 'おすすめ' : t('Recommended')}</small>}
        </span>
        {support && <span className="rl-vertical-lesson-support" lang={activeLanguage}>{support}</span>}
      </span>
      <span className="rl-vertical-arrow" aria-hidden="true" />
    </a>
  )
}

const foundation = learningStages.find(stage => stage.id === 'foundation')
const courseDetails = new Map([
  [foundation.overview, { id: foundation.id, title: foundation.title }],
  ['/courses?social', { id: 'social', title: 'Social Fluency' }],
  ['/courses?application', { id: 'application', title: 'Exam' }],
])

export function Courses({ route, ...props }) {
  const course = courseDetails.get(route.path)
  return course
    ? <CourseMap {...props} course={course} />
    : <CourseDirectory learning={props.learning} route={route} />
}

function CourseMap({ learning, course, onBrowseSocial }) {
  const { t, language, activeLanguage } = useLanguage()
  const application = course.id === 'application'
  const social = course.id === 'social'

  const currentLessonMatch = learning.last?.match(/\/lesson\/(\d+)/)
  const currentLessonNum = currentLessonMatch ? Number(currentLessonMatch[1]) : null

  const initialUnitIdx = socialUnits.findIndex((unit) =>
    currentLessonNum && currentLessonNum >= unit.lessonStart && currentLessonNum <= unit.lessonEnd,
  )
  const resolvedInitialUnit = initialUnitIdx >= 0 ? initialUnitIdx : 0
  const [selectedUnit, setSelectedUnit] = useState(socialUnits[resolvedInitialUnit]?.roman ?? 'I')
  const [search, setSearch] = useState('')
  useEffect(() => {
    if (social) onBrowseSocial?.()
  }, [social, onBrowseSocial])
  const query = search.trim().toLowerCase()
  const chapterNumberQuery = /^\d+$/.test(query) ? Number(query) : null
  const vocabularyTitle = t('Vocabulary')
  const grammarTitle = activeLanguage === 'ne' ? 'व्याकरण' : 'Grammar'
  const vocabularyMatches = Boolean(query) && (
    chapterNumberQuery === Number(VOCABULARY_CHAPTER_ID) ||
    ['vocabulary', '語彙', vocabularyTitle].some(label => label.toLowerCase().includes(query))
  )
  const grammarMatches = Boolean(query) && (
    ['grammar', 'grammatik', 'व्याकरण', grammarTitle].some(label => label.toLowerCase().includes(query))
  )

  const visibleUnits = query ? socialUnits.map((unit) => {
    const unitSearchable = [
      unit.roman,
      ...socialPartAliases(unit.roman),
      unit.title,
      ...Object.values(unit.localizedTitle ?? {}),
      ...Object.values(unitLabels[unit.roman] ?? {}),
    ].filter(Boolean).join(' ').toLowerCase()
    const unitMatches = Boolean(query) && unitSearchable.includes(query)

    const subunits = unit.subunits.map((subunit) => {
      const subSearchable = [
        subunit.letter,
        `${unit.roman}.${subunit.letter}`,
        subunit.title,
        ...Object.values(subunit.localizedTitle ?? {}),
        ...Object.values(topicLabels[`${unit.roman}.${subunit.letter}`] ?? {}),
      ].filter(Boolean).join(' ').toLowerCase()
      const subMatches = Boolean(query) && subSearchable.includes(query)

      const lessons = subunit.lessons.filter((lesson) => {
        if (chapterNumberQuery !== null) return lesson.lessonNumber === chapterNumberQuery
        if (unitMatches || subMatches) return true
        const searchable = [
          String(lesson.lessonNumber),
          lesson.id,
          lesson.title,
          ...Object.values(lesson.localizedTitle ?? {}),
          ...(typeof lesson.goal === 'string' ? [lesson.goal] : Object.values(lesson.goal ?? {})),
          ...Object.values(chapterLabels[lesson.lessonNumber] ?? {}),
        ].filter(Boolean).join(' ').toLowerCase()
        return searchable.includes(query)
      })

      return { ...subunit, lessons }
    }).filter((sub) => sub.lessons.length > 0)

    return { ...unit, subunits }
  }).filter((unit) => unit.subunits.length > 0) : socialUnits

  const socialLang = activeLanguage || language

  function lessonRows(lessons) {
    return lessons.map(lesson => (
      <CourseLesson key={lesson.id}
        href={'#/lesson/' + lesson.id + '/study'}
        number={lesson.id}
        title={socialChapterGermanTitle(lesson.lessonNumber)}
        support={socialChapterSupportTitle(lesson.lessonNumber, socialLang)}
        active={lesson.lessonNumber === currentLessonNum} />
    ))
  }

  return (
    <div className="aw-page aw-library-page rl-vertical-page">
      <div className="rl-map-header">
        <header className="path-heading"><h1 lang={activeLanguage}>{t(course.title)}</h1></header>
        {social && (
          <div className="rl-social-find">
            <label className="rl-vertical-search">
              <CurriculumIcon name="search" size={18} />
              <input type="search" value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={t('Find a chapter')} aria-label={t('Find a chapter')} />
            </label>
            <a className={'rl-social-vocabulary' + (vocabularyMatches ? ' is-match' : '')}
              href={`#/lesson/${VOCABULARY_CHAPTER_ID}/study`} title={VOCABULARY_HINT[socialLang] ?? VOCABULARY_HINT.en}>
              <CurriculumIcon name="book" size={17} />
              {vocabularyTitle}
            </a>
            <a className={'rl-social-vocabulary' + (grammarMatches ? ' is-match' : '')}
              href="#/grammar" title={GRAMMAR_HINT[socialLang] ?? GRAMMAR_HINT.en}>
              <CurriculumIcon name="abc" size={17} />
              {grammarTitle}
            </a>
          </div>
        )}
      </div>

      <div id="rl-course-content">
        {application ? <ApplicationDirectory embedded locked={isArticoIOS} /> : !social ? (
          <div className="rl-vertical-foundation">
            {foundation.lessonIds.map((id, i) => {
              const lesson = foundationSteps.find(item => item.id === id)
              if (!lesson) return null
              return <CourseLesson key={id}
                href={'#/foundation/' + id + '/study'}
                number={String(i + 1).padStart(2, '0')}
                iconName={foundationIcon(id)}
                title={lesson.de}
                support={activeLanguage === 'ne' ? lesson.ne : lesson.en}
                recommended={id === 'tongue-intro'}
                active={learning.last?.startsWith('/foundation/' + id + '/')} />
            })}
          </div>
        ) : (
          <div className="rl-vertical-social">
            {query ? (
              <div className="rl-chapter-results">
                {visibleUnits.map(unit => (
                  <section key={unit.roman}>
                    <h2>
                      <span>{socialPartLabel(unit.roman, socialLang)}</span>
                      <span className="rl-result-de" lang="de">{socialUnitGermanTitle(unit.roman)}</span>
                      <span className="rl-result-support" lang={socialLang}>{socialUnitSupportTitle(unit.roman, socialLang)}</span>
                    </h2>
                    {lessonRows(unit.subunits.flatMap(group => group.lessons))}
                  </section>
                ))}
                {!visibleUnits.length && !vocabularyMatches && !grammarMatches && (
                  <p className="rl-vertical-empty" role="status">{t('No chapters match. Try a shorter search.')}</p>
                )}
              </div>
            ) : (
              <SocialMap socialLang={socialLang}
                selectedUnit={selectedUnit}
                onUnitChange={setSelectedUnit} lessonRows={lessonRows} />
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export function PracticeLibrary({ learning }) {
  const { t } = useLanguage()
  return (
    <div className="aw-page aw-library-page">
      <Heading eyebrow={t("PRACTICE")} title={t("Give the words another go.")} />
      <p className="rl-intro"> {t("Choose a lesson, build your phrase set, and come back to it whenever you like.")} </p>
      <div className="rl-chapter-list">
        {learning.lastPractice && (
          <a href={`#${learning.lastPractice}`}>
            <strong>{t("Resume your last practice")}</strong>
            <Icon name="next" />
          </a>
        )}
        <a href="#/courses?social">
          <strong>{t("Conversation phrases")}</strong>
          <Icon name="next" />
        </a>
        <a href="#/foundation/tongue-intro/practice">
          <strong>{t("Sounds & tongue twisters")}</strong>
          <Icon name="next" />
        </a>
        <a href="#/saved">
          <strong>{t("Saved phrases")}</strong>
          <span>{learning.saved.length}</span>
          <Icon name="next" />
        </a>
      </div>
    </div>
  )
}

export function Saved({ learning, save }) {
  const { t } = useLanguage()
  const items = learning.saved
    .map((id) => learning.savedDetails[id] ?? savedItems[id])
    .filter(Boolean)
  return (
    <div className="aw-page aw-library-page">
      <Heading eyebrow={t("YOUR PHRASES")} title={t("Keep a useful phrase.")} />
      <p className="rl-intro">{t("A small collection of words you want to come back to.")}</p>
      {items.length ? (
        <div className="aw-saved-list">
          {items.map((item) => {
            const vocabulary = parseVocabularyBookmark(item.id)
            return <article key={item.id}>
              <p lang="en">{item.en}</p>
              <div className="aw-actions">
                {vocabulary ? (
                  <Button href={vocabularyModeHref(vocabulary.topic,'practice','review',vocabulary.word).slice(1)} variant="outline">
                    {t('Practice')} · {t('Vocabulary')}
                  </Button>
                ) : (item.chapter || introductionAliases[item.id]) && (
                  <Button
                    href={`/lesson/${item.chapter ?? '02'}/practice?line=${introductionAliases[item.id] ?? item.id}`}
                    variant="outline"
                  >
                    {t('Practice')} · {t('Chapter {id}', { id: item.chapter ?? '02' })}
                  </Button>
                )}
                <Button variant="quiet" onClick={() => save(item.id)}> {t("Remove")} </Button>
              </div>
            </article>
          })}
        </div>
      ) : (
        <div className="aw-empty">
          <h2>{t("No saved phrases yet.")}</h2>
          <p>{t("Save a phrase during practice to keep it here.")}</p>
          <Button href="/courses?social">{t("Explore lessons")}</Button>
        </div>
      )}
    </div>
  )
}
