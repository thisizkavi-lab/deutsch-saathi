// Persistent localStorage store for Goethe-Zertifikat A1–C2 Practice Tests & Full Mock Exams.

const KEY = 'deutsch-saathi:exam-attempts:v1'

export function loadExamAttempts(levelId = null) {
  try {
    const raw = window.localStorage.getItem(KEY)
    const list = raw ? JSON.parse(raw) : []
    if (!Array.isArray(list)) return []
    return levelId
      ? list.filter((a) => a.level === String(levelId).toLowerCase())
      : list
  } catch {
    return []
  }
}

export function recordExamAttempt(entry) {
  try {
    const prev = loadExamAttempts()
    const next = [
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        timestamp: new Date().toISOString(),
        ...entry,
      },
      ...prev,
    ].slice(0, 120)
    window.localStorage.setItem(KEY, JSON.stringify(next))
    return next
  } catch {
    return []
  }
}

export function clearExamAttempts(levelId = null) {
  try {
    if (!levelId) {
      window.localStorage.removeItem(KEY)
      return
    }
    const kept = loadExamAttempts().filter((a) => a.level !== String(levelId).toLowerCase())
    window.localStorage.setItem(KEY, JSON.stringify(kept))
  } catch {
    // ignore storage quota/privacy mode errors
  }
}
