// общие состояния загрузки и ошибки
function Status({ loading, error, retry }) {
  if (loading) return <p>Загрузка…</p>
  if (!error) return null
  return (
    <div>
      <p className="error">Не удалось загрузить данные. {error}</p>
      <button onClick={retry}>Повторить</button>
    </div>
  )
}

export default Status
