import { useEffect, useState } from 'react'

// GET-запрос и три состояния: загрузка, ошибка, данные
export function useFetch(url) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError('')

    fetch(url, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('Ошибка сервера: ' + response.status)
        return response.json()
      })
      .then((json) => {
        setData(json)
        setLoading(false)
      })
      .catch((e) => {
        if (e.name === 'AbortError') return
        setError(e.message)
        setLoading(false)
      })

    return () => controller.abort()
  }, [url, attempt])

  const retry = () => setAttempt((n) => n + 1)

  return { data, loading, error, retry }
}
