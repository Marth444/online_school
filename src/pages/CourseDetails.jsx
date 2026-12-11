import { Link, useNavigate, useParams } from 'react-router-dom'
import Books from '../components/Books'
import Cover from '../components/Cover'
import { useCourses } from '../context/CoursesContext'
import { colorOf } from '../colors'
import { plural } from '../plural'
import { badgesOf } from '../badges'
import NotFound from './NotFound'

function CourseDetails() {
  const { id } = useParams() // id берётся из адреса /courses/:id
  const navigate = useNavigate()
  const { courses, myIds, toggleMy, deleteCourse } = useCourses()
  const course = courses.find((c) => c.id === id)

  if (!course) return <NotFound />

  const remove = () => {
    if (window.confirm(`Удалить курс «${course.title}»?`)) {
      deleteCourse(course.id)
      navigate('/courses')
    }
  }

  return (
    <article>
      <header className="cover" style={{ background: colorOf(course.category) }}>
        <div>
          <h1>{course.title}</h1>
          <p>{course.category} · {course.level} · {course.hours} {plural(course.hours, 'час', 'часа', 'часов')}</p>
          <div className="badges">
            {badgesOf(course).map((b) => <span key={b}>{b}</span>)}
          </div>
        </div>
        <Cover category={course.category} />
      </header>
      <p>{course.description}</p>
      <div className="toolbar">
        <button onClick={() => toggleMy(course.id)}>
          {myIds.includes(course.id) ? 'Убрать из моих' : 'Записаться'}
        </button>
        <Link className="button" to={`/courses/${course.id}/edit`}>Изменить</Link>
        <button className="danger" onClick={remove}>Удалить</button>
      </div>
      <Books topic={course.topic || course.title} />
    </article>
  )
}

export default CourseDetails
