#!/usr/bin/env node
// Compile the German course (src/content) into Artico's Social Fluency data format, so the
// forked Artico UI renders it with its real Study / Practice screens.
//
//   node scripts/compile-course.mjs        (runs automatically before dev / build)
//
// Outputs
//   src/web/social-fluency/catalog.json           Learn directory + navigation labels
//   public/social-fluency/manifest.json           course manifest
//   public/social-fluency/search-index.json       chapter search
//   public/social-fluency/lessons/lesson-N.json   one file per chapter (planned chapters get a short placeholder)
//
// Mapping (our schema → Artico blocks)
//   dialogue            → section with phrase-clusters (key exchanges, 📘/🗣️ variants as "or") + conversation player
//   phrases             → phrase-shelf
//   theory              → guide-callout (examples / table rows become comparison items)
//   realTalk            → guide-callout "Textbook vs real German"
//   vocabulary          → vocab-cards (+ vocab practice cards)
//   practice choose/gap/order → scene check quiz;  respond → practice card with coupled reply
//   mission             → final guide-callout
//
// Every id starts with `l<lessonNumber>-` — Artico's recorded-audio lookup depends on it.

import { mkdirSync, writeFileSync, readdirSync, unlinkSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as content from '../src/content/index.js';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_PUBLIC = path.join(ROOT, 'public/social-fluency');
const OUT_LESSONS = path.join(OUT_PUBLIC, 'lessons');
const OUT_CATALOG = path.join(ROOT, 'src/web/social-fluency/catalog.json');

const ROMAN = ['I', 'II', 'III', 'IV', 'V'];
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const ACCENTS = ['blue', 'teal', 'purple', 'warm'];

// Cast → Artico avatar + side + voice slot
const CAST_STAGE = {
  lakshmi: { avatar: 'lakshmi', side: 'right', slot: 1 },
  jonas: { avatar: 'ben', side: 'left', slot: 0 },
  lena: { avatar: 'maya', side: 'left', slot: 0 },
  hannah: { avatar: 'sara', side: 'left', slot: 0 },
  weber: { avatar: 'emma', side: 'left', slot: 0 },
  schmidt: { avatar: 'dan', side: 'left', slot: 0 },
  klein: { avatar: 'leo', side: 'left', slot: 0 },
  tobias: { avatar: 'alex', side: 'left', slot: 0 },
  examiner: { avatar: 'leo', side: 'left', slot: 0 },
  narrator: { avatar: 'sam', side: 'left', slot: 0 },
};

// Illustration choices (Artico SpotSceneKey). Chapters/dialogues may override with `scene`.
const CHAPTER_SCENES = {
  'sf-01': { zero: 'hello-wave', dialogues: ['morning-street', 'classroom-campus', 'grocery-checkout'] },
  'sf-02': { zero: 'self-intro-handshake', dialogues: ['classroom-campus', 'group-gathering', 'bank-post-desk'] },
  'sf-03': { zero: 'phone-call', dialogues: ['phone-call', 'afternoon-park', 'grocery-checkout'] },
};
const UNIT_SCENES = {
  kontakte: 'hello-wave',
  'leben-zuhause': 'home-living',
  'alltag-unterwegs': 'cafe-counter',
  'wohnen-gesundheit-aemter': 'doctor-clinic',
  'studium-ausbildung': 'classroom-campus',
  arbeitsalltag: 'office-desk',
  'kultur-natur': 'afternoon-park',
  gesellschaft: 'opinion-table-chat',
  ausdruck: 'reunion-smile',
  'echtes-deutsch': 'group-gathering',
};

// Fixed section labels
const L = {
  start: { en: 'Start', ne: 'सुरुवात' },
  phrases: { en: 'Useful phrases', ne: 'काम लाग्ने वाक्यांश' },
  phrasesLead: { en: 'The chunks you will reuse again and again — with when to use them.', ne: 'बारम्बार प्रयोग हुने वाक्यांश — कहिले प्रयोग गर्ने भन्ने सहित।' },
  theory: { en: 'Understand it', ne: 'बुझौँ' },
  theoryLead: { en: 'How it works, explained through Nepali where Nepali helps.', ne: 'यो कसरी काम गर्छ — नेपालीले सघाउने ठाउँमा नेपालीबाटै।' },
  words: { en: 'Words', ne: 'शब्दहरू' },
  wordsLead: { en: 'Learn every noun with der / die / das and its plural.', ne: 'हरेक नाम der / die / das र बहुवचनसँगै सिक्नुहोस्।' },
  keyExchanges: { en: 'Key exchanges', ne: 'मुख्य कुराकानी' },
  realTalk: { en: 'Textbook German vs. real German', ne: 'किताबको जर्मन र बोलचालको जर्मन' },
  realTalkBody: { en: 'The textbook form is always correct and is what the exam expects. The real form is what you will hear on the street.', ne: 'किताबको रूप सधैं सही हुन्छ र परीक्षामा त्यही चाहिन्छ। बोलचालको रूप चाहिँ सडकमा सुनिने हो।' },
  textbookToReal: { en: '📘 Textbook → 🗣️ Real', ne: '📘 किताब → 🗣️ बोलचाल' },
  orReal: { en: '🗣️ Real', ne: '🗣️ बोलचाल' },
  mission: { en: 'Your small mission', ne: 'आजको सानो काम' },
  other: { en: 'Other person', ne: 'अर्को मान्छे' },
  you: { en: 'How you reply', ne: 'तपाईंको जवाफ' },
  example: { en: 'Example', ne: 'उदाहरण' },
  formal: { en: 'Formal · Sie', ne: 'औपचारिक · Sie' },
  informal: { en: 'Informal · du', ne: 'अनौपचारिक · du' },
  neutral: { en: 'Any situation', ne: 'जहाँ पनि' },
  reorder: { en: 'Which word order is correct?', ne: 'कुन शब्दक्रम सही हो?' },
  comingTitle: { en: 'This chapter is being prepared', ne: 'यो पाठ तयार हुँदै छ' },
};
const CALLOUT_PREFIX = {
  why: { en: 'Why this matters · ', ne: 'किन महत्त्वपूर्ण · ' },
  watch: { en: 'Watch this · ', ne: 'ध्यान दिनुहोस् · ' },
  say: { en: 'Say it this way · ', ne: 'यसरी भन्नुहोस् · ' },
  try: { en: 'Try it now · ', ne: 'अहिले नै गर्नुहोस् · ' },
  know: { en: 'Good to know · ', ne: 'जान्नु राम्रो · ' },
  nepali: { en: 'Nepali bridge · ', ne: 'नेपालीले सघाउँछ · ' },
  text: { en: '', ne: '' },
};

const lt = (g) => (g ? { en: g.en ?? '', ne: g.ne ?? g.en ?? '' } : { en: '', ne: '' });
const same = (s) => ({ en: s, ne: s });
const cat = (a, b) => ({ en: `${a.en}${b.en}`, ne: `${a.ne}${b.ne}` });
const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
const nounLabel = (v) => (v.article ? `${v.article} ${v.de}` : v.de);

// ---------- syllabus → numbering ----------
// Social Fluency is purely everyday German (5 Parts, 50 chapters).
// Official CEFR Exam courses (A1–C2) live separately under Exam (Application).
const allLevels = content.levels;
const entries = content.allChapterEntries();
const numberOf = Object.fromEntries(entries.map((e, i) => [e.id, i + 1]));
const levelIndex = Object.fromEntries(allLevels.map((l, i) => [l.id, i]));

function unitPos(entry) {
  const level = allLevels[levelIndex[entry.level]];
  const ui = level.units.findIndex((u) => u.id === entry.unit);
  return { roman: ROMAN[levelIndex[entry.level]], letter: LETTERS[ui], level, unit: level.units[ui] };
}

function adjacent(n) {
  const e = entries[n - 1];
  if (!e) return null;
  return { lessonNumber: n, title: e.title.en, localizedTitle: chapterTitle(e) };
}

// Lesson title shown in banners: German title, with the meaning in the explanation language.
function chapterTitle(entry) {
  return { en: `${entry.title.de}`, ne: `${entry.title.de}` };
}

// ---------- block builders ----------
function clusterFromDialogue(n, d, di) {
  // Pair each line with the next line from a different speaker: (prompt → reply).
  const clusters = [];
  const lines = d.lines;
  for (let i = 0; i < lines.length - 1; i += 2) {
    const a = lines[i];
    const b = lines[i + 1];
    if (!b || a.speaker === b.speaker) continue;
    const line = (l, role) => {
      const items = [{ id: `l${n}-x${di + 1}-${l.id}-${role}`, en: l.de, spokenText: l.de, meaning: lt(l) }];
      if (l.spoken && l.spoken !== l.de) {
        items.push({ id: `l${n}-x${di + 1}-${l.id}-${role}-real`, en: l.spoken, spokenText: l.spoken, tag: L.orReal, meaning: lt(l) });
      }
      return items;
    };
    clusters.push({
      id: `l${n}-cl${di + 1}-${i / 2 + 1}`,
      situation: lt(d.title),
      promptSpeaker: a.speaker === 'lakshmi' ? 'you' : 'them',
      promptRole: a.speaker === 'lakshmi' ? L.you : same(content.cast[a.speaker]?.name ?? a.speaker),
      replyRole: b.speaker === 'lakshmi' ? L.you : same(content.cast[b.speaker]?.name ?? b.speaker),
      prompts: line(a, 'p'),
      replies: line(b, 'r'),
    });
  }
  return {
    kind: 'phrase-clusters',
    id: `l${n}-de-clusters-${di + 1}`,
    title: L.keyExchanges,
    clusters,
    note: d.register === 'formal' ? L.formal : L.informal,
  };
}

function conversationBlock(n, d, di, scene) {
  return {
    kind: 'conversation',
    id: `l${n}-de-dlg-${di + 1}`,
    mode: 'spoken',
    title: lt(d.title),
    setting: lt(d.setting),
    scene,
    sceneFraming: 'framed',
    seed: n * 10 + di + 1,
    turns: d.lines.map((l) => {
      const s = CAST_STAGE[l.speaker] ?? CAST_STAGE.narrator;
      return {
        id: `l${n}-d${di + 1}-${l.id}`,
        who: content.cast[l.speaker]?.name ?? l.speaker,
        avatar: s.avatar,
        side: s.side,
        speakerIndex: s.slot,
        en: l.de,
        spokenText: l.de,
        highlights: l.focus ?? [],
        meaning: lt(l),
      };
    }),
    note: d.register === 'formal' ? L.formal : L.informal,
  };
}

function theoryBlock(n, t, ti) {
  const items = [];
  (t.examples ?? []).forEach((e, ei) =>
    items.push({ id: `l${n}-th${ti + 1}-e${ei + 1}`, badge: L.example, tone: 'neutral', en: e.de, spokenText: e.de, explanation: lt(e) }),
  );
  if (t.table) {
    const head = t.table.head.slice(1);
    t.table.rows.forEach((row, ri) => {
      const cells = row.slice(1);
      items.push({
        id: `l${n}-th${ti + 1}-r${ri + 1}`,
        badge: same(row[0] || '·'),
        tone: 'good',
        en: cells.map((c, ci) => (head[ci] ? `${c}` : c)).join('  ·  '),
        spokenText: cells.join('. '),
        explanation: same(head.join('  ·  ')),
      });
    });
  }
  return {
    kind: 'guide-callout',
    id: `l${n}-th${ti + 1}`,
    title: cat(CALLOUT_PREFIX[t.kind] ?? CALLOUT_PREFIX.text, lt(t.title)),
    body: lt(t.body),
    ...(items.length ? { items } : {}),
    ...(t.table?.caption ? { note: lt(t.table.caption) } : {}),
  };
}

function realTalkBlock(n, realTalk) {
  return {
    kind: 'guide-callout',
    id: `l${n}-realtalk`,
    title: L.realTalk,
    body: L.realTalkBody,
    items: realTalk.map((r, i) => ({
      id: `l${n}-rt${i + 1}`,
      badge: L.textbookToReal,
      tone: 'good',
      en: r.textbook,
      spokenText: r.textbook,
      replyEn: r.spoken,
      replySpokenText: r.spoken,
      explanation: lt(r.note),
    })),
  };
}

function vocabBlock(n, vocab) {
  return {
    kind: 'vocab-cards',
    id: `l${n}-vocab`,
    title: L.words,
    upfrontCount: Math.min(8, vocab.length),
    items: vocab.map((v) => ({
      id: `l${n}-v-${v.id}`,
      en: nounLabel(v),
      illustrationKey: v.en.split(/[;,(]/)[0].trim(),
      spokenText: nounLabel(v),
      meaning: {
        en: `${v.en}${v.plural && v.plural !== '—' ? ` · plural: ${v.plural}` : ''}`,
        ne: `${v.ne}${v.plural && v.plural !== '—' ? ` · बहुवचन: ${v.plural}` : ''}`,
      },
      ...(v.example ? { example: v.example.de, exampleSpokenText: v.example.de, exampleUnderline: v.de } : {}),
    })),
  };
}

function phraseShelf(n, phrases, scene) {
  return {
    kind: 'phrase-shelf',
    id: `l${n}-phrases`,
    title: L.phrases,
    scene,
    sceneFraming: 'spot',
    seed: n * 7,
    options: phrases.map((p) => ({
      id: `l${n}-p-${p.id}`,
      en: p.de,
      spokenText: p.de,
      context: p.note ? cat(p.register ? cat(L[p.register] ?? L.neutral, { en: ' — ', ne: ' — ' }) : { en: '', ne: '' }, lt(p.note)) : (L[p.register] ?? L.neutral),
      meaning: lt(p),
      ...(p.spoken ? { replySample: { en: `🗣️ ${p.spoken}`, spokenText: p.spoken, meaning: L.orReal } } : {}),
    })),
  };
}

// ---------- practice ----------
function wrongOrders(sentence) {
  const punct = sentence.match(/[.?!]$/)?.[0] ?? '';
  const words = sentence.replace(/[.?!]$/, '').split(/\s+/);
  const out = new Set();
  const join = (w) => w.join(' ') + punct;
  const swap = (i, j) => { const w = [...words]; [w[i], w[j]] = [w[j], w[i]]; return join(w); };
  // Move the verb (position 2) to the end — the classic Nepali-speaker error ("Ich aus Nepal komme").
  if (words.length >= 3) {
    const w = [...words];
    const [verb] = w.splice(1, 1);
    out.add(join([...w, verb]));
  }
  for (let i = 0; i < words.length - 1 && out.size < 4; i++) out.add(swap(i, i + 1));
  out.delete(sentence);
  return [...out].slice(0, 2);
}

function situationalQuestions(n, c) {
  const qs = [];
  (c.practice ?? []).forEach((p, i) => {
    const id = `l${n}-q${i + 1}`;
    if (p.type === 'choose') {
      qs.push({
        id, options: p.options, correctIndex: p.answer, explanation: lt(p.explain),
        prompt: p.de ? { en: `${p.prompt.en}\n„${p.de}“`, ne: `${p.prompt.ne}\n„${p.de}“` } : lt(p.prompt),
      });
    } else if (p.type === 'gap') {
      qs.push({
        id, options: p.options.map((o) => p.de.replace('___', o)), correctIndex: p.answer, explanation: lt(p.explain),
        prompt: { en: `${p.prompt.en}\n„${p.de.replace('___', '_____')}“`, ne: `${p.prompt.ne}\n„${p.de.replace('___', '_____')}“` },
      });
    } else if (p.type === 'order') {
      const wrong = wrongOrders(p.de);
      const options = [p.de, ...wrong];
      // deterministic shuffle
      const rot = (n + i) % options.length;
      const shuffled = [...options.slice(rot), ...options.slice(0, rot)];
      qs.push({
        id, options: shuffled, correctIndex: shuffled.indexOf(p.de), explanation: lt(p.explain),
        prompt: cat(lt(p.prompt), { en: `\n${L.reorder.en}`, ne: `\n${L.reorder.ne}` }),
      });
    }
  });
  return qs;
}

function practicePhrases(n, c, sections) {
  const out = [];
  const seen = new Set();
  const sectionOf = (key) => sections.find((s) => s._key === key) ?? sections[0];
  const push = (item) => { if (!seen.has(item.en)) { seen.add(item.en); out.push(item); } };

  // 1. Lakshmi's lines in the dialogues = what she needs to be able to say.
  c.dialogues.forEach((d, di) => {
    const sec = sectionOf(`dlg-${di}`);
    d.lines.forEach((l, li) => {
      if (l.speaker !== 'lakshmi') return;
      const prev = d.lines[li - 1];
      push({
        id: `l${n}-pr-${d.id}-${l.id}`,
        en: l.de, spokenText: l.de, practiceKind: 'phrase',
        ...(prev ? { coupledReply: { en: prev.de, spokenText: prev.de } } : {}),
        sectionNumber: sec.number, sectionLabel: sec.shortTitle,
        contextCue: lt(d.setting), meaning: lt(l), scene: sec.phraseScene, seed: n * 13 + li,
        isCoreStarter: true,
      });
    });
  });
  // 2. Useful phrases.
  const ps = sectionOf('phrases');
  (c.phrases ?? []).forEach((p, pi) => push({
    id: `l${n}-pr-${p.id}`, en: p.de, spokenText: p.de, practiceKind: 'phrase',
    sectionNumber: ps.number, sectionLabel: ps.shortTitle,
    contextCue: lt(p.note ?? p), meaning: lt(p), scene: ps.phraseScene, seed: n * 17 + pi,
    isCoreStarter: pi < 6,
  }));
  // 3. "Respond" exercises: answer the cue.
  (c.practice ?? []).filter((p) => p.type === 'respond').forEach((p, ri) => push({
    id: `l${n}-pr-respond-${ri + 1}`, en: p.model.de, spokenText: p.model.de, practiceKind: 'phrase',
    coupledReply: { en: p.cue.de, spokenText: p.cue.de },
    sectionNumber: ps.number, sectionLabel: ps.shortTitle,
    contextCue: lt(p.prompt), meaning: lt(p.explain ?? p.prompt), scene: ps.phraseScene, seed: n * 19 + ri,
    isCoreStarter: true,
  }));
  // 4. Vocabulary.
  const ws = sectionOf('words');
  (c.vocabulary ?? []).forEach((v, vi) => push({
    id: `l${n}-pv-${v.id}`, en: v.example?.de ?? nounLabel(v), spokenText: v.example?.de ?? nounLabel(v),
    practiceKind: 'vocab', vocabWord: nounLabel(v), vocabWordSpoken: nounLabel(v),
    illustrationKey: v.en.split(/[;,(]/)[0].trim(),
    vocabShortGloss: lt(v), vocabMeaningEn: v.en, exampleUnderline: v.de,
    sectionNumber: ws.number, sectionLabel: ws.shortTitle,
    contextCue: lt(v), meaning: lt(v.example ?? v), seed: n * 23 + vi,
    isCoreStarter: false,
  }));
  return out;
}

// ---------- lesson ----------
function buildLesson(entry) {
  const n = numberOf[entry.id];
  const { roman, letter, level, unit } = unitPos(entry);
  const c = content.chaptersById[entry.id];
  const scenes = CHAPTER_SCENES[entry.id] ?? {};
  const zeroScene = c?.scene ?? scenes.zero ?? UNIT_SCENES[entry.unit] ?? 'hello-wave';
  const base = {
    lessonNumber: n,
    slug: entry.id,
    title: entry.title.en,
    localizedTitle: chapterTitle(entry),
    unitRoman: roman,
    unitTitle: level.title.en,
    localizedUnitTitle: lt(level.title),
    subunitLetter: letter,
    subunitTitle: unit.title.en,
    localizedSubunitTitle: { en: `${unit.title.de} · ${unit.title.en}`, ne: `${unit.title.de} · ${unit.title.ne}` },
    prevLesson: adjacent(n - 1),
    nextLesson: adjacent(n + 1),
  };

  if (entry.examModule) return buildExamLesson(entry, base, zeroScene);

  if (!c) {
    return {
      ...base,
      goal: lt(entry.title),
      sectionZero: {
        title: L.comingTitle,
        paragraphs: [
          { en: `“${entry.title.de}” — ${entry.title.en}. This chapter is on the syllabus but has not been written yet.`, ne: `“${entry.title.de}” — ${entry.title.ne}। यो पाठ पाठ्यक्रममा छ, तर अझै लेखिएको छैन।` },
          ...(entry.textbookRef ? [same(`📘 ${entry.textbookRef}`)] : []),
        ],
        scene: zeroScene,
        sceneFraming: 'framed',
        seed: n,
      },
      sections: [],
      practicePhrases: [],
      situationalQuestions: [],
      _phraseCount: 0,
    };
  }

  const sections = [];
  let num = 1;
  const addSection = (key, s) => {
    const number = String(num++).padStart(2, '0');
    sections.push({ _key: key, id: `sec-${number}`, number, accent: ACCENTS[(num - 2) % ACCENTS.length], ...s });
  };

  c.dialogues.forEach((d, di) => {
    const scene = d.scene ?? scenes.dialogues?.[di] ?? zeroScene;
    addSection(`dlg-${di}`, {
      title: lt(d.title),
      shortTitle: lt(d.title),
      lead: lt(d.setting),
      phraseScene: scene,
      phraseSceneCaption: lt(d.setting),
      phraseSeed: n * 10 + di,
      blocks: [clusterFromDialogue(n, d, di), conversationBlock(n, d, di, scene)],
    });
  });

  if (c.phrases?.length) {
    addSection('phrases', {
      title: L.phrases, shortTitle: L.phrases, lead: L.phrasesLead, phraseScene: zeroScene,
      blocks: [phraseShelf(n, c.phrases, zeroScene)],
    });
  }

  const theoryBlocks = (c.theory ?? []).map((t, ti) => theoryBlock(n, t, ti));
  if (c.realTalk?.length) theoryBlocks.push(realTalkBlock(n, c.realTalk));
  if (theoryBlocks.length) {
    addSection('theory', { title: L.theory, shortTitle: L.theory, lead: L.theoryLead, blocks: theoryBlocks });
  }

  if (c.vocabulary?.length) {
    addSection('words', { title: L.words, shortTitle: L.words, lead: L.wordsLead, blocks: [vocabBlock(n, c.vocabulary)] });
  }

  if (c.mission) {
    addSection('mission', {
      title: L.mission, shortTitle: L.mission, lead: lt(c.canDo?.[0]),
      blocks: [{ kind: 'guide-callout', id: `l${n}-mission`, title: cat({ en: '🎯 ', ne: '🎯 ' }, L.mission), body: lt(c.mission) }],
    });
  }

  const practice = practicePhrases(n, c, sections);
  const lesson = {
    ...base,
    title: c.title.en,
    goal: lt(c.canDo?.[0] ?? c.title),
    isGoldStandard: true,
    sectionZero: {
      title: L.start,
      paragraphs: [lt(c.situation), {
        en: `After this chapter: ${c.canDo.map((g) => g.en.replace(/^I can /, '')).join(' · ')}`,
        ne: `यो पाठपछि: ${c.canDo.map((g) => g.ne).join(' · ')}`,
      }, ...(c.textbookRef ? [same(`📘 ${c.textbookRef}`)] : [])],
      scene: zeroScene,
      sceneFraming: 'framed',
      seed: n,
    },
    sections: sections.map(({ _key, ...s }) => s),
    practicePhrases: practice,
    situationalQuestions: situationalQuestions(n, c),
  };
  lesson._phraseCount = practice.length;
  return lesson;
}

// ---------- exam lessons ----------
const EXAM_SCENES = { hoeren: 'phone-call', lesen: 'texting-email', schreiben: 'texting-email', sprechen: 'group-intro-three' };
const bullets = (tips) => ({ en: tips.map((t) => `• ${t.en}`).join('\n'), ne: tips.map((t) => `• ${t.ne}`).join('\n') });
const avatarOf = (speaker) => (CAST_STAGE[speaker] ?? CAST_STAGE.narrator);

function buildExamLesson(entry, base, zeroScene) {
  const n = base.lessonNumber;
  const m = exam.modules.find((x) => x.id === entry.examModule);
  const scene = EXAM_SCENES[m.id] ?? zeroScene;
  const sections = [];
  const practice = [];
  const quiz = [];
  let num = 1;

  m.parts.forEach((part, pi) => {
    const blocks = [];
    if (part.tips?.length) {
      blocks.push({ kind: 'guide-callout', id: `l${n}-${part.id}-tips`, title: { en: 'Tips', ne: 'सुझाव' }, body: bullets(part.tips) });
    }
    const task = part.task ? exam.tasks[part.task] : null;
    if (task?.instructions) {
      blocks.push({ kind: 'guide-callout', id: `l${n}-${part.id}-how`, title: { en: 'How to practise', ne: 'कसरी अभ्यास गर्ने' }, body: lt(task.instructions) });
    }
    if (task?.type === 'listening') {
      task.items.forEach((it, ii) => {
        blocks.push({
          kind: 'conversation', id: `l${n}-${part.id}-${it.id}`, mode: 'spoken',
          title: { en: `${ii + 1}. ${it.question.de}`, ne: `${ii + 1}. ${it.question.de}` },
          setting: lt(it.question), scene, sceneFraming: 'framed', seed: n * 31 + ii,
          turns: it.lines.map((l, li) => ({
            id: `l${n}-${it.id}-t${li + 1}`, who: content.cast[l.speaker]?.name ?? l.speaker,
            avatar: avatarOf(l.speaker).avatar, side: avatarOf(l.speaker).side, speakerIndex: avatarOf(l.speaker).slot,
            en: l.de, spokenText: l.de,
          })),
        });
        quiz.push({
          id: `l${n}-q-${it.id}`, options: it.options, correctIndex: it.answer,
          explanation: lt(it.explain ?? { en: `Listen again: ${it.lines.map((l) => l.de).join(' ')}`, ne: `फेरि सुन्नुहोस्: ${it.lines.map((l) => l.de).join(' ')}` }),
          prompt: { en: `🎧 ${part.title.en} ${ii + 1} — ${it.question.en}\n„${it.question.de}“`, ne: `🎧 ${part.title.ne} ${ii + 1} — ${it.question.ne}\n„${it.question.de}“` },
        });
      });
    }
    if (task?.type === 'reading') {
      task.texts.forEach((t) => {
        blocks.push({
          kind: 'guide-callout', id: `l${n}-${part.id}-${t.id}`, title: { en: '📄 Text', ne: '📄 पाठ' },
          body: same(t.de), note: lt(t),
          items: t.items.map((it) => ({
            id: `l${n}-${t.id}-${it.id}`, badge: same(it.answer ? 'Richtig' : 'Falsch'), tone: it.answer ? 'good' : 'caution',
            en: it.statement, spokenText: it.statement, explanation: lt(it.explain ?? { en: '', ne: '' }),
          })),
        });
        t.items.forEach((it) => quiz.push({
          id: `l${n}-q-${t.id}-${it.id}`, options: ['Richtig', 'Falsch'], correctIndex: it.answer ? 0 : 1,
          explanation: lt(it.explain ?? { en: '', ne: '' }),
          prompt: { en: `📄 ${t.de}\n\n→ ${it.statement}`, ne: `📄 ${t.de}\n\n→ ${it.statement}` },
        }));
      });
    }
    if (task?.type === 'message') {
      blocks.push({
        kind: 'guide-callout', id: `l${n}-${part.id}-task`, title: { en: 'The task', ne: 'काम' },
        body: cat(lt(task.situation), { en: `\n\n${bullets(task.points).en}`, ne: `\n\n${bullets(task.points).ne}` }),
        items: [{ id: `l${n}-${part.id}-model`, badge: { en: 'Model answer', ne: 'नमूना उत्तर' }, tone: 'good', en: task.model, spokenText: task.model.replace(/\n/g, ' '), explanation: { en: 'Read it aloud, then write your own version on paper.', ne: 'ठूलो स्वरमा पढ्नुहोस्, अनि कागजमा आफ्नै लेख्नुहोस्।' } }],
      });
      blocks.push({
        kind: 'phrase-shelf', id: `l${n}-${part.id}-frames`, title: { en: 'Useful frames', ne: 'काम लाग्ने ढाँचा' }, scene, sceneFraming: 'spot', seed: n,
        options: task.frames.map((fr, fi) => ({ id: `l${n}-${part.id}-f${fi + 1}`, en: fr, spokenText: fr.replace(/…/g, ''), context: { en: 'Greeting, reason, suggestion, closing', ne: 'सम्बोधन, कारण, सुझाव, बिदा' } })),
      });
      task.frames.forEach((fr, fi) => practice.push({
        id: `l${n}-pr-frame-${fi + 1}`, en: fr, spokenText: fr.replace(/…/g, ''), practiceKind: 'phrase',
        sectionNumber: String(num).padStart(2, '0'), sectionLabel: lt(part.title), contextCue: lt(task.situation), scene, seed: n + fi, isCoreStarter: fi < 6,
      }));
    }
    if (task?.type === 'intro-script') {
      blocks.push({
        kind: 'phrase-shelf', id: `l${n}-${part.id}-intro`, title: { en: 'Your introduction card', ne: 'तपाईंको परिचय कार्ड' }, scene, sceneFraming: 'spot', seed: n,
        options: task.fields.map((fd) => {
          const line = fd.frame.replace('{value}', fd.example);
          return { id: `l${n}-intro-${fd.key}`, en: line, spokenText: line, context: cat(same(`${fd.keyword} — `), lt(fd.label)), meaning: lt(fd.label) };
        }),
      });
      blocks.push({
        kind: 'qa-pairs', id: `l${n}-${part.id}-followups`, title: { en: 'Examiner follow-ups', ne: 'परीक्षकका थप प्रश्न' }, scene, sceneFraming: 'spot', seed: n + 1,
        pairs: task.followUps.map((fu, fi) => ({
          id: `l${n}-fu-${fi + 1}`,
          question: { en: fu.de, spokenText: fu.de, who: 'Prüfer', avatar: 'leo', meaning: lt(fu) },
          reply: { en: fu.model ?? '…', spokenText: fu.model ?? '', who: 'Lakshmi', avatar: 'lakshmi' },
          tip: lt(fu),
        })),
      });
      task.fields.forEach((fd, fi) => {
        const line = fd.frame.replace('{value}', fd.example);
        practice.push({ id: `l${n}-pr-intro-${fd.key}`, en: line, spokenText: line, practiceKind: 'phrase',
          sectionNumber: String(num).padStart(2, '0'), sectionLabel: lt(part.title), contextCue: cat(same(`${fd.keyword} — `), lt(fd.label)), scene, seed: n + fi, isCoreStarter: true });
      });
      task.followUps.filter((fu) => fu.model).forEach((fu, fi) => practice.push({ id: `l${n}-pr-fu-${fi + 1}`, en: fu.model, spokenText: fu.model, practiceKind: 'phrase',
        coupledReply: { en: fu.de, spokenText: fu.de }, sectionNumber: String(num).padStart(2, '0'), sectionLabel: lt(part.title), contextCue: lt(fu), scene, seed: n + 20 + fi, isCoreStarter: true }));
    }
    if (task?.type === 'question-cards') {
      task.decks.forEach((deck, di) => {
        blocks.push({
          kind: 'qa-pairs', id: `l${n}-${part.id}-deck-${di + 1}`, title: same(`Thema: ${deck.topic}`), scene, sceneFraming: 'spot', seed: n + di,
          pairs: deck.cards.map((card, ci) => ({
            id: `l${n}-card-${di + 1}-${ci + 1}`, label: same(`🃏 ${card.word}`),
            question: { en: card.question, spokenText: card.question, who: 'Lakshmi', avatar: 'lakshmi' },
            reply: { en: card.answer, spokenText: card.answer, who: 'Jonas', avatar: 'ben' },
            tip: lt(card.meaning ?? { en: card.word, ne: card.word }),
          })),
        });
        deck.cards.forEach((card, ci) => practice.push({ id: `l${n}-pr-card-${di + 1}-${ci + 1}`, en: card.question, spokenText: card.question, practiceKind: 'phrase',
          sectionNumber: String(num).padStart(2, '0'), sectionLabel: same(deck.topic), contextCue: same(`🃏 ${deck.topic}: ${card.word}`), meaning: lt(card.meaning ?? { en: card.word, ne: card.word }), scene, seed: n + ci, isCoreStarter: ci < 2 }));
      });
    }
    if (task?.type === 'request-cards') {
      blocks.push({
        kind: 'qa-pairs', id: `l${n}-${part.id}-requests`, title: { en: 'Request cards', ne: 'अनुरोध कार्ड' }, scene, sceneFraming: 'spot', seed: n + 9,
        pairs: task.cards.map((card) => ({
          id: `l${n}-req-${card.id}`, label: lt(card.thing),
          question: { en: card.request, spokenText: card.request, who: 'Lakshmi', avatar: 'lakshmi' },
          reply: { en: card.reply ?? '…', spokenText: card.reply ?? '', who: 'Frau Weber', avatar: 'emma' },
          tip: lt(card.meaning ?? card.thing),
        })),
      });
      task.cards.forEach((card, ci) => practice.push({ id: `l${n}-pr-req-${card.id}`, en: card.request, spokenText: card.request, practiceKind: 'phrase',
        sectionNumber: String(num).padStart(2, '0'), sectionLabel: lt(part.title), contextCue: lt(card.thing), meaning: lt(card.meaning ?? card.thing), scene, seed: n + ci, isCoreStarter: ci < 4 }));
    }
    const number = String(num++).padStart(2, '0');
    sections.push({ id: `sec-${number}`, number, accent: ACCENTS[pi % ACCENTS.length], title: lt(part.title), shortTitle: lt(part.title), lead: lt(part.about), phraseScene: scene, blocks });
  });

  // Listening/reading modules have no speaking cards — practise the dialogue lines instead.
  if (!practice.length) {
    sections.forEach((sec) => sec.blocks.filter((b) => b.kind === 'conversation').forEach((b) => b.turns.forEach((t, ti) => practice.push({
      id: `l${n}-pr-${t.id}`, en: t.en, spokenText: t.spokenText, practiceKind: 'phrase', sectionNumber: sec.number, sectionLabel: sec.shortTitle,
      contextCue: b.setting, scene, seed: n + ti, isCoreStarter: practice.length < 8,
    }))));
  }

  const lesson = {
    ...base,
    title: `Goethe A1 · ${m.title.en}`,
    goal: lt(m.about),
    isGoldStandard: true,
    sectionZero: {
      title: { en: `${m.title.de} · ${m.minutes} min`, ne: `${m.title.de} · ${m.minutes} मिनेट` },
      paragraphs: [lt(m.about), ...(m.id === 'hoeren' ? [lt(exam.overview)] : [])],
      scene, sceneFraming: 'framed', seed: n,
    },
    sections, practicePhrases: practice, situationalQuestions: quiz,
  };
  lesson._phraseCount = practice.length;
  return lesson;
}

// ---------- write ----------
mkdirSync(OUT_LESSONS, { recursive: true });
for (const f of readdirSync(OUT_LESSONS)) if (f.endsWith('.json')) unlinkSync(path.join(OUT_LESSONS, f));

const lessons = entries.map(buildLesson);
let totalPhrases = 0;
for (const lesson of lessons) {
  const { _phraseCount, ...data } = lesson;
  totalPhrases += _phraseCount;
  writeFileSync(path.join(OUT_LESSONS, `lesson-${lesson.lessonNumber}.json`), JSON.stringify(data));
}

const units = allLevels.map((level, li) => {
  const levelEntries = entries.filter((e) => e.level === level.id);
  const start = numberOf[levelEntries[0].id];
  const end = numberOf[levelEntries.at(-1).id];
  return {
    roman: ROMAN[li],
    short: level.short ? lt(level.short) : same(`Part ${ROMAN[li]}`),
    title: level.title.en,
    localizedTitle: lt(level.title),
    summary: level.exam,
    localizedSummary: same(level.exam),
    lessonStart: start,
    lessonEnd: end,
    subunits: level.units.map((unit, ui) => {
      const ids = unit.chapters.map((ch) => ch.id);
      return {
        letter: LETTERS[ui],
        title: `${unit.title.de} · ${unit.title.en}`,
        localizedTitle: { en: `${unit.title.de} · ${unit.title.en}`, ne: `${unit.title.de} · ${unit.title.ne}` },
        canDo: unit.title.en,
        localizedCanDo: lt(unit.title),
        lessonStart: numberOf[ids[0]],
        lessonEnd: numberOf[ids.at(-1)],
        lessons: unit.chapters.map((ch) => {
          const lesson = lessons[numberOf[ch.id] - 1];
          return {
            lessonNumber: numberOf[ch.id],
            id: String(numberOf[ch.id]).padStart(2, '0'),
            title: ch.title.en,
            localizedTitle: chapterTitle(ch),
            label: lt(ch.title),
            goal: lesson.goal.en,
            localizedGoal: lesson.goal,
            phraseCount: lesson._phraseCount,
            status: content.chaptersById[ch.id] || ch.examModule ? 'ready' : 'planned',
            slug: ch.id,
          };
        }),
      };
    }),
  };
});

const totals = {
  totalUnits: units.length,
  totalSubunits: units.reduce((n, u) => n + u.subunits.length, 0),
  totalLessons: entries.length,
  totalPhrases,
};

writeFileSync(OUT_CATALOG, JSON.stringify({ ...totals, units }, null, 1));
writeFileSync(path.join(OUT_PUBLIC, 'manifest.json'), JSON.stringify({
  courseTitle: 'Deutsch · Social German',
  localizedCourseTitle: { en: 'Social German', ne: 'दैनिक जर्मन' },
  ...totals,
  units,
}));
writeFileSync(path.join(OUT_PUBLIC, 'search-index.json'), JSON.stringify(lessons.map((l) => ({
  lessonNumber: l.lessonNumber,
  unitRoman: l.unitRoman,
  subunitLetter: l.subunitLetter,
  lessonTitle: l.title,
  localizedTitle: l.localizedTitle,
  localizedGoal: l.goal,
  isGoldStandard: Boolean(l.isGoldStandard),
  sectionTitles: l.sections.map((s) => s.title.en),
  localizedSectionTitles: l.sections.map((s) => s.title),
  samplePhrases: l.practicePhrases.slice(0, 12).map((p) => p.en),
}))));

console.log(`Compiled ${entries.length} chapters (${content.chapters.length} written) · ${totalPhrases} practice items → public/social-fluency/`);
