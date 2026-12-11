import { Link } from 'react-router-dom'
import CourseItem from '../components/CourseItem'
import Flask from '../components/Flask'
import Cover from '../components/Cover'
import { colorOf } from '../colors'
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
          <p>Небольшие курсы в навигаторе «Колба».</p>
          <Link className="button" to="/courses">Выбрать курс</Link>
        </div>
        <Flask className="hero-art" />
      </section>
      <section className="stats">
        <div><b>{courses.length}</b>{plural(courses.length, 'курс', 'курса', 'курсов')}</div>
        <div><b>{categories.size}</b>{plural(categories.size, 'направление', 'направления', 'направлений')}</div>
        <div><b>{myIds.length}</b>в моих</div>
      </section>

      <h2>Направления</h2>
      <div className="directions">
        {[...categories].map((name) => (
          <Link key={name} to={`/courses?category=${encodeURIComponent(name)}`}
            style={{ background: colorOf(name) }}>
            <Cover category={name} />
            {name}
          </Link>
        ))}
      </div>

      <h2>Для начинающих</h2>
      <ul>
        {courses.filter((c) => c.level === 'Начальный').slice(0, 3).map((c) => (
          <CourseItem key={c.id} course={c} />
        ))}
      </ul>

      <h2>Как это работает</h2>
      <ol className="steps">
        <li><b>1</b><span>Найдите курс<small>Поиск по названию и фильтр по направлению.</small></span></li>
        <li><b>2</b><span>Прочитайте описание<small>На странице курса есть книги по теме.</small></span></li>
        <li><b>3</b><span>Запишитесь<small>Курс появится в разделе «Мои курсы».</small></span></li>
      </ol>
    </>
  )
}

export default Home
