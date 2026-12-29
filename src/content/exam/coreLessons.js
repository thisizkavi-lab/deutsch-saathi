// Textbook-extracted Core Course lessons (Study + Practice) aligned directly to
// Schubert-Verlag Begegnungen A1+/A2+/B1+ and Erkundungen B2/C1 Neu/C2,
// paired with complete plain-English & natural Kathmandu Nepali Redemittel glosses.
// Code-split per CEFR level so opening A1 only loads A1's chunk (fast on mobile).
// Audio hooks call the shared German speech engine (ready for Gemini 3.8 TTS female recordings).

const LESSON_LOADERS = {
  a1: () => import('./lessons/a1.js').then((m) => m.A1_LESSONS),
  a2: () => import('./lessons/a2.js').then((m) => m.A2_LESSONS),
  b1: () => import('./lessons/b1.js').then((m) => m.B1_LESSONS),
  b2: () => import('./lessons/b2.js').then((m) => m.B2_LESSONS),
  c1: () => import('./lessons/c1.js').then((m) => m.C1_LESSONS),
  c2: () => import('./lessons/c2.js').then((m) => m.C2_LESSONS),
};

const REDEMITTEL_GLOSS_LOADERS = {
  a1: () => import('./redemittelGlosses/a1.js').then((m) => m.A1_REDEMITTEL_GLOSSES),
  a2: () => import('./redemittelGlosses/a2.js').then((m) => m.A2_REDEMITTEL_GLOSSES),
  b1: () => import('./redemittelGlosses/b1.js').then((m) => m.B1_REDEMITTEL_GLOSSES),
  b2: () => import('./redemittelGlosses/b2.js').then((m) => m.B2_REDEMITTEL_GLOSSES),
  c1: () => import('./redemittelGlosses/c1.js').then((m) => m.C1_REDEMITTEL_GLOSSES),
  c2: () => import('./redemittelGlosses/c2.js').then((m) => m.C2_REDEMITTEL_GLOSSES),
};

const SHADOWING_LOADERS = {
  a1: () => import('./shadowing/a1.js').then((m) => m.A1_SHADOWING),
  a2: () => import('./shadowing/a2.js').then((m) => m.A2_SHADOWING),
  b1: () => import('./shadowing/b1.js').then((m) => m.B1_SHADOWING),
  b2: () => import('./shadowing/b2.js').then((m) => m.B2_SHADOWING),
  c1: () => import('./shadowing/c1.js').then((m) => m.C1_SHADOWING),
  c2: () => import('./shadowing/c2.js').then((m) => m.C2_SHADOWING),
};

const levelCache = new Map();
const inflight = new Map();

export function getCachedExamLevelContent(levelId) {
  const lvl = String(levelId ?? '').toLowerCase();
  return levelCache.get(lvl) ?? null;
}

export async function loadExamLevelContent(levelId) {
  const lvl = String(levelId ?? '').toLowerCase();
  if (levelCache.has(lvl)) return levelCache.get(lvl);
  if (!LESSON_LOADERS[lvl]) return { lessons: {}, redemittelGlosses: {}, shadowing: {} };
  if (inflight.has(lvl)) return inflight.get(lvl);

  const req = Promise.all([
    LESSON_LOADERS[lvl](),
    REDEMITTEL_GLOSS_LOADERS[lvl](),
    SHADOWING_LOADERS[lvl](),
  ]).then(([lessons, redemittelGlosses, shadowing]) => {
    const entry = { lessons, redemittelGlosses, shadowing };
    levelCache.set(lvl, entry);
    inflight.delete(lvl);
    return entry;
  }).catch((err) => {
    inflight.delete(lvl);
    throw err;
  });

  inflight.set(lvl, req);
  return req;
}

export function findCoreLesson(levelId, chapterNum) {
  const lvl = String(levelId ?? '').toLowerCase();
  const num = String(chapterNum ?? '').padStart(2, '0');
  const map = levelCache.get(lvl)?.lessons;
  if (!map) return null;
  return map[`${lvl}:${num}`] ?? map[num] ?? null;
}

export function findRedemittelGloss(levelId, phrase) {
  const lvl = String(levelId ?? '').toLowerCase();
  const map = levelCache.get(lvl)?.redemittelGlosses;
  if (!map || !phrase) return null;
  return map[phrase] ?? null;
}

export function findExamShadowing(levelId, chapterNum) {
  const lvl = String(levelId ?? '').toLowerCase();
  const num = String(chapterNum ?? '').padStart(2, '0');
  const map = levelCache.get(lvl)?.shadowing;
  if (!map) return null;
  return map[`${lvl}:${num}`] ?? map[num] ?? null;
}
