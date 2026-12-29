#!/usr/bin/env node
// Validates every content file against docs/CONTENT_SCHEMA.md.
// Usage: npm run validate        (exit code 1 on errors; warnings don't fail)

import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import * as content from '../src/content/index.js';

const errors = [];
const warnings = [];
const err = (where, msg) => errors.push(`✗ ${where}: ${msg}`);
const warn = (where, msg) => warnings.push(`! ${where}: ${msg}`);

const DEVANAGARI = /[\u0900-\u097F]/;
const KINDS = ['text', 'why', 'watch', 'say', 'try', 'know', 'nepali'];
const ARTICLES = ['der', 'die', 'das'];
const POS = ['noun', 'verb', 'adj', 'adv', 'phrase', 'other'];
const REGISTERS = ['formal', 'informal', 'neutral'];

const isStr = (s) => typeof s === 'string' && s.trim().length > 0;

function gloss(where, g, { optional = false } = {}) {
  if (g == null) { if (!optional) err(where, 'missing gloss {ne,en}'); return; }
  if (typeof g !== 'object') return err(where, 'gloss must be an object {ne,en}');
  if (!isStr(g.ne)) err(where, 'gloss.ne missing');
  else if (!DEVANAGARI.test(g.ne)) warn(where, 'gloss.ne has no Devanagari — is it Nepali?');
  if (!isStr(g.en)) err(where, 'gloss.en missing');
}

function deText(where, s) {
  if (!isStr(s)) err(where, 'German text (de) missing');
  else if (DEVANAGARI.test(s)) err(where, 'German text contains Devanagari');
}

function example(where, e) {
  deText(`${where}.de`, e?.de);
  gloss(where, e);
}

const castKeys = Object.keys(content.cast);
const speaker = (where, s) => { if (!castKeys.includes(s)) err(where, `unknown speaker "${s}" (cast: ${castKeys.join(', ')})`); };

// ---------- chapters ----------
const entries = content.allChapterEntries();
const entryIds = new Set();
for (const e of entries) {
  if (entryIds.has(e.id)) err('course.js', `duplicate chapter id ${e.id}`);
  entryIds.add(e.id);
}

const vocabIds = new Map();
const phraseIds = new Set();

