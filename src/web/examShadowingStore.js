import { useMemo, useSyncExternalStore } from 'react'

const STORAGE_KEY = 'german-exam-shadowing:v1'
const VALID_RATINGS = new Set(['needs-work', 'practicing', 'comfortable'])

const DEFAULT_STATE = {
  selectedByChapter: {},
  ratings: {},
  savedIds: [],
}

function sanitizeStringArray(raw) {
  if (!Array.isArray(raw)) return []
  const out = []
  const seen = new Set()
  for (const item of raw) {
    if (typeof item === 'string' && item.trim() && !seen.has(item)) {
      seen.add(item)
      out.push(item)
    }
  }
  return out
}

function sanitizeRatings(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {}
  const out = {}
  for (const [k, v] of Object.entries(raw)) {
    if (k && VALID_RATINGS.has(v)) out[k] = v
  }
  return out
}

function sanitizeSelected(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {}
  const out = {}
  for (const [k, v] of Object.entries(raw)) {
    if (/^(a1|a2|b1|b2|c1|c2):\d{2}$/.test(k) && Array.isArray(v)) {
      out[k] = sanitizeStringArray(v)
    }
  }
  return out
}

function loadState() {
  if (typeof window === 'undefined') return DEFAULT_STATE
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return DEFAULT_STATE
    const parsed = JSON.parse(raw)
    return {
      selectedByChapter: sanitizeSelected(parsed?.selectedByChapter),
      ratings: sanitizeRatings(parsed?.ratings),
      savedIds: sanitizeStringArray(parsed?.savedIds),
    }
  } catch {
    return DEFAULT_STATE
  }
}

let state = loadState()
const listeners = new Set()

function save(next) {
  state = next
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      /* ignore quota errors */
    }
  }
  listeners.forEach((fn) => fn())
}

function subscribe(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

function getSnapshot() {
  return state
}

export function setExamShadowingSelected(chapterKey, ids) {
  if (!chapterKey) return
  save({
    ...state,
    selectedByChapter: {
      ...state.selectedByChapter,
      [chapterKey]: sanitizeStringArray(ids),
    },
  })
}

export function setExamShadowingRating(itemId, rating) {
  if (!itemId) return
  if (!rating) {
    if (!(itemId in state.ratings)) return
    const next = { ...state.ratings }
    delete next[itemId]
    save({ ...state, ratings: next })
    return
  }
  if (!VALID_RATINGS.has(rating) || state.ratings[itemId] === rating) return
  save({
    ...state,
    ratings: { ...state.ratings, [itemId]: rating },
  })
}

export function toggleExamShadowingSaved(itemId) {
  if (!itemId) return
  const exists = state.savedIds.includes(itemId)
  const savedIds = exists
    ? state.savedIds.filter((x) => x !== itemId)
    : [...state.savedIds, itemId]
  save({ ...state, savedIds })
}

export function useExamShadowingStore() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, () => DEFAULT_STATE)
  return useMemo(() => ({
    ...snapshot,
    isSaved: (id) => snapshot.savedIds.includes(id),
    setSelected: setExamShadowingSelected,
    setRating: setExamShadowingRating,
    toggleSaved: toggleExamShadowingSaved,
  }), [snapshot])
}
