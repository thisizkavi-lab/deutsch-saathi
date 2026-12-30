# Contributing to deutsch-saathi

Contributions, forks, bug fixes, and German/Nepali content improvements are welcome!

## Quick Start (Fork & Run Locally)

1. **Fork** `thisizkavi-lab/deutsch-saathi` on GitHub and clone your fork:
   ```bash
   git clone https://github.com/<your-username>/deutsch-saathi.git
   cd deutsch-saathi
   npm install
   ```
2. **Start the local dev server:**
   ```bash
   npm run dev
   ```
   Open `http://127.0.0.1:5173/`.
3. **Optional — download recorded German TTS audio clips** (from the `audio-v1` GitHub Release):
   ```bash
   mkdir -p public/audio/artico-course/v1 /tmp/audio-release
   gh release download audio-v1 -R thisizkavi-lab/deutsch-saathi --dir /tmp/audio-release --pattern 'audio-clips-*.tar'
   for f in /tmp/audio-release/audio-clips-*.tar; do tar -xf "$f" -C public/audio/artico-course/v1; done
   rm -rf /tmp/audio-release
   ```
   *(Without the MP3 archive locally, the app still runs cleanly and falls back to browser speech synthesis.)*

## Where Content Lives

- **Level Zero (Alphabet & Tongue Twisters):** `src/content/foundations/`
- **Illustrated Vocabulary (40 topics + 3D flip spoken backs):**
  - Headwords: `src/content/vocabulary/batches/batch01.js` … `batch08.js`
  - Spoken backs (`Im Gespräch`): `src/content/vocabulary/usage/batch01.js` … `batch08.js`
  - Animated vector SVGs: `src/web/vocab-svg/lessons/lesson03.jsx` … `lesson76.jsx`
- **Essential Grammar (100 chapters, A1 → C2):** `src/web/grammar/sections/section01.js` … `section10.js`
- **Social Fluency (50 chapters):** `src/content/chapters/sf-01.js` … `sf-50.js` (compiled into `public/social-fluency/` by `npm run compile`)
- **Exam Track (Goethe A1–C2 Core, Redemittel, Shadowing, Walkthroughs & Mocks):** `src/content/exam/`

## Language & Style Guidelines

- **German is always the primary target language** — keep German headings, articles (`der`/`die`/`das`), plurals, umlauts (`ä ö ü`), and post-1996 `ß`/`ss` spelling accurate.
- **English explanations** should be plain, direct, everyday English.
- **Nepali explanations** should be natural contemporary Kathmandu spoken Nepali in Devanagari — avoid stiff bookish Sanskrit or Hindi-isms.
- **Do not commit** raw audio clips (`public/audio/artico-course/v1/clips/`), API keys (`.env`), or copyrighted textbook PDFs (`sources/textbooks/`).

## Before Opening a Pull Request

Create a branch from `main`, make your edits, and verify that all strict content validators and the production build pass:

```bash
npm test
npm run build
```

Then push your branch to your fork and open a Pull Request against `thisizkavi-lab/deutsch-saathi` (`main`) with a short summary of what you changed and why.
