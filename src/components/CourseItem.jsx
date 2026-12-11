import { Link } from 'react-router-dom'
import { useCourses } from '../context/CoursesContext'
import { colorOf } from '../colors'
import { plural } from '../plural'
import Cover from './Cover'

// один компонент для обоих вариантов: список и карточки
function CourseItem({ course, view = 'list' }) {
  const { myIds, toggleMy } = useCourses()
  const chosen = myIds.includes(course.id)

  return (
    <li className={view === 'cards' ? 'card' : 'row'}>
      {/* в карточке сверху крупный рисунок на цветном фоне направления */}
      {view === 'cards' && (
        <div className="banner" style={{ background: colorOf(course.category) }}>
          <Cover category={course.category} />
        </div>
      )}
      <span className="hours" style={{ background: colorOf(course.category) }}>
        <b>{course.hours}</b>
        <span>{plural(course.hours, 'час', 'часа', 'часов')}</span>
      </span>
      <div className="info">
        <Link to={`/courses/${course.id}`}>{course.title}</Link>
        <span className="meta"><Cover category={course.category} small /> {course.category} · {course.level}</span>
        {view === 'cards' && <p>{course.description}</p>}
      </div>
      <button
        className={chosen ? 'round chosen' : 'round'}
        onClick={() => toggleMy(course.id)}
        aria-label={`${chosen ? 'Убрать из моих' : 'Добавить в мои'}: ${course.title}`}
      >
        {/* значок нарисован фигурой, поэтому стоит ровно по центру */}
        <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true">
          <path d={chosen ? 'M4 10.5 L8 14.5 L16 6' : 'M10 4 V16 M4 10 H16'}
            fill="none" stroke="#12412f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </li>
  )
}

export default CourseItem
