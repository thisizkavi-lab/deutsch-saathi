// Lazy-loaded registry of all 44 full official-length Goethe-Zertifikat A1–C2 exams:
// A1 (4), A2 (16), B1 (16), B2 (4), C1 (2), C2 (2).
// Every single test holds 100% official item counts & timings across all 4 modules
// (Hören, Lesen, Schreiben, Sprechen) and powers both Skill Practice and Full Mock Tests.

const CACHE = {}

export const MOCK_CATALOG = {
  a1: [
    { id: 'a1-01', num: 1, title: 'Übungssatz 01 · Alltag & Reisen', itemSummary: '15H · 15L · 2W · 3S' },
    { id: 'a1-02', num: 2, title: 'Übungssatz 02 · Wohnen & Einkaufen', itemSummary: '15H · 15L · 2W · 3S' },
    { id: 'a1-03', num: 3, title: 'Übungssatz 03 · Freizeit & Termine', itemSummary: '15H · 15L · 2W · 3S' },
    { id: 'a1-04', num: 4, title: 'Übungssatz 04 · Arbeit & Gesundheit', itemSummary: '15H · 15L · 2W · 3S' },
  ],
  a2: [
    { id: 'a2-01', num: 1, title: 'Übungssatz 01 · Stadt & Mobilität', itemSummary: '20H · 20L · 2W · 3S' },
    { id: 'a2-02', num: 2, title: 'Übungssatz 02 · Beruf & Büro', itemSummary: '20H · 20L · 2W · 3S' },
    { id: 'a2-03', num: 3, title: 'Übungssatz 03 · Urlaub & Kultur', itemSummary: '20H · 20L · 2W · 3S' },
    { id: 'a2-04', num: 4, title: 'Übungssatz 04 · Wohnen & Medien', itemSummary: '20H · 20L · 2W · 3S' },
    { id: 'a2-05', num: 5, title: 'Übungssatz 05 · Gesundheit & Arzt', itemSummary: '20H · 20L · 2W · 3S' },
    { id: 'a2-06', num: 6, title: 'Übungssatz 06 · Einkaufen & Geld', itemSummary: '20H · 20L · 2W · 3S' },
    { id: 'a2-07', num: 7, title: 'Übungssatz 07 · Freizeit & Verein', itemSummary: '20H · 20L · 2W · 3S' },
    { id: 'a2-08', num: 8, title: 'Übungssatz 08 · Schule & Kurse', itemSummary: '20H · 20L · 2W · 3S' },
    { id: 'a2-09', num: 9, title: 'Übungssatz 09 · Familie & Feste', itemSummary: '20H · 20L · 2W · 3S' },
    { id: 'a2-10', num: 10, title: 'Übungssatz 10 · Essen & Gastronomie', itemSummary: '20H · 20L · 2W · 3S' },
    { id: 'a2-11', num: 11, title: 'Übungssatz 11 · Natur & Tiere', itemSummary: '20H · 20L · 2W · 3S' },
    { id: 'a2-12', num: 12, title: 'Übungssatz 12 · Technik & Service', itemSummary: '20H · 20L · 2W · 3S' },
    { id: 'a2-13', num: 13, title: 'Übungssatz 13 · Reisen & Unterwegs', itemSummary: '20H · 20L · 2W · 3S' },
    { id: 'a2-14', num: 14, title: 'Übungssatz 14 · Nachbarschaft & Haus', itemSummary: '20H · 20L · 2W · 3S' },
    { id: 'a2-15', num: 15, title: 'Übungssatz 15 · Kleidung & Mode', itemSummary: '20H · 20L · 2W · 3S' },
    { id: 'a2-16', num: 16, title: 'Übungssatz 16 · Amt & Alltag', itemSummary: '20H · 20L · 2W · 3S' },
  ],
  b1: [
    { id: 'b1-01', num: 1, title: 'Übungssatz 01 · Alltag & Gemeinschaft', itemSummary: '30H · 30L · 3W · 3S' },
    { id: 'b1-02', num: 2, title: 'Übungssatz 02 · Arbeit & Bewerbung', itemSummary: '30H · 30L · 3W · 3S' },
    { id: 'b1-03', num: 3, title: 'Übungssatz 03 · Medien & Konsum', itemSummary: '30H · 30L · 3W · 3S' },
    { id: 'b1-04', num: 4, title: 'Übungssatz 04 · Verkehr & Umwelt', itemSummary: '30H · 30L · 3W · 3S' },
    { id: 'b1-05', num: 5, title: 'Übungssatz 05 · Gesundheit & Sport', itemSummary: '30H · 30L · 3W · 3S' },
    { id: 'b1-06', num: 6, title: 'Übungssatz 06 · Lernen & Zukunft', itemSummary: '30H · 30L · 3W · 3S' },
    { id: 'b1-07', num: 7, title: 'Übungssatz 07 · Wohnen & Stadt', itemSummary: '30H · 30L · 3W · 3S' },
    { id: 'b1-08', num: 8, title: 'Übungssatz 08 · Reisen & Tourismus', itemSummary: '30H · 30L · 3W · 3S' },
    { id: 'b1-09', num: 9, title: 'Übungssatz 09 · Ernährung & Kochen', itemSummary: '30H · 30L · 3W · 3S' },
    { id: 'b1-10', num: 10, title: 'Übungssatz 10 · Kultur & Freizeit', itemSummary: '30H · 30L · 3W · 3S' },
    { id: 'b1-11', num: 11, title: 'Übungssatz 11 · Freundschaft & Familie', itemSummary: '30H · 30L · 3W · 3S' },
    { id: 'b1-12', num: 12, title: 'Übungssatz 12 · Geld & Finanzen', itemSummary: '30H · 30L · 3W · 3S' },
    { id: 'b1-13', num: 13, title: 'Übungssatz 13 · Technik & Alltag', itemSummary: '30H · 30L · 3W · 3S' },
    { id: 'b1-14', num: 14, title: 'Übungssatz 14 · Natur & Klima', itemSummary: '30H · 30L · 3W · 3S' },
    { id: 'b1-15', num: 15, title: 'Übungssatz 15 · Engagement & Gesellschaft', itemSummary: '30H · 30L · 3W · 3S' },
    { id: 'b1-16', num: 16, title: 'Übungssatz 16 · Beruf & Weiterbildung', itemSummary: '30H · 30L · 3W · 3S' },
  ],
  b2: [
    { id: 'b2-01', num: 1, title: 'Übungssatz 01 · Arbeitswelt & Digitales', itemSummary: '30H · 30L · 2W · 2S' },
    { id: 'b2-02', num: 2, title: 'Übungssatz 02 · Umwelt & Stadtentwicklung', itemSummary: '30H · 30L · 2W · 2S' },
    { id: 'b2-03', num: 3, title: 'Übungssatz 03 · Gesundheit & Gesellschaft', itemSummary: '30H · 30L · 2W · 2S' },
    { id: 'b2-04', num: 4, title: 'Übungssatz 04 · Bildung & Kultur', itemSummary: '30H · 30L · 2W · 2S' },
  ],
  c1: [
    { id: 'c1-01', num: 1, title: 'Übungssatz 01 · Wissenschaft & Gesellschaft', itemSummary: '30H · 30L · 2W · 2S' },
    { id: 'c1-02', num: 2, title: 'Übungssatz 02 · Technologie & Ethik', itemSummary: '30H · 30L · 2W · 2S' },
  ],
  c2: [
    { id: 'c2-01', num: 1, title: 'Übungssatz 01 · Medien, Sprache & Wandel', itemSummary: '30H · 30L · 2W · 2S' },
    { id: 'c2-02', num: 2, title: 'Übungssatz 02 · Wissenschaft, Recht & Kultur', itemSummary: '30H · 30L · 2W · 2S' },
  ],
}

