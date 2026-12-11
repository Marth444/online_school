import { Link } from 'react-router-dom'
import { useCourses } from '../context/CoursesContext'
import { colorOf } from '../colors'
import { plural } from '../plural'

// один компонент для обоих вариантов: список и карточки
function CourseItem({ course, view = 'list' }) {
  const { myIds, toggleMy } = useCourses()
  const chosen = myIds.includes(course.id)

  return (
    <li className={view === 'cards' ? 'card' : 'row'}>
      <span className="hours" style={{ background: colorOf(course.category) }}>
        <b>{course.hours}</b>
        <span>{plural(course.hours, 'час', 'часа', 'часов')}</span>
      </span>
      <div className="info">
        <Link to={`/courses/${course.id}`}>{course.title}</Link>
        <span className="meta">{course.category} · {course.level}</span>
        {view === 'cards' && <p>{course.description}</p>}
      </div>
      <button
        className={chosen ? 'round chosen' : 'round'}
        onClick={() => toggleMy(course.id)}
        aria-label={`${chosen ? 'Убрать из моих' : 'Добавить в мои'}: ${course.title}`}
      >
        {chosen ? '✓' : '+'}
      </button>
    </li>
  )
}

export default CourseItem
