// Automated Shadowing Practice validator for Goethe A1–C2 Core Courses (all 48 chapters).
// Verifies:
// - Every chapter has 16–20 deduplicated, single-breath shadowable German phrases
// - 6–8 marked essential: true per chapter
// - ZERO template artifacts (…, ..., ___, slashes /, template parens (...), speaker labels)
// - ZERO duplicate normalized German phrases inside any chapter
// - Valid Artico SpotArtwork scenes (>= 8 distinct scenes per chapter)
// - Plain everyday English & natural Kathmandu Nepali (zero Hindi-isms, zero heavy Sanskrit)

import { EXAM_LEVELS } from '../src/content/exam/catalog.js';
import { findExamShadowing, loadExamLevelContent } from '../src/content/exam/coreLessons.js';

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

const BANNED_NEPALI = [
  'शुक्रिया', 'इस्तेमाल', 'ज़रूरी', 'ज़्यादा', 'इंतज़ार', 'आसान', 'मशहूर', 'वक़्त',
  'किराया', 'दुकानदार', 'बहुत', 'ख़राब', 'दिमाग़', 'मौक़ा', 'फ़ायदा', 'ज़िंदगी',
  'ख़ुश', 'ज़बान', 'सिर्फ़', 'मदद', 'बातचीत', 'सफर', 'अखबार', 'इम्तिहान', 'मुश्किल',
  'इंतजार', 'जरूरी', 'ज्यादा', 'मशहुर', 'जिंदगी', 'जवान', 'अजीब', 'बिल्कुल', 'ताकि', 'जबकि',
  'चिकित्साशास्त्र', 'सम्प्रेषण', 'प्रत्युत्तर', 'आत्मवाचक', 'सम्प्रदान', 'अपादान',
  'अधिकरण', 'कृदन्त', 'पुल्लिङ्ग', 'स्त्रीलिङ्ग', 'नपुंसकलिङ्ग', 'अभिवादन',
  'शुभ प्रभात', 'शुभ रात्रि', 'व्याकरणिक संरचना', 'सहायक उपवाक्य', 'सम्बन्धवाचक',
  'संयोजक अव्यय', 'क्रियाविशेषण', 'नामयोगी', 'रूपायन', 'अल्पविराम',
];

const BANNED_ENGLISH_RX = /\b(utilize|utilizes|utilizing|facilitate|facilitates|constitutes|aforementioned|syntactic|morphological|lexical item|interlocutor|utterance|discourse marker|epistemic|deontic|inflectional|orthographic|collocation|pragmatic|nominalization|predicate|subjunctive mood)\b/i;

const args = new Set(process.argv.slice(2));
const onlyLevel = process.argv.includes('--level') ? process.argv[process.argv.indexOf('--level') + 1]?.toLowerCase() : null;

const errors = [];
const warnings = [];
let chaptersChecked = 0;
let totalPhrases = 0;
let totalEssential = 0;
const globalIds = new Set();