for (const c of content.chapters) {
  const W = `chapter ${c.id}`;
  const entry = entries.find((e) => e.id === c.id);
  if (!entry) err(W, 'not listed in course.js');
  else if (entry.unit !== c.unit) err(W, `unit ${c.unit} ≠ course.js ${entry.unit}`);
  if (!['ready', 'draft'].includes(c.status)) err(W, 'status must be ready | draft');
  deText(`${W}.title.de`, c.title?.de); gloss(`${W}.title`, c.title);
  if (!c.canDo?.length) err(W, 'canDo is empty');
  c.canDo?.forEach((g, i) => gloss(`${W}.canDo[${i}]`, g));
  gloss(`${W}.situation`, c.situation);
  gloss(`${W}.mission`, c.mission);

  const lineIds = new Set();
  if (!c.dialogues?.length) err(W, 'no dialogues');
  for (const d of c.dialogues ?? []) {
    const D = `${W}.${d.id}`;
    gloss(`${D}.title`, d.title); gloss(`${D}.setting`, d.setting);
    if (!['formal', 'informal'].includes(d.register)) err(D, 'register must be formal | informal');
    if (!d.lines?.length) err(D, 'no lines');
    for (const l of d.lines ?? []) {
      const L = `${D}.${l.id}`;
      if (lineIds.has(l.id)) err(L, 'duplicate line id');
      lineIds.add(l.id);
      speaker(L, l.speaker);
      deText(`${L}.de`, l.de);
      if (l.spoken != null) deText(`${L}.spoken`, l.spoken);
      gloss(L, l);
      for (const f of l.focus ?? []) if (!l.de.includes(f)) err(L, `focus "${f}" not found in de`);
      const words = l.de.split(/\s+/).length;
      if (words > 14) warn(L, `${words} words — hard to shadow, consider splitting`);
    }
  }

  for (const p of c.phrases ?? []) {
    const P = `${W}.phrase ${p.id}`;
    if (phraseIds.has(p.id)) err(P, 'duplicate phrase id (must be unique across course)');
    phraseIds.add(p.id);
    deText(`${P}.de`, p.de); gloss(P, p); gloss(`${P}.note`, p.note, { optional: true });
    if (p.register && !REGISTERS.includes(p.register)) err(P, 'bad register');
  }

  for (const [i, t] of (c.theory ?? []).entries()) {
    const T = `${W}.theory[${i}]`;
    if (!KINDS.includes(t.kind)) err(T, `kind must be one of ${KINDS.join(', ')}`);
    gloss(`${T}.title`, t.title); gloss(`${T}.body`, t.body);
    t.examples?.forEach((e, j) => example(`${T}.examples[${j}]`, e));
    if (t.table) {
      gloss(`${T}.table.caption`, t.table.caption, { optional: true });
      t.table.rows?.forEach((r, j) => { if (r.length !== t.table.head.length) err(T, `table row ${j} has ${r.length} cells, head has ${t.table.head.length}`); });
    }
  }

  for (const v of c.vocabulary ?? []) {
    const V = `${W}.vocab ${v.id}`;
    if (!isStr(v.id)) err(V, 'missing id');
    if (vocabIds.has(v.id)) err(V, `duplicate vocab id (also in ${vocabIds.get(v.id)})`);
    vocabIds.set(v.id, c.id);
    deText(`${V}.de`, v.de); gloss(V, v);
    if (!POS.includes(v.pos)) err(V, `pos must be one of ${POS.join(', ')}`);
    if (v.pos === 'noun') {
      if (!ARTICLES.includes(v.article)) err(V, 'noun needs article der | die | das');
      if (!isStr(v.plural)) err(V, 'noun needs plural (use "—" if none)');
      if (/^(der|die|das)\s/i.test(v.de)) err(V, 'de must not include the article');
    }
    if (v.example) example(`${V}.example`, v.example);
  }

  for (const r of c.realTalk ?? []) {
    deText(`${W}.realTalk`, r.textbook); deText(`${W}.realTalk`, r.spoken); gloss(`${W}.realTalk.note`, r.note);
  }

  for (const [i, p] of (c.practice ?? []).entries()) {
    const Q = `${W}.practice[${i}] (${p.type})`;
    gloss(`${Q}.prompt`, p.prompt);
    gloss(`${Q}.explain`, p.explain, { optional: true });
    if (p.type === 'choose' || p.type === 'gap') {
      if (!Array.isArray(p.options) || p.options.length < 2) err(Q, 'needs ≥ 2 options');
      if (!(Number.isInteger(p.answer) && p.answer >= 0 && p.answer < (p.options?.length ?? 0))) err(Q, 'answer index out of range');
      if (p.type === 'gap' && !p.de?.includes('___')) err(Q, 'gap de needs ___');
    } else if (p.type === 'order') {
      deText(`${Q}.de`, p.de);
      if (p.de?.split(/\s+/).length < 3) err(Q, 'order needs ≥ 3 words');
    } else if (p.type === 'respond') {
      deText(`${Q}.cue`, p.cue?.de); speaker(`${Q}.cue`, p.cue?.speaker);
      deText(`${Q}.model`, p.model?.de); speaker(`${Q}.model`, p.model?.speaker);
    } else err(Q, 'unknown practice type');
  }
  if (!c.practice?.length) warn(W, 'no practice');
  if (!c.vocabulary?.length) warn(W, 'no vocabulary');
}

// Every file in chapters/ must be registered.
const chapterDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '../src/content/chapters');
for (const f of readdirSync(chapterDir)) {
  if (!f.endsWith('.js') || f === 'index.js') continue;
  const id = f.replace(/\.js$/, '');
  if (!content.chaptersById[id]) warn(`chapters/${f}`, 'file exists but is not registered in src/content/index.js');
}

