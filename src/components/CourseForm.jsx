import { useState } from 'react'

const empty = { title: '', category: '', level: 'Начальный', hours: '', description: '', topic: '' }

function CourseForm({ initial = empty, categories, submitText, onSubmit }) {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault() // не перезагружать страницу
    const found = {}
    if (form.title.trim().length < 3) found.title = 'Введите название (минимум 3 символа)'
    if (!form.category.trim()) found.category = 'Укажите направление'
    if (!(Number(form.hours) > 0)) found.hours = 'Введите число часов больше нуля'
    setErrors(found)
    if (Object.keys(found).length === 0) onSubmit({ ...form, hours: Number(form.hours) })
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <label>
        Название
        <input name="title" value={form.title} onChange={handleChange} />
        {errors.title && <span className="error">{errors.title}</span>}
      </label>
      <label>
        Направление
        <input name="category" list="categories" value={form.category} onChange={handleChange} />
        <datalist id="categories">
          {categories.map((name) => <option key={name} value={name} />)}
        </datalist>
        {errors.category && <span className="error">{errors.category}</span>}
      </label>
      <label>
        Уровень
        <select name="level" value={form.level} onChange={handleChange}>
          <option>Начальный</option>
          <option>Средний</option>
          <option>Продвинутый</option>
        </select>
      </label>
      <label>
        Длительность, часов
        <input type="number" name="hours" min="1" value={form.hours} onChange={handleChange} />
        {errors.hours && <span className="error">{errors.hours}</span>}
      </label>
      <label>
        Тема для подбора книг (на английском)
        <input name="topic" value={form.topic} onChange={handleChange} />
      </label>
      <label>
        Описание
        <textarea name="description" rows="3" value={form.description} onChange={handleChange} />
      </label>
      <button type="submit">{submitText}</button>
    </form>
  )
}

export default CourseForm
