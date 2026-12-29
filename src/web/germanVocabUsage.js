// Lazy loader for German Vocabulary 3D Flip Card Spoken Usage ("Im Gespräch").
// Splits all 40 topics into 8 lightweight dynamic chunks so opening one topic loads fast.

const TOPIC_TO_BATCH = {
  1: 1, 2: 1, 3: 1, 4: 1, 5: 1,
  6: 2, 7: 2, 9: 2, 13: 2, 14: 2,
  15: 3, 16: 3, 19: 3, 20: 3, 23: 3,
  28: 4, 29: 4, 30: 4, 31: 4, 32: 4,
  33: 5, 34: 5, 35: 5, 38: 5, 44: 5,
  46: 6, 47: 6, 51: 6, 52: 6, 54: 6,
  58: 7, 59: 7, 60: 7, 63: 7, 68: 7,
  69: 8, 72: 8, 73: 8, 74: 8, 76: 8,
}

const BATCH_IMPORTERS = {
  1: () => import('../content/vocabulary/usage/batch01.js'),
  2: () => import('../content/vocabulary/usage/batch02.js'),
  3: () => import('../content/vocabulary/usage/batch03.js'),
  4: () => import('../content/vocabulary/usage/batch04.js'),
  5: () => import('../content/vocabulary/usage/batch05.js'),
  6: () => import('../content/vocabulary/usage/batch06.js'),
  7: () => import('../content/vocabulary/usage/batch07.js'),
  8: () => import('../content/vocabulary/usage/batch08.js'),
}

const batchCache = new Map()
const inflight = new Map()

export function hasGermanVocabUsage(topicNumber) {
  return Boolean(TOPIC_TO_BATCH[Number(topicNumber)])
}

export function getCachedGermanVocabUsage(topicNumber) {
  const batchId = TOPIC_TO_BATCH[Number(topicNumber)]
  if (!batchId) return null
  const batch = batchCache.get(batchId)
  return batch?.[Number(topicNumber)] ?? null
}

export async function loadGermanVocabUsage(topicNumber) {
  const n = Number(topicNumber)
  const batchId = TOPIC_TO_BATCH[n]
  if (!batchId) return null
  const cached = batchCache.get(batchId)
  if (cached) return cached[n] ?? null
  let pending = inflight.get(batchId)
  if (!pending) {
    pending = BATCH_IMPORTERS[batchId]()
      .then((mod) => {
        const data = mod.usageBatch ?? {}
        batchCache.set(batchId, data)
        inflight.delete(batchId)
        return data
      })
      .catch(() => {
        inflight.delete(batchId)
        return {}
      })
    inflight.set(batchId, pending)
  }
  const batch = await pending
  return batch[n] ?? null
}
