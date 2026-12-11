import { createContext, useContext, useEffect, useState } from 'react'
import { useFetch } from '../hooks/useFetch'

const CoursesContext = createContext(null)

// читаем из памяти браузера
function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback
  } catch {
    return fallback
  }
}

export function CoursesProvider({ children }) {
  const start = useFetch('./api/courses.json') // собственное простое API
  const [saved, setSaved] = useState(() => read('courses', null))
  const [myIds, setMyIds] = useState(() => read('myIds', []))

  // пока пользователь ничего не менял, показываем данные из API
  const courses = saved ?? start.data

  useEffect(() => {
    if (saved) localStorage.setItem('courses', JSON.stringify(saved))
  }, [saved])

  useEffect(() => {
    localStorage.setItem('myIds', JSON.stringify(myIds))
  }, [myIds])

  const addCourse = (data) => setSaved([...courses, { ...data, id: crypto.randomUUID() }])
  const updateCourse = (id, data) =>
    setSaved(courses.map((c) => (c.id === id ? { ...c, ...data } : c)))
  const deleteCourse = (id) => {
    setSaved(courses.filter((c) => c.id !== id))
    setMyIds(myIds.filter((x) => x !== id))
  }
  const toggleMy = (id) =>
    setMyIds(myIds.includes(id) ? myIds.filter((x) => x !== id) : [...myIds, id])

  const value = {
    courses, myIds, addCourse, updateCourse, deleteCourse, toggleMy,
    loading: !saved && start.loading,
    error: saved ? '' : start.error,
    retry: start.retry,
  }

  return <CoursesContext.Provider value={value}>{children}</CoursesContext.Provider>
}

export const useCourses = () => useContext(CoursesContext)
