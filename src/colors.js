// цвет метки для каждого направления
const colors = {
  Программирование: '#cdf26a',
  Дизайн: '#ffc9b5',
  Языки: '#ffe08a',
  Аналитика: '#b9e4d8',
}

export const colorOf = (category) => colors[category] ?? '#dcdccf'
