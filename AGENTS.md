# Rules for AI agents working on saathi

This is a private German course for one learner: a Nepali woman (native Nepali, basic English),
beginner German, preparing for Goethe-Zertifikat A1 (then A2/B1) and life in Germany.

## Before writing or editing content

1. Read `docs/CONTENT_SCHEMA.md` (the contract) and `src/content/chapters/a1-01.js` (the exemplar).
2. Read `src/content/cast.js`. Use only these characters. Asha (the learner's stand-in) is from Pokhara, lives in **Köln**, is training as a **Krankenpflegerin**, is 24, phone 0152 46 78 31. Keep these facts consistent.
3. Check `src/content/course.js` for the chapter's id, unit, and title. Don't invent ids.
4. Check existing vocabulary ids (`node -e "import('./src/content/index.js').then(m=>console.log(m.allVocabulary().map(v=>v.id).join(' ')))"`) and never reuse one.

## Teaching method (Artico × Irodori)

- Can-do before grammar. Situation before explanation. Zoom out → zoom in → zoom out.
- `de` = exam-correct standard German. Real speech goes in `spoken` / `realTalk`.
- Nouns always carry article + plural.
- Explain through Nepali where Nepali genuinely helps (`kind: 'nepali'`): verb-final subordinate clauses, तपाईं/तिमी = Sie/du, postpositions (-मा, -बाट, -लाई) as a bridge to prepositions and cases.
- Dialogue lines ≤ 12 words (shadowable).
- No gamification: no streaks, points, badges, confetti, "Amazing!!!".
- Nepali: natural everyday Nepali, not translated-sounding. English: simple A2.

## After editing

```bash
npm run validate   # must be ✓
npm run build      # must succeed
npm run audio      # if credentials are configured
```

Mark anything uncertain with `// CHECK:` so the human can review.

## Code

- The UI is a fork of the Artico web app (`src/web/`). Keep Artico's components and look; mark every
  saathi change with a `saathi:` comment. Prefer changing data over changing components.
- Course content → `scripts/compile-course.mjs` → Artico lesson JSON in `public/social-fluency/`. Never edit the
  generated JSON or `src/web/social-fluency/catalog.json` by hand.
- German speech always goes through `speak()` in `src/web/social-fluency/lib/speech.ts`. Any German line spoken
  outside lesson JSON must be listed in `src/content/speech-extras/*.js` so `npm run audio` records it.
- Vocabulary: add German entries in `src/content/vocabulary/german.js`, keyed by Artico's English term (the
  illustration key). Topics without an entry stay hidden.
