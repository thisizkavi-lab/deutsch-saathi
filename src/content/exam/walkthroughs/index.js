const CACHE = {}

const LOADERS = {
  a1: () => import('./a1.js').then((m) => m.WALKTHROUGH_A1),
  a2: () => import('./a2.js').then((m) => m.WALKTHROUGH_A2),
  b1: () => import('./b1.js').then((m) => m.WALKTHROUGH_B1),
  b2: () => import('./b2.js').then((m) => m.WALKTHROUGH_B2),
  c1: () => import('./c1.js').then((m) => m.WALKTHROUGH_C1),
  c2: () => import('./c2.js').then((m) => m.WALKTHROUGH_C2),
}

export function getCachedExamWalkthrough(levelId) {
  return CACHE[String(levelId || '').toLowerCase()] ?? null
}

export async function loadExamWalkthrough(levelId) {
  const key = String(levelId || '').toLowerCase()
  if (CACHE[key]) return CACHE[key]
  const loader = LOADERS[key]
  if (!loader) return null
  const data = await loader()
  CACHE[key] = data
  return data
}
