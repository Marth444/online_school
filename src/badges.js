// значки курса считаются по уже имеющимся данным
export function badgesOf(course) {
  const list = []
  if (course.level === 'Начальный') list.push('Для начинающих')
  if (course.hours <= 16) list.push('Короткий')
  if (course.hours >= 36) list.push('Интенсив')
  return list
}
