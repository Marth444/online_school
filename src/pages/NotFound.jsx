import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <>
      <h1>Страница не найдена</h1>
      <Link to="/courses">К списку курсов</Link>
    </>
  )
}

export default NotFound
