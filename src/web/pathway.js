import { TOTAL_SOCIAL_LESSONS, VOCABULARY_CHAPTER_ID } from './social-fluency/catalog'

export const learningStages = [
  {
    id: 'foundation',
    title: 'Level Zero',
    ja: 'レベルゼロ',
    tone: 'yellow',
    description: 'Get a feel for the sounds.',
    support: '文字を知り、耳で聞き、口を動かす。',
    topics: ['The alphabet', 'Tongue twisters'],
    lessonIds: ['letters', 'tongue-intro'],
    count: '2 lessons',
    overview: '/courses?foundation',
    start: '/foundation/letters/study',
    action: 'Explore Level Zero',
  },
  {
    id: 'social',
    title: 'Social Fluency',
    ja: '日常のやりとり',
    tone: 'green',
    description: 'Bring it into a conversation.',
    support: '場面を学び、声にして、自分の言葉で試す。',
    topics: ['Everyday conversations', 'Study · shadowing · scenarios'],
    lessonIds: [],
    count: `${TOTAL_SOCIAL_LESSONS} chapters`,
    overview: '/courses?social',
    start: '/lesson/01/study',
    action: 'Explore conversations',
  },
]

const socialStage = () => learningStages.find((stage) => stage.id === 'social')

export function getLearningStage(path) {
  if (/^\/lesson\//.test(path ?? '')) return socialStage()
  const id = path?.match(/^\/foundation\/([^/?]+)/)?.[1]
  return learningStages.find((stage) => stage.lessonIds.includes(id === 'lr' ? 'tongue-intro' : id))
}

export function getFoundationNavigation(id, { continueToSocial = false } = {}) {
  const stage = getLearningStage(`/foundation/${id}/study`)
  if (!stage) return null
  const steps = learningStages.flatMap((item) => item.lessonIds)
  const position = steps.indexOf(id)
  return {
    stage,
    index: stage.lessonIds.indexOf(id),
    previous: position > 0 ? `/foundation/${steps[position - 1]}/study` : '/courses?foundation',
    next:
      position < steps.length - 1
        ? `/foundation/${steps[position + 1]}/study`
        : continueToSocial
          ? socialStage().start
          : null,
  }
}

export function getLessonNavigation({ page, id }, { continueToSocial = false } = {}) {
  if (page === 'foundation') {
    const navigation = getFoundationNavigation(id, { continueToSocial })
    if (!navigation) return null
    return {
      previous: navigation.previous,
      next: navigation.next,
      practice: id === 'letters' ? null : `/foundation/${id}/practice`,
    }
  }
  if (page !== 'lesson' || !/^\d{1,3}$/.test(String(id ?? ''))) return null
  const chapter = Number(id)
  if (!Number.isInteger(chapter) || chapter < 1 || chapter > TOTAL_SOCIAL_LESSONS) return null
  const chapterPath = (number) => `/lesson/${number < 10 ? String(number).padStart(2, '0') : String(number)}/study`
  const foundationIds = learningStages.flatMap((stage) => stage.lessonIds)
  return {
    previous: chapter === 1
      ? (continueToSocial ? `/foundation/${foundationIds.at(-1)}/study` : '/courses?social')
      : chapterPath(chapter - 1),
    next: chapter === TOTAL_SOCIAL_LESSONS ? `/lesson/${VOCABULARY_CHAPTER_ID}/study` : chapterPath(chapter + 1),
    practice: `/lesson/${chapter < 10 ? String(chapter).padStart(2, '0') : String(chapter)}/practice`,
  }
}
