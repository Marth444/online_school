// правильная форма слова после числа: 1 час, 2 часа, 5 часов
export function plural(n, one, few, many) {
  const last = n % 10
  const lastTwo = n % 100
  if (last === 1 && lastTwo !== 11) return one
  if (last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14)) return few
  return many
}
