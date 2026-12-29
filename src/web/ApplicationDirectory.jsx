import { useLanguage } from './Language'
import Glyph from './Glyph'
import { EXAM_LEVELS } from '../content/exam/catalog'
import './exam-course.css'

export default function ApplicationDirectory({ embedded = false }) {
  const { activeLanguage } = useLanguage()
  const ne = activeLanguage === 'ne'

  return (
    <div className={embedded ? 'ex-directory' : 'aw-page ex-directory'} lang={activeLanguage}>
      {!embedded && (
        <header className="path-heading" style={{ marginBottom: 24 }}>
          <h1>{ne ? 'परीक्षा' : 'Exam'}</h1>
        </header>
      )}
      <div className="ex-grid">
        {EXAM_LEVELS.map((exam) => (
          <a
            key={exam.id}
            className="ex-card"
            data-tone={exam.tone}
            href={`#/application/exam/${exam.id}/home/study`}
          >
            <div className="ex-card-banner">
              <span className="ex-card-code">{exam.code}</span>
            </div>
            <div className="ex-card-foot">
              <h2>Goethe {exam.code}</h2>
              <Glyph name="arrow" size={20} />
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}