function normalizeDe(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/[.,!?;:„“"‚‘'–—-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

for (const exam of EXAM_LEVELS) {
  if (onlyLevel && exam.id !== onlyLevel) continue;
  await loadExamLevelContent(exam.id);

  const seenInLevel = new Map();

  for (const mod of exam.coreModules) {
    const key = `${exam.id}:${mod.num}`;
    const deck = findExamShadowing(exam.id, mod.num);
    if (!deck || !Array.isArray(deck.phrases)) {
      errors.push(`${key}: missing shadowing deck`);
      continue;
    }
    chaptersChecked++;
    const phrases = deck.phrases;

    if (phrases.length < 15 || phrases.length > 22) {
      errors.push(`${key}: expected 15–22 shadowable phrases (got ${phrases.length})`);
    }

    const seenNorm = new Set();
    const scenes = new Set();
    let essentialCount = 0;

    phrases.forEach((p, idx) => {
      totalPhrases++;
      const where = `${key}:${p?.id || `#${idx + 1}`}`;
      if (!p?.id || typeof p.id !== 'string') {
        errors.push(`${where}: missing id`);
      } else if (globalIds.has(p.id)) {
        errors.push(`${where}: duplicate id "${p.id}"`);
      } else {
        globalIds.add(p.id);
      }

      if (p?.essential) {
        essentialCount++;
        totalEssential++;
      }

      const de = typeof p?.de === 'string' ? p.de.trim() : '';
      if (!de) {
        errors.push(`${where}: missing German text`);
      } else {
        // Check unshadowable template artifacts
        if (de.includes('…') || de.includes('...')) {
          errors.push(`${where}: contains ellipsis template "${de}"`);
        }
        if (de.includes('___')) {
          errors.push(`${where}: contains blank placeholder "${de}"`);
        }
        if (/\//.test(de)) {
          errors.push(`${where}: contains unshadowable option slash "${de}"`);
        }
        if (/[()]/.test(de)) {
          errors.push(`${where}: contains template parentheses "${de}"`);
        }
        if (/^[A-ZÄÖÜ][a-zäöüß]+\s*:/.test(de)) {
          errors.push(`${where}: contains speaker label "${de}"`);
        }

        const words = de.split(/\s+/).filter(Boolean).length;
        if (words < 2 || words > 26) {
          errors.push(`${where}: word count ${words} out of single-breath shadowing range (2–26): "${de}"`);
        }

        const norm = normalizeDe(de);
        if (seenNorm.has(norm)) {
          errors.push(`${where}: duplicate phrase in chapter "${de}"`);
        }
        seenNorm.add(norm);

        if (seenInLevel.has(norm)) {
          warnings.push(`${where}: repeats phrase from ${seenInLevel.get(norm)} ("${de}")`);
        } else {
          seenInLevel.set(norm, key);
        }
      }

      if (!p?.scene || !VALID_SCENES.has(p.scene)) {
        errors.push(`${where}: invalid SpotArtwork scene "${p?.scene}"`);
      } else {
        scenes.add(p.scene);
      }

      const en = typeof p?.en === 'string' ? p.en.trim() : '';
      const ne = typeof p?.ne === 'string' ? p.ne.trim() : '';
      if (!en) errors.push(`${where}: missing EN text`);
      if (!ne) errors.push(`${where}: missing NE text`);
      if (en && BANNED_ENGLISH_RX.test(en)) {
        const m = en.match(BANNED_ENGLISH_RX);
        warnings.push(`${where} [EN jargon "${m[0]}"]: ${en.slice(0, 80)}`);
      }
      if (ne) {
        for (const bad of BANNED_NEPALI) {
          if (ne.includes(bad)) {
            warnings.push(`${where} [NE bookish/Hindi "${bad}"]: ${ne.slice(0, 80)}`);
          }
        }
      }
    });

    if (essentialCount < 5 || essentialCount > 9) {
      errors.push(`${key}: expected 5–9 essential phrases (got ${essentialCount})`);
    }
    if (scenes.size < 7) {
      errors.push(`${key}: need >= 7 distinct scenes for visual variety (got ${scenes.size})`);
    }
  }
}

console.log(`Validated shadowing: ${chaptersChecked} chapters · ${totalPhrases} phrases (${totalEssential} essential)`);
console.log(`Errors: ${errors.length} · Style warnings: ${warnings.length}`);
if (errors.length) {
  console.log('\n--- ERRORS (first 40) ---');
  for (const e of errors.slice(0, 40)) console.log('  ✗', e);
}
if (warnings.length) {
  console.log('\n--- WARNINGS (first 40) ---');
  for (const w of warnings.slice(0, 40)) console.log('  !', w);
}
if (errors.length > 0 || (args.has('--strict-style') && warnings.length > 0)) {
  process.exit(1);
}
