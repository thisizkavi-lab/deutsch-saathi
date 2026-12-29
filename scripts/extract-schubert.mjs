#!/usr/bin/env node
// Extract structured German textbook chapters, Redemittel, Lösungen, and Lehrerhandbuch
// from the local Schubert-Verlag library (Begegnungen A1+/A2+/B1+ & Erkundungen B2/C1/C2).
//
// Usage:
//   node scripts/extract-schubert.mjs --status
//   node scripts/extract-schubert.mjs --book a1 --chapter 1
//   node scripts/extract-schubert.mjs --book c1 --chapter 1   (renders PNGs for scan-only C1 Neu + extracts Lehrerhandbuch)

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const LIB = process.env.GERMAN_LIBRARY_DIR || '/home/kavi/Documents/German Reference Library';
const SCHUBERT = path.join(LIB, '01. Main Textbooks', 'SCHUBERT');
const CACHE = path.join(ROOT, '.cache/schubert');

export const BOOKS = {
  a1: {
    title: 'Begegnungen A1+ (3. Auflage 2021)',
    mode: 'text',
    pdf: path.join(LIB, 'Begegnungen A1+ integriertes Kurs- und Arbeitsbuch 3. Auflage (Anne Buscha, Szilvia Szita) (z-library.sk, 1lib.sk, z-lib.sk).pdf'),
    redemittel: path.join(SCHUBERT, 'Begegnungen Deutsch als Fremdsprache A1+ — Redemittel.pdf'),
    loesungen: path.join(SCHUBERT, 'Begegnungen Deutsch als Fremdsprache A1+ — Lösungen.pdf'),
    pageOffset: 0,
    chapters: [
      [1, 'Guten Tag', 7, 34],
      [2, 'Erste Kontakte am Arbeitsplatz', 35, 56],
      [3, 'Unterwegs in München', 57, 84],
      [4, 'Essen und Trinken', 85, 108],
      [5, 'Alltag', 109, 140],
      [6, 'Reisen', 141, 168],
      [7, 'Wohnen', 169, 196],
      [8, 'Begegnungen und Ereignisse', 197, 220],
    ],
  },
  a2: {
    title: 'Begegnungen A2+ (3. Auflage 2021)',
    mode: 'text',
    pdf: path.join(LIB, 'Begegnungen A2+ integriertes Kurs- und Arbeitsbuch 3. Auflage (Anne Buscha, Szilvia Szita) (z-library.sk, 1lib.sk, z-lib.sk).pdf'),
    redemittel: path.join(SCHUBERT, 'Begegnungen Deutsch als Fremdsprache A2+ — Redemittel.pdf'),
    loesungen: path.join(SCHUBERT, 'Begegnungen Deutsch als Fremdsprache A2+ — Lösungen.pdf'),
    pageOffset: 0,
    chapters: [
      [1, 'Ausbildung und Tätigkeiten', 7, 34],
      [2, 'Hobbys und Freizeit', 35, 66],
      [3, 'Geld und Konsum', 67, 96],
      [4, 'Arbeit und Beruf', 97, 130],
      [5, 'Urlaub und Reisen', 131, 160],
      [6, 'Tiere und Menschen', 161, 190],
      [7, 'Wohnen und Essen', 191, 216],
      [8, 'Politik und Technik', 217, 248],
    ],
  },
  b1: {
    title: 'Begegnungen B1+ (3. Auflage 2021)',
    mode: 'text',
    pdf: path.join(LIB, 'Begegnungen Deutsch als Fremdsprache B1+ Integriertes Kurs- und Arbeitsbuch (scanned) (Annerose Buscha, Anne Buscha, Szilvia Szita) (z-library.sk, 1lib.sk, z-lib.sk).pdf'),
    redemittel: path.join(SCHUBERT, 'Begegnungen Deutsch als Fremdsprache B1+ — Redemittel.pdf'),
    loesungen: path.join(SCHUBERT, 'Begegnungen Deutsch als Fremdsprache B1+ — Lösungen.pdf'),
    pageOffset: 2,
    chapters: [
      [1, 'Zeit und Zeitvertreib', 7, 36],
      [2, 'Arbeit und Beruf', 37, 70],
      [3, 'Medien', 71, 98],
      [4, 'Werbung und Konsum', 99, 130],
      [5, 'Lernen, lernen und nochmals lernen', 131, 158],
      [6, 'Verkehr und Mobilität', 159, 186],
      [7, 'Gefühle und Eigenschaften', 187, 214],
      [8, 'Essen und Trinken', 215, 242],
    ],
  },
  b2: {
    title: 'Erkundungen B2 (2. Auflage)',
    mode: 'text',
    pdf: path.join(LIB, 'Erkundungen Deutsch als Fremdsprache B2 (Anne Buscha Susanne Raven Szilvia Szita) (z-library.sk, 1lib.sk, z-lib.sk).pdf'),
    lehrerhandbuch: path.join(SCHUBERT, 'Erkundungen Deutsch als Fremdsprache B2 — Lehrerhandbuch.pdf'),
    loesungen: path.join(SCHUBERT, 'Erkundungen Deutsch als Fremdsprache B2 — Lösungen.pdf'),
    pageOffset: 0,
    chapters: [
      [1, 'Personen und Lebensläufe', 7, 34],
      [2, 'Daheim und unterwegs', 35, 64],
      [3, 'Zwischen den Kulturen', 65, 92],
      [4, 'Arbeit und Studium', 93, 124],
      [5, 'Zeit und Tätigkeit', 125, 150],
      [6, 'Spannung und Entspannung', 151, 178],
      [7, 'Technik und Trends', 179, 204],
      [8, 'Gesundheit und Umwelt', 205, 232],
    ],
  },
  c1: {
    title: 'Erkundungen C1 Neu',
    mode: 'vision-scan',
    pdf: path.join(LIB, 'Erkundungen C1 Neu - Deutsch als Fremdsprache (Anne Buscha) (z-library.sk, 1lib.sk, z-lib.sk).pdf'),
    lehrerhandbuch: path.join(SCHUBERT, 'Erkundungen Deutsch als Fremdsprache C1 — Lehrerhandbuch.pdf'),
    loesungen: path.join(SCHUBERT, 'Erkundungen Deutsch als Fremdsprache C1 — Lösungen.pdf'),
    pageOffset: 1,
    chapters: [
      [1, 'Wetter und Kommunikation', 7, 34],
      [2, 'Glück und andere Gefühle', 35, 62],
      [3, 'Erfolge und Niederlagen', 63, 90],
      [4, 'Fortschritt und Umwelt', 91, 118],
      [5, 'Das Reich der Sinne', 119, 146],
      [6, 'Geschichte und Politik', 147, 176],
      [7, 'Ton, Bild und Wort', 177, 204],
      [8, 'Lebenswege und Zukunft', 205, 232],
    ],
  },
  c2: {
    title: 'Erkundungen C2',
    mode: 'text',
    pdf: path.join(LIB, 'Erkundungen Deutsch als Fremdsprache C2 Integriertes Kurs- und Arbeitsbuch (Anne Buscha, Susanne Raven, Mathias Toscher) (z-library.sk, 1lib.sk, z-lib.sk).pdf'),
    lehrerhandbuch: path.join(SCHUBERT, 'Erkundungen Deutsch als Fremdsprache C2 — Lehrerhandbuch.pdf'),
    loesungen: path.join(SCHUBERT, 'Erkundungen Deutsch als Fremdsprache C2 — Lösungen.pdf'),
    pageOffset: 1,
    chapters: [
      [1, 'Sprache und Kommunikation', 5, 32],
      [2, 'Vergangenheit und Gegenwart', 33, 62],
      [3, 'Stärken und Schwächen', 63, 88],
      [4, 'Erziehung und Ausbildung', 89, 114],
      [5, 'Forschung und Technik', 115, 144],
      [6, 'Besonderes und Gewöhnliches', 145, 172],
      [7, 'Kunst und Kultur', 173, 198],
      [8, 'Politisches und Amtliches', 199, 224],
    ],
  },
};

