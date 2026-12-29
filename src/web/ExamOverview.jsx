import { useEffect, useState } from 'react'
import Glyph from './Glyph'
import { EXAM_OVERVIEW, GOETHE_GRADES, PAPER_VS_DIGITAL } from '../content/exam/overview'

const SKILL_META = [
  { id: 'hoeren', de: 'Hören', en: 'Listening', ne: 'सुन्ने' },
  { id: 'lesen', de: 'Lesen', en: 'Reading', ne: 'पढ्ने' },
  { id: 'schreiben', de: 'Schreiben', en: 'Writing', ne: 'लेख्ने' },
  { id: 'sprechen', de: 'Sprechen', en: 'Speaking', ne: 'बोल्ने' },
]

function gradeFor(score) {
  if (score >= 90) return { de: 'sehr gut', tone: 'good' }
  if (score >= 80) return { de: 'gut', tone: 'good' }
  if (score >= 70) return { de: 'befriedigend', tone: 'mid' }
  if (score >= 60) return { de: 'ausreichend', tone: 'pass' }
  return { de: 'nicht bestanden', tone: 'fail' }
}

function PassChecker({ mode, ne }) {
  const isModular = mode === 'modular'
  const [vals, setVals] = useState(() =>
    isModular
      ? { lesen: 74, hoeren: 68, schreiben: 64, sprechen: 78 }
      : { lesen: 18, hoeren: 17, schreiben: 16, sprechen: 19 },
  )

  useEffect(() => {
    setVals(
      mode === 'modular'
        ? { lesen: 74, hoeren: 68, schreiben: 64, sprechen: 78 }
        : { lesen: 18, hoeren: 17, schreiben: 16, sprechen: 19 },
    )
  }, [mode])

  const maxPerSkill = isModular ? 100 : 25
  const fields = [
    { key: 'lesen', de: 'Lesen' },
    { key: 'hoeren', de: 'Hören' },
    { key: 'schreiben', de: 'Schreiben' },
    { key: 'sprechen', de: 'Sprechen' },
  ]

  let passed = false
  let headline = ''
  let detail = ''

  if (mode === 'a1') {
    const written = vals.lesen + vals.hoeren + vals.schreiben
    const total = written + vals.sprechen
    passed = total >= 60
    const g = gradeFor(total)
    headline = `${total} / 100 · ${g.de}`
    detail = passed
      ? ne
        ? `पास — लिखित ${written}/७५ + मौखिक ${vals.sprechen}/२५ = ${total}/१०० (६० चाहिन्छ)।`
        : `Pass — Written ${written}/75 + Oral ${vals.sprechen}/25 = ${total}/100 (need 60).`
      : ne
        ? `फेल (${total}/१०० < ६०) — A1 मा पूरै परीक्षा फेरि दिनुपर्छ।`
        : `Fail (${total}/100 < 60) — at A1 you retake the whole exam.`
  } else if (mode === 'a2') {
    const written = vals.lesen + vals.hoeren + vals.schreiben
    const oral = vals.sprechen
    const total = written + oral
    const wOk = written >= 45
    const oOk = oral >= 15
    passed = total >= 60 && wOk && oOk
    const g = passed ? gradeFor(total) : { de: 'nicht bestanden' }
    headline = `${total} / 100 · ${g.de}`
    if (passed) {
      detail = ne
        ? `पास — लिखित ${written}/७५ (≥४५) र मौखिक ${oral}/२५ (≥१५) दुवै पुग्यो।`
        : `Pass — cleared Written ${written}/75 (≥45) and Oral ${oral}/25 (≥15).`
    } else {
      const miss = []
      if (!wOk) miss.push(ne ? `लिखित ${written} < ४५` : `Written ${written} < 45`)
      if (!oOk) miss.push(ne ? `मौखिक ${oral} < १५` : `Oral ${oral} < 15`)
      if (total < 60 && !miss.length) miss.push(ne ? `जम्मा ${total} < ६०` : `Total ${total} < 60`)
      detail = ne
        ? `फेल (${miss.join(' · ')}) — दुवै सीमा नपुगे पूरै A2 फेरि दिनुपर्छ।`
        : `Fail (${miss.join(' · ')}) — missing either floor fails the whole A2 exam.`
    }
  } else {
    const failed = fields.filter((f) => vals[f.key] < 60)
    passed = failed.length === 0
    headline = passed
      ? ne ? 'चारै मोड्युल पास' : 'All 4 modules passed'
      : ne
        ? `${4 - failed.length} / ४ पास · ${failed.map((f) => f.de).join(', ')} मात्र फेरि दिने`
        : `${4 - failed.length} / 4 passed · retake only ${failed.map((f) => f.de).join(', ')}`
    detail = passed
      ? ne
        ? 'हरेक मोड्युल ६० वा बढी छ — पूरा प्रमाणपत्र पाइन्छ।'
        : 'Every module is 60 or higher — full certificate awarded.'
      : ne
        ? 'पास भएका मोड्युल सुरक्षित रहन्छन्। फेल भएको भाग मात्र फेरि दिनुपर्छ।'
        : 'Passed modules stay valid. You only retake the failed module.'
  }

  return (
    <div className="ex-ov-calc">
      <div className="ex-ov-calc-grid">
        {fields.map((f) => {
          const v = vals[f.key]
          const isLow = isModular ? v < 60 : f.key === 'sprechen' && mode === 'a2' && v < 15
          return (
            <label key={f.key} className={`ex-ov-slider${isLow ? ' is-low' : ''}`}>
              <span className="ex-ov-slider-top">
                <span lang="de">{f.de}</span>
                <strong>{v} / {maxPerSkill}</strong>
              </span>
              <input
                type="range"
                min={0}
                max={maxPerSkill}
                value={v}
                onChange={(e) => setVals((prev) => ({ ...prev, [f.key]: Number(e.target.value) }))}
              />
            </label>
          )
        })}
      </div>
      <div className={`ex-ov-verdict ${passed ? 'is-pass' : 'is-fail'}`} role="status">
        <strong>{headline}</strong>
        <span>{detail}</span>
      </div>
    </div>
  )
}

