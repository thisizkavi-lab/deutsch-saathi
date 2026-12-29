// Automated curriculum quality, accuracy, and falsification validator for Goethe A1–C2 Core Courses.
// Checks structural completeness, valid Artico SpotArtwork scenes & PersonAvatars, German gender articles,
// 100% Redemittel gloss coverage, plain English (no twisted jargon), and natural Kathmandu Nepali
// (no heavy Sanskritized bookish Nepali and no Hindi-isms).

import { EXAM_LEVELS } from '../src/content/exam/catalog.js';
import { EXAM_REDEMITTEL } from '../src/content/exam/redemittel.js';
import { findCoreLesson, findRedemittelGloss, loadExamLevelContent } from '../src/content/exam/coreLessons.js';

const VALID_SCENES = new Set([
  'hello-wave', 'reunion-smile', 'self-intro-handshake', 'group-intro-three',
  'listening-nod', 'thinking-pause', 'pardon-lean-in', 'favor-empty-chair',
  'offer-carry-box', 'choice-coffee-tea', 'opinion-table-chat', 'thank-you-cup',
  'compliment-smile', 'excuse-vs-sorry', 'goodbye-doorway-wave', 'personality-trip-plan',
  'otc-aisle-consult', 'rx-pickup-window', 'morning-street', 'afternoon-park',
  'evening-night', 'group-gathering', 'reunion-hug', 'cafe-counter',
  'restaurant-table', 'kitchen-cooking', 'grocery-checkout', 'office-desk',
  'meeting-board', 'video-call', 'phone-call', 'texting-email',
  'transit-train', 'airport-hotel', 'directions-map', 'doctor-clinic',
  'pharmacy-wellness', 'gym-outdoors', 'home-living', 'home-repair',
  'bank-post-desk', 'classroom-campus', 'job-interview', 'celebration-gift',
  'weather-elements', 'apology-spill', 'thinking-choice', 'support-comfort',
]);

const VALID_AVATARS = new Set(['alex', 'sam', 'sara', 'ben', 'emma', 'leo', 'maya', 'dan', 'lakshmi']);

// Heavy bookish Sanskritized Nepali + Hindi-isms that Kathmandu 20-year-olds do NOT say in speech.
const BANNED_NEPALI = [
  // Hindi-isms
  'शुक्रिया', 'इस्तेमाल', 'ज़रूरी', 'ज़्यादा', 'इंतज़ार', 'आसान', 'मशहूर', 'वक़्त',
  'किराया', 'दुकानदार', 'बहुत', 'ख़राब', 'दिमाग़', 'मौक़ा', 'फ़ायदा', 'ज़िंदगी',
  'ख़ुश', 'ज़बान', 'सिर्फ़', 'मदद', 'बातचीत', 'सफर', 'अखबार', 'इम्तिहान', 'मुश्किल',
  'इंतजार', 'शुक्रिया', 'जरूरी', 'ज्यादा', 'मशहुर', 'जिंदगी', 'जवान', 'अजीब',
  // Overly bookish Sanskritized terms (use plain Kathmandu Nepali or everyday EN-NP mix)
  'चिकित्साशास्त्र', 'सम्प्रेषण', 'प्रत्युत्तर', 'आत्मवाचक', 'सम्प्रदान', 'अपादान',
  'अधिकरण', 'कृदन्त', 'पुल्लिङ्ग', 'स्त्रीलिङ्ग', 'नपुंसकलिङ्ग', 'अभिवादन',
  'शुभ प्रभात', 'शुभ रात्रि', 'व्याकरणिक संरचना', 'सहायक उपवाक्य', 'सम्बन्धवाचक',
  'संयोजक अव्यय', 'क्रियाविशेषण', 'नामयोगी', 'रूपायन', 'अल्पविराम',
];

// Stiff academic/twisted English jargon (keep plain everyday spoken English)
const BANNED_ENGLISH_RX = /\b(utilize|utilizes|utilizing|facilitate|facilitates|constitutes|aforementioned|syntactic|morphological|lexical item|interlocutor|utterance|discourse marker|epistemic|deontic|inflectional|orthographic|collocation|pragmatic|nominalization|predicate|subjunctive mood)\b/i;

const args = new Set(process.argv.slice(2));
const onlyLevel = process.argv.includes('--level') ? process.argv[process.argv.indexOf('--level') + 1]?.toLowerCase() : null;
const strictRedemittel = !args.has('--skip-redemittel');

const errors = [];
const warnings = [];
let chaptersChecked = 0;
let totalDialogues = 0;
let totalGrammar = 0;
let totalVocab = 0;
let totalPractice = 0;
let rmTotal = 0;
let rmMatched = 0;

