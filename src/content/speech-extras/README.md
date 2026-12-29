Every German string that a non-lesson screen speaks (Level Zero, Vocabulary, Exam …) must be listed here,
so `npm run audio` records it with a natural Google voice.

Each file exports a default array of strings, or of `{ text, slot }` (slot 0 = female narrator, 1 = male).
Screens must play German through `speak()` from `src/web/social-fluency/lib/speech.ts`, which looks
these recordings up by text before falling back to the browser's German voice.
