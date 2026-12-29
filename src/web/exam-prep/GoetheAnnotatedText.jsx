import React from 'react'

/**
 * Renders inline semantic annotations (trap = red, clue = blue, answer = green)
 * using ordered verbatim substring matching inside German exam texts & transcripts.
 */
export function GoetheAnnotatedText({ text, marks, active = true }) {
  if (!active || !Array.isArray(marks) || !marks.length || typeof text !== 'string') {
    return text ?? null
  }
  const nodes = []
  let cursor = 0
  for (let i = 0; i < marks.length; i += 1) {
    const entry = marks[i]
    const phrase = Array.isArray(entry) ? entry[0] : ''
    const kind = Array.isArray(entry) ? entry[1] : 'clue'
    if (!phrase) continue
    const idx = text.indexOf(phrase, cursor)
    if (idx < 0) continue
    if (idx > cursor) nodes.push(text.slice(cursor, idx))
    nodes.push(
      <mark key={`${idx}-${i}-${kind}`} className={`gp-ink-${kind}`}>
        {phrase}
      </mark>,
    )
    cursor = idx + phrase.length
  }
  if (cursor < text.length) nodes.push(text.slice(cursor))
  return <>{nodes}</>
}

export function GoetheAnnotationsBar({ showMarks, onToggle, ne }) {
  const items = [
    { kind: 'trap', label: ne ? 'जाल (Trap)' : 'Trap' },
    { kind: 'clue', label: ne ? 'संकेत (Clue)' : 'Clue' },
    { kind: 'answer', label: ne ? 'प्रमाण (Answer)' : 'Answer' },
  ]
  return (
    <div className="gp-marks-bar">
      <div className={`gp-marks-key${showMarks ? '' : ' is-muted'}`} aria-label={ne ? 'रङ संकेत' : 'Highlight key'}>
        {items.map((item) => (
          <span key={item.kind} className="gp-key-item">
            <span className={`gp-swatch gp-ink-${item.kind}`} aria-hidden="true" />
            {item.label}
          </span>
        ))}
      </div>
      <button
        type="button"
        className="gp-marks-toggle"
        aria-pressed={showMarks}
        onClick={onToggle}
      >
        <span className="gp-switch-dot" aria-hidden="true" />
        <span>{ne ? 'हाइलाइट' : 'Highlights'}</span>
      </button>
    </div>
  )
}
