#!/usr/bin/env node
// Turn a textbook lesson (PDF pages) into a draft chapter that follows docs/CONTENT_SCHEMA.md.
//
//   npm run ingest -- --pdf sources/textbooks/menschen-a1.pdf --pages 20-31 \
//        --id a1-04 --ref "Menschen A1 · Lektion 4"
//
// Options
//   --pdf <file>        textbook PDF (keep it in sources/textbooks/ — that folder is git-ignored)
//   --pages <a-b>       page range of the lesson (PDF page numbers, not printed numbers)
//   --id <chapter-id>   must exist in src/content/course.js (status 'planned')
//   --ref <text>        shown in the app as "📘 …" so she can find it in her book
//   --notes <text>      extra instructions, e.g. "focus on Dativ; her teacher skipped p. 25"
//   --as-pdf            send the PDF pages to Gemini directly (for scanned books with no text layer;
//                       automatic when the text layer is empty)
//
// Auth (pick one)
//   GEMINI_API_KEY=...                         (Google AI Studio key)
//   GOOGLE_CLOUD_PROJECT=... [+ GOOGLE_CLOUD_LOCATION=us-central1]   Vertex AI via `gcloud auth application-default login`
//   GEMINI_MODEL=gemini-2.5-pro                (override the model)
//
// Output: src/content/drafts/<id>.js (status 'draft'). Review it, then:
//   1. move it to src/content/chapters/<id>.js
//   2. register it in src/content/index.js
//   3. npm run validate   (fix anything it reports)
//   4. npm run audio

import { execFileSync, execSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { allChapterEntries } from '../src/content/course.js';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (n, d) => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : d; };
const flag = (n) => args.includes(`--${n}`);

