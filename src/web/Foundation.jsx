import { useRef, useState } from 'react'
import { useFoundationLanguage } from './useFoundationLanguage'
import { germanFoundationModel } from '../course/germanFoundations'
import { alphabet } from '../data'
import { getFoundationNavigation } from './pathway'
import { markTongueTwistersDone, TONGUE_TWISTERS_DONE_KEY } from './learning'
import { isArticoIOS } from './iosCourseHost'
import { LEVEL_ZERO_COMPLETED_ROUTE, tongueCompletionCopy } from './levelZeroCompletion'
import { Glyph } from './LessonExperience'
import LessonFooter from './LessonFooter'
import CurriculumIcon, { foundationIcon } from './CurriculumIcon'
import { useLetterAudio } from './useLetterAudio'
import { germanLetterInfo, germanLetterIpa, germanLetterName } from './germanAlphabet'
import { pronunciationIntent } from './pronunciationAudio'
import { TongueTwisterStudy, TongueTwisterPractice } from './TongueTwisters'
import './foundation-readable.css'
import './tongue-twisters.css'

const scrollTo = (id) =>
  document.getElementById(id)?.scrollIntoView({
    block: 'start',
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
  })

const highlightReadingKeywords = (value) =>
  value.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
    part.startsWith('**') && part.endsWith('**')
      ? <strong key={index}>{part.slice(2, -2)}</strong>
      : part,
  )

export function FoundationShell({ route, title, supportTitle, sections = [], children, practicePath, completion, hidePractice = false }) {
  const { t, language } = useFoundationLanguage()
  const navigation = getFoundationNavigation(route.id)
  const practice = !hidePractice && route.view !== 'study'
  const contents = useRef(null)

  return (
    <div className={`ip-page rf-page${route.id === 'letters' ? ' rf-alphabet-lesson' : route.id === 'tongue-intro' ? ' rf-tongue-lesson' : ''}`} lang={language}>
      <header className="ip-lesson-heading">
        <div className="ip-heading-title">
          <CurriculumIcon name={foundationIcon(route.id)} size={30} />
          <h1 lang="de">{title}</h1>
        </div>
        {supportTitle && <p className="rf-title-support" lang={language}>{supportTitle}</p>}
      </header>
      {!hidePractice && (
        <div className="ip-mode-bar">
          <nav className="ip-mode-switch" aria-label={t('Lesson mode')}>
            <a href={`#/foundation/${route.id}/study`} aria-current={!practice ? 'page' : undefined}>
              <Glyph name="book" size={18} /> {t('Study')}
            </a>
            <a
              href={`#${practicePath ?? `/foundation/${route.id}/practice`}`}
              aria-current={practice ? 'page' : undefined}
            >
              <Glyph name="headphones" size={18} /> {t('Practice')}
            </a>
          </nav>
          {!practice && sections.length > 0 && (
            <details className="ip-contents" ref={contents}>
              <summary>
                {t('In this lesson')} <Glyph name="chevron" size={16} />
              </summary>
              <nav aria-label={t('Lesson contents')}>
                {sections.map((section, i) => (
                  <button
                    type="button"
                    key={section.id}
                    onClick={() => {
                      contents.current.open = false
                      scrollTo(section.id)
                    }}
                  >
                    {String(i + 1).padStart(2, '0')}
                    <span>{section.title}</span>
                  </button>
                ))}
              </nav>
            </details>
          )}
        </div>
      )}
      {children}
      <LessonFooter
        route={route}
        practice={practice}
        practicePath={hidePractice ? null : practicePath}
        completion={completion}
      />
    </div>
  )
}

