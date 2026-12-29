# Content schema

All learning content lives in `src/content/` as plain ES modules (no JSX), so the
browser app, the audio generator and the validator can all import the same files.

Run `npm run validate` after every content change.

## Bilingual text: `Gloss`

Every explanation the learner reads is a **Gloss**: `{ ne: 'नेपाली', en: 'English' }`.

- `ne` is the primary guidance language (Nepali, Devanagari).
- `en` is simple English (CEFR A2–B1 English; short sentences).
- German is **never** inside a Gloss. German always goes in a `de` field so it can be
  styled, spoken, and colour-coded.

The learner chooses Nepali, English, or both in Settings. Never write different
meanings in the two languages.

## Cast (`src/content/cast.js`)

A small recurring cast keeps the course feeling like one world. Each character has
a fixed Google Cloud TTS voice. Dialogues reference characters by key.

## Chapter (`src/content/chapters/<id>.js`)

```js
export default {
  id: 'a1-01',                 // level-number, unique, matches file name
  level: 'A1',                 // A1 | A2 | B1 | B2
  unit: 'kontakte',            // unit key from src/content/course.js
  status: 'ready',             // ready | draft
  title: { de: 'Hallo!', ne: '...', en: '...' },
  textbookRef: 'Menschen A1 · Lektion 1',   // optional: where it lives in her textbook
  examLinks: ['sprechen-1'],   // optional: ids from src/content/exam/goethe-a1.js
  canDo: [Gloss],              // "After this chapter I can …" (observable actions)
  situation: Gloss,            // zoom out: who, where, why it matters

  dialogues: [{
    id: 'd1',
    title: Gloss,
    setting: Gloss,
    register: 'formal' | 'informal',
    lines: [{
      id: 'd1-1',
      speaker: 'asha',         // cast key
      de: 'Guten Tag, Frau Weber!',      // textbook / exam German (always correct, complete)
      spoken: 'Tag, Frau Weber!',        // optional: how people really say it
      ne: '...', en: '...',              // meaning, not word-for-word
      focus: ['Guten Tag'],              // optional: substrings of `de` to highlight
    }],
  }],

  phrases: [{                  // the reusable chunks of this chapter
    id: 'p1',
    de: 'Wie geht es Ihnen?',
    spoken: 'Wie geht\'s?',    // optional
    register: 'formal' | 'informal' | 'neutral',
    ne: '...', en: '...',
    note: Gloss,               // when is it socially appropriate?
  }],

  theory: [{                   // zoom in: explanation blocks, in reading order
    kind: 'text' | 'why' | 'watch' | 'say' | 'try' | 'know' | 'nepali',
    title: Gloss,
    body: Gloss,               // may contain line breaks (\n\n for paragraphs)
    examples: [{ de, ne, en }],          // optional
    table: {                             // optional (conjugation etc.)
      caption: Gloss,
      head: ['', 'sein', 'heißen'],
      rows: [['ich', 'bin', 'heiße']],   // German cells; first column = row label
    },
  }],

  vocabulary: [{
    id: 'name',                // globally unique slug across the whole course
    de: 'Name',                // nouns WITHOUT the article
    pos: 'noun' | 'verb' | 'adj' | 'adv' | 'phrase' | 'other',
    article: 'der',            // nouns only: der | die | das
    plural: 'die Namen',       // nouns only; use '—' if no plural
    ne: '...', en: '...',
    example: { de, ne, en },   // optional but strongly encouraged
    level: 'A1',               // optional: Goethe word-list level
  }],

  realTalk: [{                 // textbook German vs. everyday German
    textbook: 'Ich habe keine Zeit.',
    spoken: 'Ich hab keine Zeit.',
    note: Gloss,
  }],

  practice: [                  // controlled practice, in order of difficulty
    { type: 'choose', prompt: Gloss, de: 'optional German cue (spoken)',
      options: ['…', '…', '…'], answer: 0, explain: Gloss },
    { type: 'gap', prompt: Gloss, de: 'Ich ___ Asha.', options: ['heiße', 'heißt', 'heißen'],
      answer: 0, explain: Gloss },
    { type: 'order', prompt: Gloss, de: 'Ich komme aus Nepal.', explain: Gloss },
    { type: 'respond', prompt: Gloss, cue: { de, speaker }, model: { de, speaker }, explain: Gloss },
  ],

  mission: Gloss,              // zoom out: one small real-life action
}
```

### Theory `kind`s (Artico callouts)

| kind     | Label              | Use for                                          |
|----------|--------------------|--------------------------------------------------|
| `text`   | (none)             | Normal explanation                               |
| `why`    | Why this matters   | The social consequence                           |
| `watch`  | Watch this         | A likely trap for a Nepali speaker               |
| `say`    | Say it this way    | A usable frame                                   |
| `try`    | Try it now         | A tiny action inside the reading                 |
| `know`   | Good to know       | Culture / memorable detail                       |
| `nepali` | Nepali bridge      | Where Nepali already helps (verb-final, तपाईं/तिमी, …) |

## Planned chapters

`src/content/course.js` lists the whole syllabus. Chapters that are not written yet
are listed with `status: 'planned'` and only `id`, `title`, `canDo` (optional) and
`textbookRef` (optional). The app shows them on the map as "coming".