// ---------- foundations ----------
{
  const a = content.alphabet;
  gloss('alphabet.intro', a.intro);
  if ((a.letters?.length ?? 0) < 30) err('alphabet', `expected 30 letters (26 + Ä Ö Ü ß), got ${a.letters?.length}`);
  for (const l of a.letters ?? []) {
    const L = `alphabet.${l.letter}`;
    if (!isStr(l.letter) || !isStr(l.say)) err(L, 'letter/say missing');
    if (!isStr(l.approx) || !DEVANAGARI.test(l.approx)) err(L, 'approx must be Devanagari');
    example(`${L}.example`, l.example);
    gloss(`${L}.note`, l.note, { optional: true });
  }
  gloss('alphabet.spelling.intro', a.spelling?.intro);
  a.spelling?.examples?.forEach((e, j) => example(`alphabet.spelling.examples[${j}]`, e));

  const t = content.twisters;
  gloss('twisters.intro', t.intro);
  for (const x of t.items ?? []) {
    deText(`twisters.${x.id}`, x.de); gloss(`twisters.${x.id}`, x); gloss(`twisters.${x.id}.focus`, x.focus);
  }
}

// ---------- exam ----------
for (const [id, exam] of Object.entries(content.exams)) {
  const E = `exam ${id}`;
  gloss(`${E}.overview`, exam.overview);
  for (const m of exam.modules ?? []) {
    gloss(`${E}.${m.id}.title`, m.title); gloss(`${E}.${m.id}.about`, m.about);
    for (const p of m.parts ?? []) {
      gloss(`${E}.${p.id}.title`, p.title); gloss(`${E}.${p.id}.about`, p.about);
      p.tips?.forEach((g, i) => gloss(`${E}.${p.id}.tips[${i}]`, g));
      if (p.task && !exam.tasks?.[p.task]) err(`${E}.${p.id}`, `task "${p.task}" not found in tasks`);
    }
  }
  for (const [tid, task] of Object.entries(exam.tasks ?? {})) {
    const T = `${E}.tasks.${tid}`;
    gloss(`${T}.instructions`, task.instructions);
    if (task.type === 'listening') {
      for (const it of task.items ?? []) {
        it.lines?.forEach((l) => { speaker(`${T}.${it.id}`, l.speaker); deText(`${T}.${it.id}`, l.de); });
        if (!(it.answer >= 0 && it.answer < it.options?.length)) err(`${T}.${it.id}`, 'answer out of range');
      }
    } else if (task.type === 'reading') {
      for (const tx of task.texts ?? []) {
        deText(`${T}.${tx.id}`, tx.de);
        tx.items?.forEach((it) => { if (typeof it.answer !== 'boolean') err(`${T}.${tx.id}.${it.id}`, 'answer must be boolean'); });
      }
    } else if (task.type === 'message') {
      gloss(`${T}.situation`, task.situation); deText(`${T}.model`, task.model);
    } else if (task.type === 'intro-script') {
      task.fields?.forEach((f) => { gloss(`${T}.${f.key}.label`, f.label); if (!f.frame?.includes('{value}')) err(`${T}.${f.key}`, 'frame needs {value}'); });
    } else if (task.type === 'question-cards') {
      task.decks?.forEach((d) => d.cards?.forEach((c) => { deText(`${T}.${c.word}`, c.question); deText(`${T}.${c.word}`, c.answer); }));
    } else if (task.type === 'request-cards') {
      task.cards?.forEach((c) => { gloss(`${T}.${c.id}.thing`, c.thing); deText(`${T}.${c.id}`, c.request); });
    } else err(T, `unknown task type ${task.type}`);
  }
}

// ---------- report ----------
const vocabCount = vocabIds.size;
console.log(`Chapters: ${content.chapters.length} written / ${entries.length} planned · Vocabulary: ${vocabCount} · Phrases: ${phraseIds.size}`);
if (warnings.length) console.log(`\n${warnings.length} warning(s):\n${warnings.join('\n')}`);
if (errors.length) {
  console.error(`\n${errors.length} error(s):\n${errors.join('\n')}`);
  process.exit(1);
}
console.log('\n✓ Content is valid.');
