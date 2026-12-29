import ApplicationDirectory from './ApplicationDirectory'
import ExamCourse from './ExamCourse'

export default function Application({ route }) {
  if (route?.id === 'exam' && route?.exam) {
    return <ExamCourse route={route} />
  }
  return <ApplicationDirectory />
}