## Rules for curators (human or AI)

1. **Can-do before grammar.** Every chapter starts with what she can *do*.
2. **Situation before explanation.** Every phrase lives in a scene with the cast.
3. **`de` is always exam-correct German.** Real spoken forms go in `spoken`/`realTalk`.
4. **Nouns always carry article + plural.** Gender is learned with the word, never later.
5. **Explain through Nepali when Nepali helps** (`kind: 'nepali'`).
6. **Short lines.** Dialogue lines must be shadowable: ≤ ~12 words.
7. **No gamification.** No streaks, points, badges, or praise like "Amazing!!!".
8. **Verify.** Cross-check vocabulary against the Goethe word list for the level and
   against her textbook; mark doubtful items in a `// CHECK:` comment.

---

## Orientation (`src/content/orientation.js`)

```js
export default {
  title: Gloss,
  sections: [{
    id: 'why',
    kind: 'text' | 'why' | 'watch' | 'say' | 'try' | 'know' | 'nepali',   // optional, default 'text'
    title: Gloss,
    body: Gloss,                       // \n\n = paragraph, lines starting with "• " = bullets
    examples: [{ de, ne, en }],        // optional
  }],
}
```

## Foundations

### `src/content/foundations/alphabet.js`

```js
export default {
  intro: Gloss,
  letters: [{
    letter: 'A',            // display ('Ä', 'ß' included)
    say: 'A',               // what TTS should pronounce for the letter name (German spelling of the name, e.g. 'Be', 'Zett', 'Eszett')
    approx: 'आ',            // rough Devanagari approximation of the letter NAME
    example: { de: 'Abend', ne: 'बेलुका', en: 'evening' },
    note: Gloss,            // optional: trap / hint
  }],
  spelling: {               // "buchstabieren" — needed in Goethe Sprechen Teil 1
    intro: Gloss,
    examples: [{ de: 'Wie schreibt man das?', ne, en }],
    practice: [{ word: 'Gurung', ne, en }],   // words to spell aloud
  },
}
```

### `src/content/foundations/sounds.js`

```js
export default {
  intro: Gloss,
  sounds: [{
    id: 'ue',
    symbol: 'ü',                    // spelling shown big
    ipa: '[yː] [ʏ]',
    title: Gloss,
    explain: Gloss,                 // what the sound is
    howTo: Gloss,                   // mouth / tongue instructions
    nepali: Gloss,                  // optional: Nepali bridge (closest Nepali sound or why it's hard)
    examples: [{ de, ne, en }],     // 3–6 words
    pairs: [['Tier', 'Tür']],       // optional minimal pairs, played side by side
  }],
}
```

### `src/content/foundations/twisters.js`

```js
export default {
  intro: Gloss,
  items: [{ id, de, ne, en, focus: Gloss, level: 1 | 2 | 3 }],
}
```

## Exam (`src/content/exam/goethe-a1.js`)

```js
export default {
  id: 'goethe-a1',
  title: 'Goethe-Zertifikat A1: Start Deutsch 1',
  overview: Gloss,
  modules: [{                          // Hören, Lesen, Schreiben, Sprechen
    id: 'hoeren', title: { de: 'Hören', ne, en }, minutes: 20,
    about: Gloss,
    parts: [{ id: 'hoeren-1', title: Gloss, about: Gloss, tips: [Gloss], task: 'hoeren-1' /* optional key into tasks */ }],
  }],
  tasks: {
    // Listening: each item is a short scene (played with TTS) + a question
    'hoeren-1': { type: 'listening', instructions: Gloss, plays: 2,
      items: [{ id, lines: [{ speaker, de }], question: { de, ne, en }, options: ['…'], answer: 0 }] },
    // Reading: a German text + statements richtig/falsch
    'lesen-1': { type: 'reading', instructions: Gloss,
      texts: [{ id, de: 'text…', ne, en, items: [{ id, statement: 'German', answer: true }] }] },
    // Writing a short message, with a model answer
    'schreiben-2': { type: 'message', instructions: Gloss, situation: Gloss,
      points: [Gloss], model: 'German model text', frames: ['Liebe …,', 'Viele Grüße'] },
    // Speaking part 1: personal introduction builder
    'sprechen-1': { type: 'intro-script', instructions: Gloss,
      fields: [{ key: 'name', keyword: 'Name?', label: Gloss, frame: 'Ich heiße {value}.', example: 'Asha Gurung' }],
      followUps: [{ de, ne, en }] },     // e.g. "Buchstabieren Sie bitte Ihren Namen."
    // Speaking part 2: topic + word cards → ask a question, answer one
    'sprechen-2': { type: 'question-cards', instructions: Gloss,
      decks: [{ topic: 'Essen und Trinken', cards: [{ word: 'Frühstück', question: 'Was essen Sie zum Frühstück?', answer: 'Ich esse Brot mit Käse.' }] }] },
    // Speaking part 3: request cards → polite request + reaction
    'sprechen-3': { type: 'request-cards', instructions: Gloss,
      cards: [{ id, thing: Gloss, request: 'Können Sie bitte das Fenster öffnen?', reply: 'Ja, gern.' }] },
  },
}
```