function AlphabetBoard({ showcase = false }) {
  const { t, language } = useFoundationLanguage()
  const ne = language === 'ne'
  const [selected, setSelected] = useState('')
  const { play, prepare, playing, error } = useLetterAudio()
  const capital = selected === 'ß' ? 'ẞ' : selected.toUpperCase()
  const info = capital ? germanLetterInfo(capital) : null
  const meaning = info ? (ne ? info.example.ne : info.example.en) : ''
  const note = info?.note ? (ne ? info.note.ne : info.note.en) : ''

  return (
    <div className={`rf-alphabet${showcase ? ' rf-alphabet--showcase' : ''}`}>
      {['Uppercase', 'Lowercase'].map((form, i) => (
        <section key={form}>
          <h3>
            <span className="rf-case-de" lang="de">{i ? 'Kleinbuchstaben' : 'Großbuchstaben'}</span>
            <span className="rf-case-support" lang={language}>
              {ne
                ? (i ? 'साना अक्षर' : 'ठूला अक्षर')
                : (i ? 'Lowercase' : 'Uppercase')}
            </span>
          </h3>
          <div>
            {alphabet.map((letter) => {
              const value = i ? letter.toLowerCase() : letter
              return (
                <button
                  type="button"
                  key={value}
                  aria-label={t('Hear {form} {letter}', { form: t(form).toLowerCase(), letter: value })}
                  aria-pressed={selected === value}
                  data-playing={playing === letter || undefined}
                  data-paired={capital === letter || undefined}
                  {...pronunciationIntent(() => prepare(letter))}
                  onClick={() => {
                    setSelected(value)
                    play(letter)
                  }}
                >
                  {value}
                </button>
              )
            })}
          </div>
        </section>
      ))}
      <div className="ip-context rf-letter-readout" role="status">
        {error ? (
          <span>{ne ? 'यो डिभाइसमा अक्षरको आवाज उपलब्ध छैन।' : 'Letter audio is unavailable on this device.'}</span>
        ) : selected ? (
          <>
            <span className="rf-letter-name" lang="de">
              <Glyph name="speaker" size={16} />
              <strong>{capital} {capital.toLowerCase()}</strong>
              <span>{germanLetterName(capital)} · /{germanLetterIpa(capital)}/</span>
              {info && (
                <span className="saathi-letter-hint">
                  {info.approx} · {info.example.de} ({meaning})
                </span>
              )}
            </span>
            {note && <p className="rf-letter-note" lang={language}>{note}</p>}
          </>
        ) : (
          <span>{ne ? 'जर्मन नाम सुन्न कुनै पनि अक्षर थिच्नुहोस्।' : 'Tap any letter to hear its German name.'}</span>
        )}
      </div>
    </div>
  )
}

function AlphabetLessonStudy({ model }) {
  const { language } = useFoundationLanguage()
  const [welcome] = model.sections

  return (
    <div className="rf-alphabet-journey">
      <div className="rf-alphabet-hero">
        <section className="rf-alphabet-copy" id="letters-start">
          <h2>{welcome.title}</h2>
          {welcome.paragraphs?.map((paragraph, index) => (
            <p className="ip-prose" key={index}>{highlightReadingKeywords(paragraph)}</p>
          ))}
        </section>
        <section className="rf-alphabet-panel" id="letters-board" aria-label={language === 'ne' ? 'सबै ३० जर्मन अक्षर' : 'All 30 German letters'}>
          <AlphabetBoard showcase />
        </section>
      </div>
    </div>
  )
}

function foundationModel(id, language, t) {
  if (id === 'tongue-intro') {
    return {
      title: 'Zungenbrecher',
      supportTitle: language === 'ne' ? 'जिब्रो फसाउने वाक्य' : 'Tongue Twisters',
      sections: [
        { id: 'tt-intro', title: language === 'ne' ? 'Zungenbrecher किन?' : 'Why Zungenbrecher?' },
        { id: 'tt-collection', title: language === 'ne' ? '१३ प्रसिद्ध Zungenbrecher' : '13 classic Zungenbrecher' },
      ],
    }
  }
  return germanFoundationModel('letters', language)
}

export default function Foundation({ route, learning, update }) {
  const { t, language } = useFoundationLanguage()
  const id = route.id === 'tongue-intro' ? 'tongue-intro' : 'letters'
  const model = foundationModel(id, language, t)
  const copy = tongueCompletionCopy(language)
  const completion = id === 'tongue-intro' && !isArticoIOS ? {
    ...copy,
    done: learning.responses[TONGUE_TWISTERS_DONE_KEY] === '1',
    redirectTo: `#${LEVEL_ZERO_COMPLETED_ROUTE}`,
    onComplete: () => update(markTongueTwistersDone),
  } : null

  return (
    <FoundationShell
      route={{ ...route, id }}
      title={model.title}
      supportTitle={model.supportTitle}
      sections={model.sections}
      completion={completion}
      hidePractice={id === 'letters'}
    >
      {id === 'letters' ? (
        <AlphabetLessonStudy model={model} />
      ) : route.view === 'study' ? (
        <TongueTwisterStudy />
      ) : (
        <TongueTwisterPractice initialId={route.legacyTwister} />
      )}
    </FoundationShell>
  )
}
