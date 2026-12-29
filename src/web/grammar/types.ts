// Shared TypeScript interfaces for German Essential Grammar (100 chapters, 10 plain sections, A1 to C2).
// German is ALWAYS the primary target language; English (en) and Kathmandu Nepali (ne) are supporting languages.

import type { SpotSceneKey } from '../social-fluency/types/course'

export type GrammarLang = 'en' | 'ne'
export type SemanticTone = 'a' | 'b'

export interface BilingualText {
  en: string
  ne: string
}

export interface PointTitle {
  de: string
  en: string
  ne: string
}

export interface AnnotatedPart {
  text: string
  tone?: SemanticTone
  /** Short 2 to 4 word callout label attached via curved micro-arrow */
  arrow?: BilingualText
  /** Arrow direction hint; prefer 'right' near start of line so mobile cards never overhang */
  align?: 'left' | 'center' | 'right'
  /** Optional top placement when an adjacent bottom arrow sits nearby */
  pos?: 'top' | 'bottom'
}

export interface HeroLine {
  parts: AnnotatedPart[]
  gloss: BilingualText
}

export interface BuildTable {
  caption?: BilingualText
  headers: { label: BilingualText; tone?: SemanticTone }[]
  rows: { text: string; tone?: SemanticTone }[][]
}

export interface MoreExampleItem {
  parts: AnnotatedPart[]
  gloss: BilingualText
}

export interface MiniDialogueLine {
  speaker: 'A' | 'B'
  parts: AnnotatedPart[]
  gloss: BilingualText
}

export interface GrammarPoint {
  number: 1 | 2 | 3
  title: PointTitle
  /** Simple 1-sentence plain explanation in everyday EN and Kathmandu NE */
  explain: BilingualText
  heroes: HeroLine[]
  scene?: SpotSceneKey
  sceneTone?: SemanticTone
  build?: BuildTable
  moreExamples?: MoreExampleItem[]
  dialogue: MiniDialogueLine[]
  memo?: BilingualText
}

export interface InlineSlashItem {
  id: string
  speakerA?: string
  before: string
  options: [string, string] | [string, string, string]
  correct: string
  after: string
}

export interface ArrowTransformItem {
  id: string
  before?: string
  cue: string
  accepted: string[]
  displayAnswer: string
  after?: string
}

export interface WorksheetSection {
  pointNumber: 1 | 2 | 3
  heading: BilingualText
  instruction: BilingualText
  kind: 'slash' | 'transform'
  example:
    | {
        kind: 'slash'
        speakerA?: string
        before: string
        options: string[]
        circled: string
        after: string
      }
    | {
        kind: 'transform'
        speakerA?: string
        before?: string
        cue: string
        answer: string
        after?: string
      }
  slashItems?: InlineSlashItem[]
  transformItems?: ArrowTransformItem[]
}

export interface YourTurnCheckRule {
  /** Each inner array is an OR-group of regex strings; every outer group must match */
  groups: string[][]
  /** Minimum word count for a complete natural German sentence (default 4) */
  minWords?: number
  /** Gentle tip when one of the target patterns is missing */
  hint: BilingualText
  /** Warm confirmation message when the draft uses the chapter's pattern */
  success?: BilingualText
}

export interface YourTurnPrompt {
  id: string
  cue: BilingualText
  example: string
  placeholder: BilingualText
  checkRule: YourTurnCheckRule
}

export interface GrammarSectionMeta {
  id: number
  slug: string
  deTitle: string
  enTitle: string
  neTitle: string
  enSubtitle: string
  neSubtitle: string
  rangeStart: number
  rangeEnd: number
  thumbScene: SpotSceneKey
}

export interface GrammarChapterMeta {
  /** Zero-padded 3-digit chapter ID ('001' to '100') */
  id: string
  number: number
  sectionId: number
  stage: 1 | 2 | 3 | 4
  cefr: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'
  deTitle: string
  enTitle: string
  neTitle: string
  enSubtitle: string
  neSubtitle: string
  patternPreview: string
  sourceRef?: string
  thumbScene: SpotSceneKey
  searchTerms?: string
}

export interface GrammarChapter extends GrammarChapterMeta {
  colorKey: {
    aLabel: BilingualText
    bLabel: BilingualText
  }
  points: GrammarPoint[]
  /** 2 to 3 crisp takeaways per language; trailing "(German example)" auto-splits into an e.g. chip */
  recap: {
    en: string[]
    ne: string[]
  }
  worksheetSections: WorksheetSection[]
  yourTurn: YourTurnPrompt
}
