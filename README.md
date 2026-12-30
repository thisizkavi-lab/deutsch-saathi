# German (`deutsch-saathi`)

An interactive **A1 → C2 German learning web app** built with bilingual **English & spoken Kathmandu Nepali (`नेपाली`)** explanations, animated vector illustrations, printable A4 grammar worksheets, Goethe exam prep, and studio German TTS audio.

**Live site:** https://thisizkavi-lab.github.io/deutsch-saathi/

## What's Included

| Track | Route | Scope |
|---|---|---|
| **Level Zero** | `#/courses?foundation` | German alphabet (30 letters with native letter-name audio) & curated German tongue twisters |
| **Illustrated Vocabulary** | `#/lesson/51/study` | 40 topics · 1,138 cards with animated vector SVGs (Euro / DACH localized), color-coded articles (`der` / `die` / `das`), 3D flippable `Im Gespräch` spoken-German backs, and shadowing Practice mode |
| **Essential Grammar** | `#/grammar` | 100 atomic chapters (A1 → C2) · 300 visual grammar cards · 1,200 interactive worksheet drills · Focus Theater · printable A4 PDF worksheets (blank + answer key) |
| **Social Fluency** | `#/courses?social` | 50 chapters · 150 contemporary German dialogues · 593 phrases · 584 vocab cards · 1,800 compiled shadowing items |
| **Goethe Exams (A1–C2)** | `#/courses?application` | 48 Core Course chapters · 1,306 Redemittel with EN/NE glosses · 870 shadowing phrases · Goethe Hören, Lesen, Schreiben & Sprechen walkthroughs and mock exams |

## Run Locally

```bash
npm install
npm run dev          # compiles lessons and starts Vite at http://127.0.0.1:5173
npm test             # runs all 7 strict content & style validators
npm run build        # production bundle in dist/
```

To test on a phone over the same Wi-Fi:

```bash
npx vite --host 0.0.0.0
```

### Audio Clips

Recorded German MP3 clips are distributed via the [`audio-v1` GitHub Release](https://github.com/thisizkavi-lab/deutsch-saathi/releases/tag/audio-v1) (and automatically bundled during GitHub Pages deploys) to keep git history lightweight. See [CONTRIBUTING.md](CONTRIBUTING.md) for the quick download command or how to regenerate clips with `scripts/generate-audio.mjs`.

## Project Layout

```text
src/content/
  chapters/sf-01..50.js      Social Fluency chapters
  vocabulary/batches/        40 German vocabulary topics (headwords)
  vocabulary/usage/          1,138 3D flip-back spoken German sentences
  foundations/               Alphabet & tongue twisters
  exam/                      Goethe A1–C2 lessons, Redemittel, shadowing, mocks
  speech-extras/             Spoken text manifests for audio generation
src/web/
  grammar/                   100-chapter Essential Grammar UI, PDF generator & sections
  vocab-svg/                 38 animated vector SVG lesson modules (DACH localized)
  social-fluency/            Study, Practice, and shared German audio engine
  exam-prep/                 Goethe Listening/Reading/Writing/Speaking studios
scripts/
  compile-course.mjs         Compiles Social Fluency lessons into public/social-fluency/
  validate-*.mjs             Strict schema, linguistic, and style validators
  generate-audio.mjs         Vertex AI Gemini 3.8 Flash TTS audio pipeline
```

## Contributing & License

Forks and Pull Requests are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md) to get started.

Licensed under the [MIT License](LICENSE).