function pdftotext(file, first, last) {
  const args = [];
  if (first != null) args.push('-f', String(first));
  if (last != null) args.push('-l', String(last));
  args.push(file, '-');
  return execFileSync('pdftotext', args, { encoding: 'utf8', maxBuffer: 50 * 1024 * 1024 });
}

function run() {
  const args = process.argv.slice(2);
  const opt = (flag, fallback) => {
    const i = args.indexOf(flag);
    return i >= 0 ? args[i + 1] : fallback;
  };
  if (args.includes('--status') || !args.length) {
    for (const [id, b] of Object.entries(BOOKS)) {
      const ok = existsSync(b.pdf) ? 'OK' : 'MISSING';
      const extras = ['redemittel', 'loesungen', 'lehrerhandbuch']
        .filter((k) => b[k] && existsSync(b[k]))
        .join(', ');
      console.log(`[${id.toUpperCase()}] ${ok} (${b.mode}) · ${b.title} · ${b.chapters.length} chapters · extras: ${extras}`);
    }
    return;
  }

  const bookId = String(opt('--book', 'a1')).toLowerCase();
  const chapterNum = Number(opt('--chapter', '1'));
  const book = BOOKS[bookId];
  if (!book) throw new Error(`Unknown book: ${bookId}`);
  const ch = book.chapters.find(([n]) => n === chapterNum);
  if (!ch) throw new Error(`Unknown chapter ${chapterNum} for ${bookId}`);
  const [num, title, pStart, pEnd] = ch;
  const pdfFirst = pStart + (book.pageOffset || 0);
  const pdfLast = pEnd + (book.pageOffset || 0);

  const outDir = path.join(CACHE, bookId, `kap-${String(num).padStart(2, '0')}`);
  mkdirSync(outDir, { recursive: true });

  if (book.mode === 'vision-scan') {
    execFileSync('pdftoppm', ['-png', '-r', '140', '-f', String(pdfFirst), '-l', String(pdfLast), book.pdf, path.join(outDir, 'page')]);
    if (book.lehrerhandbuch && existsSync(book.lehrerhandbuch)) {
      writeFileSync(path.join(outDir, 'lehrerhandbuch.txt'), pdftotext(book.lehrerhandbuch));
    }
    if (book.loesungen && existsSync(book.loesungen)) {
      writeFileSync(path.join(outDir, 'loesungen.txt'), pdftotext(book.loesungen));
    }
    console.log(`Rendered scan pages ${pdfFirst}-${pdfLast} for ${bookId.toUpperCase()} Kapitel ${num} (${title}) → ${outDir}`);
  } else {
    const txt = pdftotext(book.pdf, pdfFirst, pdfLast);
    writeFileSync(path.join(outDir, 'chapter.txt'), txt);
    if (book.loesungen && existsSync(book.loesungen)) {
      writeFileSync(path.join(outDir, 'loesungen.txt'), pdftotext(book.loesungen));
    }
    if (book.redemittel && existsSync(book.redemittel)) {
      writeFileSync(path.join(outDir, 'redemittel.txt'), pdftotext(book.redemittel));
    }
    console.log(`Extracted ${txt.length.toLocaleString()} chars for ${bookId.toUpperCase()} Kapitel ${num} (${title}) → ${outDir}`);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) run();
