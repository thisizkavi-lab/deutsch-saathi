// Bilingual UI copy (English + natural Kathmandu Nepali) for German Essential Grammar.

import type { GrammarLang } from './types'

export interface GrammarUiCopy {
  grammar: string
  essentialGrammar: string
  hubLead: string
  searchPlaceholder: string
  searchAria: string
  noMatches: (q: string) => string
  showAllChapters: string
  sectionLabel: (num: string) => string
  rangeLabel: (start: string, end: string) => string
  doneCount: (count: number, total: number) => string
  chapterLabel: (id: string) => string
  loadingChapter: string
  loadError: string
  notesTab: string
  worksheetTab: string
  focusBtn: string
  exitFocus: string
  previousBtn: string
  nextBtn: string
  notePrefix: string
  moreExamples: string
  inTalk: string
  playExchange: string
  stopAudio: string
  listenLine: string
  normalSpeed: string
  slowSpeed: string
  speedTitle: string
  solvedExampleBadge: string
  worksheetTitle: (id: string) => string
  showAnswers: string
  hideAnswers: string
  resetWorksheet: string
  printPdf: string
  yourTurnHeading: string
  markComplete: string
  chapterCompleted: string
  nextWorksheet: string
  nextChapter: (title: string) => string
  allChapters: string
  recapPillReview: (id: string) => string
  recapPillComplete: (id: string) => string
  recapHeading: string
  recapBackToNotes: string
  recapStayOnWorksheet: string
  recapMoveToWorksheet: string
  recapExampleTag: string
  pdfModalTitle: (title: string) => string
  pdfIncludeAnswers: string
  pdfAnswersIncluded: string
  pdfDownload: string
  pdfClose: string
  yourTurnMinWords: (min: number) => string
  yourTurnDefaultSuccess: string
}

export function normalizeGrammarLang(raw: unknown): GrammarLang {
  return raw === 'ne' ? 'ne' : 'en'
}