const envFile = path.join(ROOT, '.env');
if (existsSync(envFile)) {
  for (const line of readFileSync(envFile, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}

const pdf = opt('pdf');
const pages = opt('pages');
const id = opt('id');
const ref = opt('ref', '');
const notes = opt('notes', '');
if (!pdf || !pages || !id) {
  console.error('Usage: npm run ingest -- --pdf <file> --pages <a-b> --id <chapter-id> [--ref "Book · Lektion n"] [--notes "..."] [--as-pdf]');
  process.exit(1);
}
const entry = allChapterEntries().find((e) => e.id === id);
if (!entry) { console.error(`Chapter id ${id} is not in src/content/course.js — add it there first.`); process.exit(1); }
const [first, last] = pages.split('-').map(Number);

// ---- 1. extract ----
const extractedDir = path.join(ROOT, 'sources/extracted');
mkdirSync(extractedDir, { recursive: true });
let text = '';
try {
  text = execFileSync('pdftotext', ['-f', String(first), '-l', String(last ?? first), '-layout', pdf, '-'], { maxBuffer: 64 * 1024 * 1024 }).toString();
} catch (e) {
  console.error('pdftotext failed (install poppler-utils):', e.message);
}
writeFileSync(path.join(extractedDir, `${id}.txt`), text);
const usePdf = flag('as-pdf') || text.replace(/\s/g, '').length < 300;
let pdfPart = null;
if (usePdf) {
  const tmp = path.join(os.tmpdir(), `ingest-${id}`);
  mkdirSync(tmp, { recursive: true });
  execFileSync('pdfseparate', ['-f', String(first), '-l', String(last ?? first), pdf, path.join(tmp, 'p-%d.pdf')]);
  const parts = Array.from({ length: (last ?? first) - first + 1 }, (_, i) => path.join(tmp, `p-${first + i}.pdf`));
  const joined = path.join(tmp, 'lesson.pdf');
  execFileSync('pdfunite', [...parts, joined]);
  pdfPart = { inlineData: { mimeType: 'application/pdf', data: readFileSync(joined).toString('base64') } };
  rmSync(tmp, { recursive: true, force: true });
  console.log(`Sending ${parts.length} PDF page(s) directly (text layer ${text.trim() ? 'thin' : 'empty'}).`);
} else {
  console.log(`Extracted ${text.length.toLocaleString()} characters of text → sources/extracted/${id}.txt`);
}

// ---- 2. prompt ----
const schema = readFileSync(path.join(ROOT, 'docs/CONTENT_SCHEMA.md'), 'utf8');
const exemplar = readFileSync(path.join(ROOT, 'src/content/chapters/a1-01.js'), 'utf8');
const castSrc = readFileSync(path.join(ROOT, 'src/content/cast.js'), 'utf8');
const existingIds = (await import(pathToFileURL(path.join(ROOT, 'src/content/index.js')).href))
  .allVocabulary().map((v) => v.id);

const prompt = `You are curating a private German course for one learner: a Nepali woman (native Nepali, basic English) preparing for the Goethe-Zertifikat ${entry.level} exam and for daily life in Germany.

Write chapter "${id}" — "${entry.title.de}" (${entry.title.en}), level ${entry.level}, unit "${entry.unit}".
It must follow the schema and match the exemplar's quality, tone and depth exactly.

SOURCE: the attached textbook lesson${ref ? ` (${ref})` : ''}. Use it as the syllabus: keep its can-do goals, its core vocabulary (with correct article + plural), its grammar point(s) and its situations. Rewrite dialogues for our recurring cast (keys from cast.js), keep them short and shadowable. Add what textbooks miss: how people really say it ("spoken" variants and realTalk), when a phrase is socially appropriate, and Nepali bridges where Nepali genuinely helps.
${notes ? `\nEXTRA INSTRUCTIONS: ${notes}\n` : ''}
RULES
- Output ONLY a JavaScript ES module: \`export default { ... };\` — no markdown fences, no commentary.
- status: 'draft', textbookRef: ${JSON.stringify(ref)}.
- All German in "de" fields must be correct standard German. Nepali must be natural everyday Nepali in Devanagari. English simple (A2).
- Vocabulary ids must be globally unique. These ids already exist — do NOT reuse them: ${existingIds.join(', ')}.
- Phrase ids: prefix with "p${id.replace(/\D/g, '').replace(/^1/, '').replace(/^0/, '')}-" (e.g. "p4-…").
- 2–3 dialogues, 8–14 phrases, 5–8 theory blocks (include tables for grammar), 15–25 vocabulary items, 4–6 realTalk, 8–12 practice items (mix choose, gap, order, respond), and a mission.
- Mark anything uncertain with a // CHECK: comment.

=== SCHEMA (docs/CONTENT_SCHEMA.md) ===
${schema}

=== CAST (src/content/cast.js) ===
${castSrc}

=== EXEMPLAR CHAPTER (src/content/chapters/a1-01.js) ===
${exemplar}
${usePdf ? '' : `\n=== TEXTBOOK LESSON TEXT (pdftotext, pages ${pages}) ===\n${text}`}`;

// ---- 3. call Gemini ----
const model = process.env.GEMINI_MODEL || 'gemini-2.5-pro';
const body = {
  contents: [{ role: 'user', parts: [{ text: prompt }, ...(pdfPart ? [pdfPart] : [])] }],
  generationConfig: { temperature: 0.4, maxOutputTokens: 65536 },
};
let url;
const headers = { 'Content-Type': 'application/json' };
if (process.env.GEMINI_API_KEY) {
  url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(process.env.GEMINI_API_KEY)}`;
} else if (process.env.GOOGLE_CLOUD_PROJECT) {
  const loc = process.env.GOOGLE_CLOUD_LOCATION || 'us-central1';
  const token = execSync('gcloud auth application-default print-access-token').toString().trim();
  headers.Authorization = `Bearer ${token}`;
  const host = loc === 'global' ? 'aiplatform.googleapis.com' : `${loc}-aiplatform.googleapis.com`;
  url = `https://${host}/v1/projects/${process.env.GOOGLE_CLOUD_PROJECT}/locations/${loc}/publishers/google/models/${model}:generateContent`;
} else {
  console.error('Set GEMINI_API_KEY (or GOOGLE_CLOUD_PROJECT for Vertex AI) in .env');
  process.exit(1);
}

console.log(`Asking ${model} to draft ${id}… (this can take a minute or two)`);
const res = await fetch(url, { method: 'POST', headers, body: JSON.stringify(body) });
if (!res.ok) { console.error(`HTTP ${res.status}: ${(await res.text()).slice(0, 800)}`); process.exit(1); }
const data = await res.json();
let code = (data.candidates?.[0]?.content?.parts ?? []).map((p) => p.text ?? '').join('');
code = code.replace(/^\s*```(?:js|javascript)?\s*/i, '').replace(/```\s*$/, '').trim();
if (!code.includes('export default')) { console.error('Model did not return a module:\n', code.slice(0, 1000)); process.exit(1); }

// ---- 4. save + sanity check ----
const draftsDir = path.join(ROOT, 'src/content/drafts');
mkdirSync(draftsDir, { recursive: true });
const out = path.join(draftsDir, `${id}.js`);
writeFileSync(out, `// DRAFT generated from ${path.basename(pdf)} pages ${pages} by ${model} on ${new Date().toISOString().slice(0, 10)}.\n// Review, then move to src/content/chapters/ and register in src/content/index.js.\n\n${code}\n`);
try {
  const mod = await import(`${pathToFileURL(out).href}?t=${Date.now()}`);
  const c = mod.default;
  console.log(`✓ ${out}\n  ${c.dialogues?.length ?? 0} dialogues · ${c.phrases?.length ?? 0} phrases · ${c.theory?.length ?? 0} theory · ${c.vocabulary?.length ?? 0} words · ${c.practice?.length ?? 0} exercises`);
  const checks = (code.match(/CHECK:/g) ?? []).length;
  if (checks) console.log(`  ${checks} CHECK note(s) to review.`);
} catch (e) {
  console.error(`Saved ${out}, but it does not parse: ${e.message}\nFix the syntax by hand (or re-run).`);
  process.exit(1);
}