export default function ExamOverview({ exam, base, activeLanguage, ne }) {
  const data = EXAM_OVERVIEW[exam.id]
  if (!data) return null

  const barOrder = exam.id === 'a1'
    ? ['hoeren', 'lesen', 'schreiben', 'sprechen']
    : ['lesen', 'hoeren', 'schreiben', 'sprechen']
  const totalMin = barOrder.reduce((sum, k) => sum + data.times[k], 0)

  return (
    <div className="ex-workspace ex-ov" lang={activeLanguage}>
      <h1 className="ex-title">{ne ? `Goethe ${exam.code} बारे` : `Everything about Goethe ${exam.code}`}</h1>

      {/* Four scannable facts */}
      <div className="ex-ov-stats">
        <div className="ex-ov-stat">
          <span>{ne ? 'समय' : 'Time'}</span>
          <strong>{ne ? data.quickStats.time.ne : data.quickStats.time.en}</strong>
        </div>
        <div className="ex-ov-stat">
          <span>{ne ? 'पास अंक' : 'Pass mark'}</span>
          <strong>{ne ? data.quickStats.pass.ne : data.quickStats.pass.en}</strong>
        </div>
        <div className="ex-ov-stat">
          <span>{ne ? 'ब्रेक' : 'Breaks'}</span>
          <strong>{ne ? data.quickStats.breaks.ne : data.quickStats.breaks.en}</strong>
        </div>
        <div className="ex-ov-stat">
          <span>{ne ? 'बोल्ने (Sprechen)' : 'Speaking'}</span>
          <strong>{ne ? data.quickStats.speaking.ne : data.quickStats.speaking.en}</strong>
        </div>
      </div>

      {/* 1. What it tests */}
      <section className="ex-ov-sec">
        <h2 className="ex-ov-h2">{ne ? 'के जाँचिन्छ' : 'What it tests'}</h2>
        <p className="ex-ov-prose">{ne ? data.whatItTests.ne : data.whatItTests.en}</p>
      </section>

      {/* 2. Order, timing & breaks */}
      <section className="ex-ov-sec">
        <h2 className="ex-ov-h2">{ne ? 'समय र परीक्षाको क्रम' : 'Order and timing'}</h2>
        <p className="ex-ov-prose">{ne ? data.orderNote.ne : data.orderNote.en}</p>

        <div className="ex-ov-bar" aria-label={ne ? 'समय विभाजन' : 'Time breakdown'}>
          {barOrder.map((k) => {
            const meta = SKILL_META.find((s) => s.id === k)
            const mins = data.times[k]
            return (
              <div
                key={k}
                className="ex-ov-bar-seg"
                data-skill={k}
                style={{ flexGrow: mins }}
                title={`${meta.de}: ${mins} min`}
              >
                <span lang="de">{meta.de}</span>
                <strong>{mins}m</strong>
              </div>
            )
          })}
        </div>
        <p className="ex-ov-bar-foot">
          {ne ? `कुल परीक्षण समय: ~${totalMin} मिनेट` : `Total exam time: ~${totalMin} min`}
        </p>

        <div className="ex-ov-timeline">
          {data.sequence.map((step, i) => (
            <div key={i} className={`ex-ov-step${step.skill === 'break' ? ' is-break' : ''}`}>
              <span className="ex-ov-dot" data-skill={step.skill} aria-hidden="true" />
              <div className="ex-ov-step-head">
                <strong lang={step.skill === 'break' ? activeLanguage : 'de'}>
                  {step.skill === 'break' ? (ne ? 'ब्रेक' : 'Break') : step.label}
                </strong>
                <span className="ex-ov-step-time">{step.time}</span>
              </div>
              <p>{ne ? step.note.ne : step.note.en}</p>
            </div>
          ))}
        </div>

        <p className="ex-ov-note">
          <strong lang="de">Antwortbogen:</strong> {ne ? data.answerSheet.ne : data.answerSheet.en}
        </p>
      </section>

      {/* 3. Pass mark & scoring */}
      <section className="ex-ov-sec">
        <h2 className="ex-ov-h2">{ne ? 'पास अंक र मूल्याङ्कन' : 'Pass mark and scoring'}</h2>
        <p className="ex-ov-prose">{ne ? data.scoringSummary.ne : data.scoringSummary.en}</p>
        <p className="ex-ov-muted">{ne ? data.scoringMath.ne : data.scoringMath.en}</p>

        <PassChecker mode={data.scoringMode} ne={ne} />

        <div className="ex-ov-grades">
          {GOETHE_GRADES.map((g) => (
            <div key={g.de} className="ex-ov-grade" data-tone={g.tone}>
              <strong>{g.range}</strong>
              <span lang="de">{g.de}</span>
            </div>
          ))}
        </div>

        {data.zeroRule && (
          <p className="ex-ov-note is-warn">{ne ? data.zeroRule.ne : data.zeroRule.en}</p>
        )}
      </section>

      {/* 4. Exact parts of all 4 skills */}
      <section className="ex-ov-sec">
        <h2 className="ex-ov-h2">{ne ? 'चार भागको विवरण' : 'Inside the four skills'}</h2>
        <div className="ex-ov-skills">
          {SKILL_META.map((sk) => {
            const info = exam.skills[sk.id]
            const note = data.skillNotes[sk.id]
            return (
              <section key={sk.id} className="ex-ov-skill" data-skill={sk.id}>
                <a className="ex-ov-skill-head" href={`${base}/${sk.id}/study`}>
                  <div>
                    <h3 lang="de">{sk.de}</h3>
                    <span>{ne ? sk.ne : sk.en} · {info.minutes}</span>
                  </div>
                  <Glyph name="chevronRight" size={18} />
                </a>
                <div className="ex-ov-skill-meta">{ne ? note.ne : note.en}</div>
                <div className="ex-ov-parts">
                  {info.parts.map((part) => (
                    <div key={part.num} className="ex-ov-part">
                      <span className="ex-ov-part-num">T{part.num}</span>
                      <div className="ex-ov-part-body">
                        <div className="ex-ov-part-top">
                          <strong lang="de">{part.title}</strong>
                          <div className="ex-ov-part-tags">
                            {part.plays && (
                              <span className={`ex-ov-play${part.plays === '1×' ? ' is-once' : ''}`}>
                                {part.plays === '1×'
                                  ? (ne ? '१× एक पटक' : '1× once')
                                  : (ne ? '२× दुई पटक' : '2× twice')}
                              </span>
                            )}
                            {part.items > 1 ? <span className="ex-ov-tag">{part.items} {ne ? 'प्रश्न' : 'items'}</span> : null}
                            <span className="ex-ov-tag">{part.type}</span>
                          </div>
                        </div>
                        <p>{ne ? part.desc.ne : part.desc.en}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )
          })}
        </div>
      </section>

      {/* 5. Paper vs Digital */}
      <section className="ex-ov-sec">
        <h2 className="ex-ov-h2">{ne ? 'पेपर (नेपाल) र कम्प्युटर (जर्मनी)' : 'Paper vs. digital'}</h2>
        <p className="ex-ov-prose">
          {ne
            ? 'प्रश्न, समय, अंक र प्रमाणपत्रको मान्यता पेपर र कम्प्युटर दुवैमा १००% उस्तै हुन्छ। फरक यति मात्र हो:'
            : 'Questions, timing, scoring, and certificate validity are identical in both formats. Only the exam-room mechanics differ:'}
        </p>
        <div className="ex-table-wrap">
          <table className="ex-table ex-ov-table">
            <thead>
              <tr>
                <th>{ne ? 'भाग' : 'Skill'}</th>
                <th>{ne ? 'पेपर (नेपाल / GZK)' : 'Paper (Nepal / GZK)'}</th>
                <th>{ne ? 'कम्प्युटर (जर्मनी र अन्य केन्द्र)' : 'Digital (Germany & centers)'}</th>
              </tr>
            </thead>
            <tbody>
              {PAPER_VS_DIGITAL.map((row) => (
                <tr key={row.skill}>
                  <td><strong lang="de">{row.skill}</strong></td>
                  <td>{ne ? row.paper.ne : row.paper.en}</td>
                  <td>{ne ? row.digital.ne : row.digital.en}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
