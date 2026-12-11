import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import CourseItem from '../components/CourseItem'
import { useCourses } from '../context/CoursesContext'

function Catalog() {
  const { courses } = useCourses()
  const [search, setSearch] = useState('')
  const [params] = useSearchParams() // направление из адреса ?category=
  const [category, setCategory] = useState(params.get('category') ?? '')
  const [view, setView] = useState('list') // по результатам сравнения: список

  const categories = [...new Set(courses.map((c) => c.category))]
  const visible = courses.filter(
    (c) =>
      c.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === '' || c.category === category)
  )

  return (
    <>
      <h1>Курсы</h1>
      <div className="toolbar">
        <input type="search" placeholder="Поиск по названию" value={search}
          onChange={(e) => setSearch(e.target.value)} />
        <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Направление">
          <option value="">Все направления</option>
          {categories.map((name) => <option key={name}>{name}</option>)}
        </select>
        <button onClick={() => setView(view === 'list' ? 'cards' : 'list')}>
          {view === 'list' ? 'Показать карточками' : 'Показать списком'}
        </button>
      </div>

      {visible.length === 0 ? (
        <p className="empty">Курсы не найдены.</p>
      ) : (
        <ul className={view === 'cards' ? 'grid' : 'list'}>
          {visible.map((c) => <CourseItem key={c.id} course={c} view={view} />)}
        </ul>
      )}
    </>
  )
}

export default Catalog
