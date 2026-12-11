import { useNavigate, useParams } from 'react-router-dom'
import CourseForm from '../components/CourseForm'
import { useCourses } from '../context/CoursesContext'
import NotFound from './NotFound'

// одна страница и для добавления, и для редактирования
function CourseEdit() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { courses, addCourse, updateCourse } = useCourses()
  const course = courses.find((c) => c.id === id)

  if (id && !course) return <NotFound />

  const save = (data) => {
    if (id) updateCourse(id, data)
    else addCourse(data)
    navigate('/courses')
  }

  return (
    <>
      <h1>{id ? 'Редактирование курса' : 'Новый курс'}</h1>
      <CourseForm
        key={id || 'new'}
        initial={course}
        categories={[...new Set(courses.map((c) => c.category))]}
        submitText={id ? 'Сохранить' : 'Добавить'}
        onSubmit={save}
      />
    </>
  )
}

export default CourseEdit