const LOADERS = {
  'a1-01': () => import('./a1-01.js').then((m) => m.default || m.MOCK_A1_01),
  'a1-02': () => import('./a1-02.js').then((m) => m.default || m.MOCK_A1_02),
  'a1-03': () => import('./a1-03.js').then((m) => m.default || m.MOCK_A1_03),
  'a1-04': () => import('./a1-04.js').then((m) => m.default || m.MOCK_A1_04),
  'a2-01': () => import('./a2-01.js').then((m) => m.default || m.MOCK_A2_01),
  'a2-02': () => import('./a2-02.js').then((m) => m.default || m.MOCK_A2_02),
  'a2-03': () => import('./a2-03.js').then((m) => m.default || m.MOCK_A2_03),
  'a2-04': () => import('./a2-04.js').then((m) => m.default || m.MOCK_A2_04),
  'a2-05': () => import('./a2-05.js').then((m) => m.default || m.MOCK_A2_05),
  'a2-06': () => import('./a2-06.js').then((m) => m.default || m.MOCK_A2_06),
  'a2-07': () => import('./a2-07.js').then((m) => m.default || m.MOCK_A2_07),
  'a2-08': () => import('./a2-08.js').then((m) => m.default || m.MOCK_A2_08),
  'a2-09': () => import('./a2-09.js').then((m) => m.default || m.MOCK_A2_09),
  'a2-10': () => import('./a2-10.js').then((m) => m.default || m.MOCK_A2_10),
  'a2-11': () => import('./a2-11.js').then((m) => m.default || m.MOCK_A2_11),
  'a2-12': () => import('./a2-12.js').then((m) => m.default || m.MOCK_A2_12),
  'a2-13': () => import('./a2-13.js').then((m) => m.default || m.MOCK_A2_13),
  'a2-14': () => import('./a2-14.js').then((m) => m.default || m.MOCK_A2_14),
  'a2-15': () => import('./a2-15.js').then((m) => m.default || m.MOCK_A2_15),
  'a2-16': () => import('./a2-16.js').then((m) => m.default || m.MOCK_A2_16),
  'b1-01': () => import('./b1-01.js').then((m) => m.default || m.MOCK_B1_01),
  'b1-02': () => import('./b1-02.js').then((m) => m.default || m.MOCK_B1_02),
  'b1-03': () => import('./b1-03.js').then((m) => m.default || m.MOCK_B1_03),
  'b1-04': () => import('./b1-04.js').then((m) => m.default || m.MOCK_B1_04),
  'b1-05': () => import('./b1-05.js').then((m) => m.default || m.MOCK_B1_05),
  'b1-06': () => import('./b1-06.js').then((m) => m.default || m.MOCK_B1_06),
  'b1-07': () => import('./b1-07.js').then((m) => m.default || m.MOCK_B1_07),
  'b1-08': () => import('./b1-08.js').then((m) => m.default || m.MOCK_B1_08),
  'b1-09': () => import('./b1-09.js').then((m) => m.default || m.MOCK_B1_09),
  'b1-10': () => import('./b1-10.js').then((m) => m.default || m.MOCK_B1_10),
  'b1-11': () => import('./b1-11.js').then((m) => m.default || m.MOCK_B1_11),
  'b1-12': () => import('./b1-12.js').then((m) => m.default || m.MOCK_B1_12),
  'b1-13': () => import('./b1-13.js').then((m) => m.default || m.MOCK_B1_13),
  'b1-14': () => import('./b1-14.js').then((m) => m.default || m.MOCK_B1_14),
  'b1-15': () => import('./b1-15.js').then((m) => m.default || m.MOCK_B1_15),
  'b1-16': () => import('./b1-16.js').then((m) => m.default || m.MOCK_B1_16),
  'b2-01': () => import('./b2-01.js').then((m) => m.default || m.MOCK_B2_01),
  'b2-02': () => import('./b2-02.js').then((m) => m.default || m.MOCK_B2_02),
  'b2-03': () => import('./b2-03.js').then((m) => m.default || m.MOCK_B2_03),
  'b2-04': () => import('./b2-04.js').then((m) => m.default || m.MOCK_B2_04),
  'c1-01': () => import('./c1-01.js').then((m) => m.default || m.MOCK_C1_01),
  'c1-02': () => import('./c1-02.js').then((m) => m.default || m.MOCK_C1_02),
  'c2-01': () => import('./c2-01.js').then((m) => m.default || m.MOCK_C2_01),
  'c2-02': () => import('./c2-02.js').then((m) => m.default || m.MOCK_C2_02),
}

export function listExamMocks(levelId) {
  return MOCK_CATALOG[String(levelId || '').toLowerCase()] || []
}

export async function loadExamMock(levelId, mockId) {
  const key = String(mockId || '').toLowerCase()
  if (CACHE[key]) return CACHE[key]
  const loader = LOADERS[key]
  if (!loader) return null
  const data = await loader()
  CACHE[key] = data
  return data
}