export const GRAMMAR_UI: Record<GrammarLang, GrammarUiCopy> = {
  en: {
    grammar: 'Grammar',
    essentialGrammar: 'Grammatik',
    hubLead: '100 short German chapters from A1 to C2 — visual notes and printable worksheets.',
    searchPlaceholder: 'Find a chapter',
    searchAria: 'Find a chapter',
    noMatches: (q) => `No chapters matched "${q}".`,
    showAllChapters: 'Show all chapters',
    sectionLabel: (num) => `Section ${num}`,
    rangeLabel: (start, end) => `${start} to ${end}`,
    doneCount: (count, total) => `${count} / ${total} done`,
    chapterLabel: (id) => `Chapter ${id}`,
    loadingChapter: 'Loading chapter...',
    loadError: 'Chapter could not be loaded.',
    notesTab: 'Notes',
    worksheetTab: 'Worksheet',
    focusBtn: 'Focus',
    exitFocus: 'Exit focus',
    previousBtn: 'Previous',
    nextBtn: 'Next',
    notePrefix: 'Note: ',
    moreExamples: 'More examples',
    inTalk: 'In talk',
    playExchange: 'Play exchange',
    stopAudio: 'Stop',
    listenLine: 'Listen',
    normalSpeed: '1x',
    slowSpeed: '0.8x',
    speedTitle: 'Switch audio speed between normal and slow',
    solvedExampleBadge: 'Ex.',
    worksheetTitle: (id) => `Arbeitsblatt · ${id}`,
    showAnswers: 'Show answers',
    hideAnswers: 'Hide answers',
    resetWorksheet: 'Reset',
    printPdf: 'Print / PDF',
    yourTurnHeading: 'Your turn',
    markComplete: 'Mark chapter complete',
    chapterCompleted: 'Chapter completed',
    nextWorksheet: 'Next: Worksheet',
    nextChapter: (title) => `Next: ${title}`,
    allChapters: 'All chapters',
    recapPillReview: (id) => `Chapter ${id} · Quick recap`,
    recapPillComplete: (id) => `Chapter ${id} complete`,
    recapHeading: 'In this chapter, you learned',
    recapBackToNotes: 'Back to notes',
    recapStayOnWorksheet: 'Stay on worksheet',
    recapMoveToWorksheet: 'Move to worksheet',
    recapExampleTag: 'e.g.',
    pdfModalTitle: (title) => `${title} · Worksheet PDF`,
    pdfIncludeAnswers: 'Include answers',
    pdfAnswersIncluded: 'Answers included',
    pdfDownload: 'Download PDF',
    pdfClose: 'Close',
    yourTurnMinWords: (min) => `Keep going — write a full German sentence (at least ${min} words).`,
    yourTurnDefaultSuccess: "Nice! That uses this chapter's German pattern naturally.",
  },
  ne: {
    grammar: 'व्याकरण',
    essentialGrammar: 'Grammatik',
    hubLead: 'A1 देखि C2 सम्मका १०० छोटो जर्मन व्याकरण अध्याय — नोट्स र अभ्यास पानासहित।',
    searchPlaceholder: 'अध्याय खोज्नुहोस्',
    searchAria: 'अध्याय खोज्नुहोस्',
    noMatches: (q) => `"${q}" सँग मिल्ने अध्याय भेटिएन।`,
    showAllChapters: 'सबै अध्याय हेर्नुहोस्',
    sectionLabel: (num) => `भाग ${num}`,
    rangeLabel: (start, end) => `${start} देखि ${end}`,
    doneCount: (count, total) => `${count} / ${total} पूरा`,
    chapterLabel: (id) => `अध्याय ${id}`,
    loadingChapter: 'अध्याय लोड हुँदैछ...',
    loadError: 'अध्याय लोड गर्न सकिएन।',
    notesTab: 'नोट्स',
    worksheetTab: 'अभ्यास पाना',
    focusBtn: 'फोकस',
    exitFocus: 'फोकस बन्द',
    previousBtn: 'अघिल्लो',
    nextBtn: 'अर्को',
    notePrefix: 'नोट: ',
    moreExamples: 'थप उदाहरण',
    inTalk: 'कुराकानीमा',
    playExchange: 'कुराकानी सुन्नुहोस्',
    stopAudio: 'रोक्नुहोस्',
    listenLine: 'सुन्नुहोस्',
    normalSpeed: '1x',
    slowSpeed: '0.8x',
    speedTitle: 'अडियोको गति सामान्य वा बिस्तारै बनाउनुहोस्',
    solvedExampleBadge: 'उदा.',
    worksheetTitle: (id) => `Arbeitsblatt · ${id}`,
    showAnswers: 'उत्तर हेर्नुहोस्',
    hideAnswers: 'उत्तर लुकाउनुहोस्',
    resetWorksheet: 'रिसेट',
    printPdf: 'प्रिन्ट / PDF',
    yourTurnHeading: 'तपाईंको पालो',
    markComplete: 'अध्याय पूरा भयो',
    chapterCompleted: 'अध्याय पूरा भइसक्यो',
    nextWorksheet: 'अर्को: अभ्यास पाना',
    nextChapter: (title) => `अर्को: ${title}`,
    allChapters: 'सबै अध्याय',
    recapPillReview: (id) => `अध्याय ${id} · छोटो रिभ्यू`,
    recapPillComplete: (id) => `अध्याय ${id} पूरा भयो`,
    recapHeading: 'यो अध्यायमा तपाईंले सिक्नुभएको कुरा',
    recapBackToNotes: 'नोट्समा फर्कनुहोस्',
    recapStayOnWorksheet: 'अभ्यास पानामै रहनुहोस्',
    recapMoveToWorksheet: 'अभ्यास पानामा जानुहोस्',
    recapExampleTag: 'जस्तै',
    pdfModalTitle: (title) => `${title} · अभ्यास PDF`,
    pdfIncludeAnswers: 'उत्तर सहित',
    pdfAnswersIncluded: 'उत्तर राखिएको छ',
    pdfDownload: 'PDF डाउनलोड',
    pdfClose: 'बन्द गर्नुहोस्',
    yourTurnMinWords: (min) => `अझै थप्नुहोस् — कम्तीमा ${min} शब्दको पूरा जर्मन वाक्य लेख्नुहोस्।`,
    yourTurnDefaultSuccess: 'स्याबास! यो अध्यायको जर्मन प्याटर्न मज्जाले मिल्यो।',
  },
}
