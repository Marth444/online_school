import { useFetch } from '../hooks/useFetch'
import Status from './Status'

// книги по теме курса из открытого API Open Library
function Books({ topic }) {
  const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(topic)}&limit=4&fields=key,title,author_name`
  const { data, loading, error, retry } = useFetch(url)
  const books = data.docs ?? []

  return (
    <section>
      <h2>Что почитать</h2>
      <Status loading={loading} error={error} retry={retry} />
      {!loading && !error && books.length === 0 && <p>Книги по этой теме не найдены.</p>}
      {!loading && !error && (
        <ul>
          {books.map((book) => (
            <li className="row" key={book.key}>
              <div className="info">
                <a href={`https://openlibrary.org${book.key}`} target="_blank" rel="noreferrer">{book.title}</a>
                <span className="meta">{book.author_name?.join(', ') ?? 'Автор не указан'}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default Books
