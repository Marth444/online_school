import { Link } from 'react-router-dom'
import CourseItem from '../components/CourseItem'
import Flask from '../components/Flask'
import { plural } from '../plural'
import { useCourses } from '../context/CoursesContext'

function Home() {
  const { courses, myIds } = useCourses()
  const categories = new Set(courses.map((c) => c.category))

  return (
    <>
      <section className="hero">
        <div>
          <h1>Учитесь <em>в своём темпе</em></h1>
          <p>Небольшие курсы онлайн-школы «Колба».</p>
          <Link className="button" to="/courses">Выбрать курс</Link>
        </div>
        <Flask className="hero-art" />
      </section>
      <section className="stats">
        <div><b>{courses.length}</b>{plural(courses.length, 'курс', 'курса', 'курсов')}</div>
        <div><b>{categories.size}</b>{plural(categories.size, 'направление', 'направления', 'направлений')}</div>
        <div><b>{myIds.length}</b>в моих</div>
      </section>

      <h2>Для начинающих</h2>
      <ul>
        {courses.filter((c) => c.level === 'Начальный').slice(0, 3).map((c) => (
          <CourseItem key={c.id} course={c} />
        ))}
      </ul>
    </>
  )
}

export default Home
