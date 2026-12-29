// Zero-dependency A4 vector PDF generator for printable Goethe-Institut style
// paper sheets (KANDIDATENBLÄTTER + Optical Antwortbogen + lined Schreiben sheet).
// Uses WinAnsiEncoding octal escapes so German umlauts (ä, ö, ü, Ä, Ö, Ü) and ß render cleanly.

const PAGE_W = 595.28
const PAGE_H = 841.89
const MARGIN_X = 46
const MARGIN_TOP = 46
const MARGIN_BOTTOM = 46
const CONTENT_W = PAGE_W - MARGIN_X * 2

function sanitize(input) {
  return String(input ?? '')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D\u201E]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2026/g, '...')
    .replace(/\u2192/g, '->')
    .replace(/\u00B7/g, '|')
    .replace(/[^\x20-\x7E\xA0-\xFF\u20AC]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function pdfEscape(text) {
  const clean = sanitize(text)
  let out = ''
  for (let i = 0; i < clean.length; i += 1) {
    const ch = clean[i]
    const code = clean.charCodeAt(i)
    if (ch === '\\') out += '\\\\'
    else if (ch === '(') out += '\\('
    else if (ch === ')') out += '\\)'
    else if (code === 0x20ac) out += '\\200'
    else if (code >= 0x80 && code <= 0xff) out += `\\${code.toString(8).padStart(3, '0')}`
    else if (code >= 0x20 && code <= 0x7e) out += ch
  }
  return out
}

function measureWidth(text, size, bold = false) {
  const clean = sanitize(text)
  let w = 0
  for (let i = 0; i < clean.length; i += 1) {
    const ch = clean[i]
    if ('ijlI1.,;:!|\' '.includes(ch)) w += 0.28
    else if ('frt()[]/-'.includes(ch)) w += 0.36
    else if ('mwMW@#%'.includes(ch)) w += 0.82
    else if ((ch >= 'A' && ch <= 'Z') || 'ÄÖÜ'.includes(ch)) w += 0.67
    else w += 0.54
  }
  return w * size * (bold ? 1.05 : 1)
}

function wrapText(text, maxW, size, bold = false) {
  const clean = sanitize(text)
  if (!clean) return []
  const words = clean.split(' ')
  const lines = []
  let cur = ''
  for (const word of words) {
    const next = cur ? `${cur} ${word}` : word
    if (measureWidth(next, size, bold) <= maxW) cur = next
    else {
      if (cur) lines.push(cur)
      cur = word
    }
  }
  if (cur) lines.push(cur)
  return lines
}

function fmt(n) {
  return Number(n.toFixed(2)).toString()
}

function buildPdfBytes(pageStreams) {
  const objects = []
  const addObj = (body) => {
    objects.push(body)
    return objects.length
  }
  const f1 = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>')
  const f2 = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>')
  const f3 = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique /Encoding /WinAnsiEncoding >>')
  const pagesObjId = objects.length + 1
  addObj('')
  const pageIds = []

  for (const cmds of pageStreams) {
    const stream = cmds.join('\n')
    const contentId = addObj(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`)
    const pageId = addObj(
      `<< /Type /Page /Parent ${pagesObjId} 0 R /MediaBox [0 0 ${fmt(PAGE_W)} ${fmt(PAGE_H)}] /Resources << /Font << /F1 ${f1} 0 R /F2 ${f2} 0 R /F3 ${f3} 0 R >> >> /Contents ${contentId} 0 R >>`,
    )
    pageIds.push(pageId)
  }

  objects[pagesObjId - 1] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageIds.length} >>`
  const catalogId = addObj(`<< /Type /Catalog /Pages ${pagesObjId} 0 R >>`)

  let pdf = '%PDF-1.4\n'
  const offsets = [0]
  for (let i = 0; i < objects.length; i += 1) {
    offsets.push(pdf.length)
    pdf += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`
  }
  const xrefPos = pdf.length
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`
  for (let i = 1; i <= objects.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefPos}\n%%EOF`
  return new TextEncoder().encode(pdf)
}

function triggerDownload(bytes, filename) {
  const blob = new Blob([bytes], { type: 'application/pdf' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 4000)
}

function makePageWriter(examCode, skillUpper, subRight = 'KANDIDATENBLAETTER') {
  const pages = []
  let cmds = []
  let y = PAGE_H - MARGIN_TOP

  const drawMasthead = () => {
    const hx = MARGIN_X + 110
    const hw = CONTENT_W - 220
    rect(hx, y - 15, hw * 0.54, 15, 0.56, null)
    rect(hx + hw * 0.54 + 2, y - 15, hw * 0.46 - 2, 15, 0.82, null)
    rect(hx, y - 31, hw * 0.54, 15, 0.86, null)
    rect(hx + hw * 0.54 + 2, y - 31, hw * 0.46 - 2, 15, 0.92, null)
    text(`ZERTIFIKAT ${examCode}`, hx + 8, y - 11, 8.5, 'F2', 0.08)
    text(skillUpper, hx + hw * 0.54 + 8, y - 11, 8.5, 'F2', 0.1)
    text('UEBUNGSSATZ', hx + 8, y - 27, 8, 'F1', 0.25)
    text(subRight, hx + hw * 0.54 + 8, y - 27, 8, 'F1', 0.25)
    y -= 48
  }

  const startPage = (rightLabel = subRight) => {
    if (cmds.length) {
      text(`Seite ${pages.length + 1}`, PAGE_W / 2 - 14, 24, 8.5, 'F1', 0.42)
      pages.push(cmds)
    }
    cmds = []
    y = PAGE_H - MARGIN_TOP
    subRight = rightLabel
    drawMasthead()
  }

  const ensure = (need) => {
    if (y - need < MARGIN_BOTTOM + 16) startPage()
  }

  const text = (str, x, yy, size = 10, font = 'F1', gray = 0.1) => {
    cmds.push(`${fmt(gray)} g BT /${font} ${size} Tf ${fmt(x)} ${fmt(yy)} Td (${pdfEscape(str)}) Tj ET`)
  }
  const rect = (x, yy, w, h, fillGray = null, strokeGray = 0.72, lw = 0.6) => {
    if (fillGray !== null) cmds.push(`${fmt(fillGray)} g ${fmt(x)} ${fmt(yy)} ${fmt(w)} ${fmt(h)} re f`)
    if (strokeGray !== null) cmds.push(`${fmt(strokeGray)} G ${lw} w ${fmt(x)} ${fmt(yy)} ${fmt(w)} ${fmt(h)} re S`)
  }
  const line = (x1, y1, x2, y2, gray = 0.78, lw = 0.55) => {
    cmds.push(`${fmt(gray)} G ${lw} w ${fmt(x1)} ${fmt(y1)} m ${fmt(x2)} ${fmt(y2)} l S`)
  }
  const finish = () => {
    if (cmds.length) {
      text(`Seite ${pages.length + 1}`, PAGE_W / 2 - 14, 24, 8.5, 'F1', 0.42)
      pages.push(cmds)
    }
    return buildPdfBytes(pages)
  }

  startPage(subRight)
  return {
    get y() { return y },
    set y(v) { y = v },
    startPage,
    ensure,
    text,
    rect,
    line,
    finish,
  }
}

export function downloadGoetheWritingPdf({ examCode, teil, title, suggestedMin, targetWords, directionsDe, bullets = [] }) {
  const w = makePageWriter(examCode, 'SCHREIBEN', 'ANTWORTBOGEN')
  w.text('Name: ____________________________________', MARGIN_X, w.y, 9.5, 'F1', 0.2)
  w.text('Datum: ____ . ____ . ________', PAGE_W - MARGIN_X - 150, w.y, 9.5, 'F1', 0.2)
  w.y -= 24

  w.text(`Teil ${teil}: ${title}`, MARGIN_X, w.y, 12, 'F2', 0.08)
  const meta = [suggestedMin ? `Arbeitszeit: ca. ${suggestedMin} Min.` : '', targetWords ? `Ziel: ca. ${targetWords} Woerter` : ''].filter(Boolean).join('  |  ')
  if (meta) w.text(meta, PAGE_W - MARGIN_X - measureWidth(meta, 9), w.y, 9, 'F1', 0.35)
  w.y -= 18

  const dirLines = wrapText(directionsDe, CONTENT_W - 20, 9.5)
  const bulletLines = bullets.flatMap((b) => wrapText(`- ${b.de || b}`, CONTENT_W - 28, 9.2))
  const boxH = 16 + dirLines.length * 13 + (bulletLines.length ? 8 + bulletLines.length * 12.5 : 0)
  w.rect(MARGIN_X, w.y - boxH, CONTENT_W, boxH, 0.96, 0.8)
  let by = w.y - 14
  for (const dl of dirLines) { w.text(dl, MARGIN_X + 10, by, 9.5, 'F1', 0.12); by -= 13 }
  if (bulletLines.length) {
    by -= 4
    for (const bl of bulletLines) { w.text(bl, MARGIN_X + 14, by, 9.2, 'F1', 0.16); by -= 12.5 }
  }
  w.y -= boxH + 16
  w.text('Bitte schreiben Sie mit einem blauen oder schwarzen Stift (kein Bleistift).', MARGIN_X, w.y, 8.5, 'F1', 0.42)
  w.y -= 20

  let rowNum = 1
  while (w.y > MARGIN_BOTTOM + 24) {
    w.line(MARGIN_X, w.y, PAGE_W - MARGIN_X, w.y, 0.78, 0.55)
    w.text(String(rowNum), MARGIN_X - 16, w.y + 3, 7.5, 'F1', 0.55)
    w.y -= 22
    rowNum += 1
  }
  triggerDownload(w.finish(), `goethe-${String(examCode).toLowerCase()}-schreiben-teil-${teil}.pdf`)
}

/**
 * Generates a full printable Goethe-Institut KANDIDATENBLÄTTER booklet + separate
 * optical square-box ANTWORTBOGEN sheet on the final page for any full Hören or Lesen test.
 */
export function downloadGoetheExamBookletPdf({ examCode, skill, testTitle, parts = [], minutes }) {
  const skillUpper = skill === 'hoeren' ? 'HOEREN' : 'LESEN'
  const w = makePageWriter(examCode, skillUpper, 'KANDIDATENBLAETTER')

  w.text(`${testTitle}  (${minutes} Minuten)`, MARGIN_X, w.y, 11.5, 'F2', 0.1)
  w.y -= 18

  const allGroups = []

  parts.forEach((part, pi) => {
    if (pi > 0) w.startPage('KANDIDATENBLAETTER')
    w.text(`Teil ${part.teil}   ${part.title || ''}`, MARGIN_X, w.y, 11.5, 'F2', 0.08)
    const rightNote = part.plays
      ? `Text ${part.plays === 1 ? 'einmal' : 'zweimal'} hoeren`
      : (part.suggestedMin ? `Arbeitszeit: ca. ${part.suggestedMin} Min.` : '')
    if (rightNote) w.text(rightNote, PAGE_W - MARGIN_X - measureWidth(rightNote, 9), w.y, 9, 'F1', 0.35)
    w.y -= 16

    for (const dl of wrapText(part.directionsDe, CONTENT_W, 9.2)) {
      w.ensure(14)
      w.text(dl, MARGIN_X, w.y, 9.2, 'F1', 0.2)
      w.y -= 12.5
    }
    w.y -= 6

    // Reading documents
    const docs = part.documents || (part.document ? [part.document] : [])
    for (const doc of docs) {
      if (doc.header) {
        w.ensure(24)
        w.text(doc.header, MARGIN_X, w.y, 10.5, 'F2', 0.1)
        w.y -= 14
      }
      if (doc.cards?.length) {
        for (const c of doc.cards) {
          const lines = wrapText(`${c.key} | ${c.title || ''}: ${c.de}`, CONTENT_W - 14, 8.8)
          w.ensure(lines.length * 11.5 + 10)
          w.rect(MARGIN_X, w.y - lines.length * 11.5 - 6, CONTENT_W, lines.length * 11.5 + 8, 0.98, 0.82)
          let cy = w.y - 10
          for (const l of lines) { w.text(l, MARGIN_X + 7, cy, 8.8, 'F1', 0.14); cy -= 11.5 }
          w.y -= lines.length * 11.5 + 12
        }
      } else if (doc.paragraphs?.length) {
        for (const p of doc.paragraphs) {
          const lines = wrapText(p.de, CONTENT_W - 12, 9.2)
          w.ensure(lines.length * 12 + 6)
          for (const l of lines) { w.text(l, MARGIN_X + 4, w.y, 9.2, 'F1', 0.14); w.y -= 12 }
          w.y -= 5
        }
      }
      if (doc.extraTexts?.length) {
        for (const ex of doc.extraTexts) {
          const lines = wrapText(`[${ex.key}] ${ex.de}`, CONTENT_W - 12, 8.8)
          w.ensure(lines.length * 11.5 + 4)
          for (const l of lines) { w.text(l, MARGIN_X + 6, w.y, 8.8, 'F1', 0.18); w.y -= 11.5 }
        }
        w.y -= 6
      }
    }

    // Questions (clips for hoeren, flat questions for lesen)
    const qs = part.clips ? part.clips.flatMap((c) => c.questions || []) : (part.questions || [])
    allGroups.push({ teil: part.teil, items: qs })

    for (const q of qs) {
      const pLines = wrapText(`${q.num}. ${q.prompt}`, CONTENT_W * 0.56, 9.3, true)
      const isWide = q.format === 'rf' || q.format === 'jn'
      const optRows = isWide ? 1 : (q.options || []).length
      const blockH = Math.max(pLines.length * 12.5, optRows * 14) + 10
      w.ensure(blockH)
      const startY = w.y
      pLines.forEach((l, li) => w.text(l, MARGIN_X, startY - li * 12.5, 9.3, li === 0 ? 'F2' : 'F1', 0.1))

      const rx = MARGIN_X + CONTENT_W * 0.59
      if (isWide) {
        ;(q.options || []).forEach((o, oi) => {
          const bx = rx + oi * 76
          w.rect(bx, startY - 11, 66, 15, null, 0.15, 0.7)
          w.text(o.label || o.key, bx + 14, startY - 7, 8.5, 'F3', 0.15)
        })
      } else {
        ;(q.options || []).forEach((o, oi) => {
          const oy = startY - oi * 14
          w.rect(rx, oy - 9, 11, 11, null, 0.15, 0.7)
          w.text(o.key, rx + 3, oy - 6.5, 8, 'F1', 0.15)
          const oText = sanitize(o.text || o.label || '')
          if (oText) w.text(oText.slice(0, 44), rx + 16, oy - 6.5, 8.8, 'F1', 0.15)
        })
      }
      w.y = startY - blockH
    }
  })

  // Final page: Official Optical Antwortbogen with 4 black corner registration squares
  w.startPage('ANTWORTBOGEN')
  w.rect(24, PAGE_H - 36, 12, 12, 0.08, null)
  w.rect(PAGE_W - 36, PAGE_H - 36, 12, 12, 0.08, null)
  w.rect(24, 24, 12, 12, 0.08, null)
  w.rect(PAGE_W - 36, 24, 12, 12, 0.08, null)

  w.text('Name, Vorname: ________________________________   Datum: ____ . ____ . ______', MARGIN_X, w.y, 9.2, 'F1', 0.15)
  w.y -= 18
  w.text('Markieren Sie so: [X]    Korrektur: Feld ganz ausfuellen und neues Feld ankreuzen.', MARGIN_X, w.y, 8.5, 'F1', 0.35)
  w.y -= 20

  for (const g of allGroups) {
    w.ensure(24 + g.items.length * 18)
    w.text(`Teil ${g.teil}`, MARGIN_X, w.y, 10, 'F2', 0.1)
    w.y -= 16
    for (const q of g.items) {
      w.ensure(18)
      w.text(String(q.num), MARGIN_X, w.y - 2, 9, 'F2', 0.12)
      let bx = MARGIN_X + 26
      const isWide = q.format === 'rf' || q.format === 'jn'
      for (const o of q.options || []) {
        const bw = isWide ? 42 : 14
        w.text(o.label || o.key, bx, w.y + 6, 7, 'F1', 0.35)
        w.rect(bx, w.y - 6, bw, 11, null, 0.15, 0.7)
        bx += bw + 8
      }
      w.y -= 20
    }
    w.y -= 6
  }

  const totalItems = allGroups.reduce((s, g) => s + g.items.length, 0)
  w.ensure(36)
  w.text(`Punkte: [     ] / ${totalItems}     Gesamtergebnis: [      ] / 100`, MARGIN_X, w.y - 10, 10, 'F2', 0.1)

  triggerDownload(w.finish(), `goethe-${String(examCode).toLowerCase()}-${skill}-paper.pdf`)
}