function checkTextQuality(where, en, ne) {
  if (!en || typeof en !== 'string' || !en.trim()) errors.push(`${where}: missing EN text`);
  if (!ne || typeof ne !== 'string' || !ne.trim()) errors.push(`${where}: missing NE text`);
  if (en && BANNED_ENGLISH_RX.test(en)) {
    const m = en.match(BANNED_ENGLISH_RX);
    warnings.push(`${where} [EN jargon "${m[0]}"]: ${en.slice(0, 90)}`);
  }
  if (ne) {
    for (const bad of BANNED_NEPALI) {
      if (ne.includes(bad)) {
        warnings.push(`${where} [NE bookish/Hindi "${bad}"]: ${ne.slice(0, 90)}`);
      }
    }
  }
}

for (const exam of EXAM_LEVELS) {
  if (onlyLevel && exam.id !== onlyLevel) continue;
  await loadExamLevelContent(exam.id);

  for (const mod of exam.coreModules) {
    const key = `${exam.id}:${mod.num}`;
    if (!mod.scene || !VALID_SCENES.has(mod.scene)) {
      errors.push(`${key}: catalog missing/invalid scene "${mod.scene}"`);
    }
    const lesson = findCoreLesson(exam.id, mod.num);
    if (!lesson) {
      errors.push(`${key}: missing Core Lesson!`);
      continue;
    }
    chaptersChecked++;

    if (!lesson.scene || !VALID_SCENES.has(lesson.scene)) {
      errors.push(`${key}: invalid lesson.scene "${lesson.scene}"`);
    }

    // Dialogues / texts
    if (!Array.isArray(lesson.dialogues) || lesson.dialogues.length < 2) {
      errors.push(`${key}: need >= 2 dialogues/texts (got ${lesson.dialogues?.length ?? 0})`);
    } else {
      const seenDlg = new Set();
      for (const dlg of lesson.dialogues) {
        totalDialogues++;
        if (!dlg.id || seenDlg.has(dlg.id)) errors.push(`${key}: missing/dup dialogue id "${dlg.id}"`);
        seenDlg.add(dlg.id);
        if (!dlg.title) errors.push(`${key}:${dlg.id}: missing German title`);
        if (dlg.scene && !VALID_SCENES.has(dlg.scene)) errors.push(`${key}:${dlg.id}: invalid scene "${dlg.scene}"`);
        checkTextQuality(`${key}:${dlg.id}.support`, dlg.support?.en, dlg.support?.ne);
        if (!Array.isArray(dlg.turns) || dlg.turns.length < 2) {
          errors.push(`${key}:${dlg.id}: need >= 2 turns`);
        } else {
          dlg.turns.forEach((t, ti) => {
            if (!t.de?.trim()) errors.push(`${key}:${dlg.id}:turn[${ti}]: missing German text`);
            if (t.avatar && !VALID_AVATARS.has(t.avatar)) errors.push(`${key}:${dlg.id}:turn[${ti}]: invalid avatar "${t.avatar}"`);
            checkTextQuality(`${key}:${dlg.id}:turn[${ti}]`, t.en, t.ne);
          });
        }
      }
    }

    // Grammar
    if (!Array.isArray(lesson.grammar) || lesson.grammar.length < 2) {
      errors.push(`${key}: need >= 2 grammar units (got ${lesson.grammar?.length ?? 0})`);
    } else {
      lesson.grammar.forEach((g, gi) => {
        totalGrammar++;
        if (!g.title?.trim()) errors.push(`${key}:gram[${gi}]: missing German title`);
        checkTextQuality(`${key}:gram[${gi}].support`, g.support?.en, g.support?.ne);
        checkTextQuality(`${key}:gram[${gi}].note`, g.note?.en, g.note?.ne);
        if (!Array.isArray(g.head) || g.head.length < 2) errors.push(`${key}:gram[${gi}]: invalid table head`);
        if (!Array.isArray(g.rows) || g.rows.length < 2) errors.push(`${key}:gram[${gi}]: need >= 2 table rows`);
        else {
          for (const row of g.rows) {
            if (row.length !== g.head.length) {
              errors.push(`${key}:gram[${gi}]: row length ${row.length} != head length ${g.head.length}`);
            }
          }
        }
        if (g.examples) {
          g.examples.forEach((ex, ei) => {
            if (!ex.de?.trim()) errors.push(`${key}:gram[${gi}].ex[${ei}]: missing German`);
            checkTextQuality(`${key}:gram[${gi}].ex[${ei}]`, ex.en, ex.ne);
          });
        }
      });
    }

    // Vocabulary
    if (!Array.isArray(lesson.vocabulary) || lesson.vocabulary.length < 10) {
      errors.push(`${key}: need >= 10 vocab items (got ${lesson.vocabulary?.length ?? 0})`);
    } else {
      const seenV = new Set();
      lesson.vocabulary.forEach((v, vi) => {
        totalVocab++;
        if (!v.de?.trim()) errors.push(`${key}:vocab[${vi}]: missing German`);
        if (seenV.has(v.de)) errors.push(`${key}:vocab[${vi}]: duplicate "${v.de}"`);
        seenV.add(v.de);
        checkTextQuality(`${key}:vocab[${vi}]`, v.en, v.ne);
      });
    }

    // Practice
    if (!Array.isArray(lesson.practice) || lesson.practice.length < 7) {
      errors.push(`${key}: need >= 7 practice exercises (got ${lesson.practice?.length ?? 0})`);
    } else {
      const seenP = new Set();
      lesson.practice.forEach((p, pi) => {
        totalPractice++;
        if (!p.id || seenP.has(p.id)) errors.push(`${key}:prac[${pi}]: missing/dup id "${p.id}"`);
        seenP.add(p.id);
        checkTextQuality(`${key}:${p.id}.prompt`, p.prompt?.en, p.prompt?.ne);
        if (p.type === 'choose') {
          if (!Array.isArray(p.options) || p.options.length < 3) errors.push(`${key}:${p.id}: need >= 3 options`);
          if (typeof p.answer !== 'number' || p.answer < 0 || p.answer >= (p.options?.length ?? 0)) {
            errors.push(`${key}:${p.id}: invalid choose answer index ${p.answer}`);
          }
          checkTextQuality(`${key}:${p.id}.explain`, p.explain?.en, p.explain?.ne);
        } else if (p.type === 'gap') {
          if (!p.answer || typeof p.answer !== 'string') errors.push(`${key}:${p.id}: missing gap answer`);
          checkTextQuality(`${key}:${p.id}.explain`, p.explain?.en, p.explain?.ne);
        } else if (p.type === 'order') {
          if (!Array.isArray(p.words) || p.words.length < 3) errors.push(`${key}:${p.id}: invalid order words`);
          if (!p.answer || typeof p.answer !== 'string') errors.push(`${key}:${p.id}: missing order answer`);
          else {
            // Falsification check: words sorted must match answer words sorted!
            const wSorted = [...p.words].map((w) => w.trim()).sort().join('|');
            const aSorted = p.answer.trim().split(/\s+/).sort().join('|');
            if (wSorted !== aSorted) {
              errors.push(`${key}:${p.id}: order words [${p.words.join(' ')}] cannot form answer "${p.answer}"!`);
            }
          }
          checkTextQuality(`${key}:${p.id}.explain`, p.explain?.en, p.explain?.ne);
        } else if (p.type === 'speak') {
          if (!p.model?.trim()) errors.push(`${key}:${p.id}: missing speak model answer`);
        } else {
          errors.push(`${key}:${p.id}: unknown exercise type "${p.type}"`);
        }
      });
    }
  }

  // Redemittel gloss coverage check
  if (strictRedemittel) {
    const levelRm = EXAM_REDEMITTEL[exam.id] ?? {};
    for (const [chNum, sections] of Object.entries(levelRm)) {
      for (const sec of sections) {
        for (const phrase of sec.phrases) {
          rmTotal++;
          const g = findRedemittelGloss(exam.id, phrase);
          if (!g || !g.en?.trim() || !g.ne?.trim()) {
            errors.push(`redemittel:${exam.id}:${chNum}: missing gloss for ${JSON.stringify(phrase)}`);
          } else {
            rmMatched++;
            checkTextQuality(`redemittel:${exam.id}:${chNum}`, g.en, g.ne);
          }
        }
      }
    }
  }
}

console.log(`Validated ${chaptersChecked} chapters · ${totalDialogues} dialogues · ${totalGrammar} grammar · ${totalVocab} vocab · ${totalPractice} practice · Redemittel glosses ${rmMatched}/${rmTotal}`);
console.log(`Errors: ${errors.length} · Style warnings: ${warnings.length}`);
if (errors.length) {
  console.log('\n--- ERRORS (first 40) ---');
  for (const e of errors.slice(0, 40)) console.log('  ✗', e);
}
if (warnings.length) {
  console.log('\n--- STYLE WARNINGS (first 40) ---');
  for (const w of warnings.slice(0, 40)) console.log('  !', w);
}
if (errors.length > 0 || (args.has('--strict-style') && warnings.length > 0)) {
  process.exit(1);
}
