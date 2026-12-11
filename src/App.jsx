import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Status from './components/Status'
import { useCourses } from './context/CoursesContext'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import CourseDetails from './pages/CourseDetails'
import CourseEdit from './pages/CourseEdit'
import MyCourses from './pages/MyCourses'
import NotFound from './pages/NotFound'

function App() {
  const { loading, error, retry } = useCourses()

  return (
    <>
      <Header />
      <main className="container">
        {loading || error ? (
          <Status loading={loading} error={error} retry={retry} />
        ) : (
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Catalog />} />
            <Route path="/courses/new" element={<CourseEdit />} />
            <Route path="/courses/:id" element={<CourseDetails />} />
            <Route path="/courses/:id/edit" element={<CourseEdit />} />
            <Route path="/my" element={<MyCourses />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        )}
      </main>
      <footer className="footer">
        <span>Колба · учебный проект на React</span>
        <span>Вопросы: hello@kolba.example</span>
      </footer>
    </>
  )
}

export default App
