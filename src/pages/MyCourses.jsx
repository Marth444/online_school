import { Link } from 'react-router-dom'
import CourseItem from '../components/CourseItem'
import { useCourses } from '../context/CoursesContext'

function MyCourses() {
  const { courses, myIds } = useCourses()
  const mine = courses.filter((c) => myIds.includes(c.id))

  return (
    <>
      <h1>Мои курсы</h1>
      {mine.length === 0 ? (
        <p className="empty">Пока пусто. <Link to="/courses">Выберите курс</Link>.</p>
      ) : (
        <ul>{mine.map((c) => <CourseItem key={c.id} course={c} />)}</ul>
      )}
    </>
  )
}

export default MyCourses
