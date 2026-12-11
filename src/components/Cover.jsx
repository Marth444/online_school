// рисованные обложки направлений
const pictures = {
  Программирование: (
    <>
      <rect x="18" y="20" width="84" height="62" rx="8" />
      <path d="M18 34 H102 M46 48 L36 58 L46 68 M74 48 L84 58 L74 68 M66 46 L54 70" />
    </>
  ),
  Дизайн: (
    <>
      <circle cx="50" cy="54" r="30" />
      <circle cx="40" cy="42" r="4" />
      <circle cx="60" cy="42" r="4" />
      <circle cx="36" cy="62" r="4" />
      <path d="M72 78 L100 22 L108 26 L80 82 L70 88 Z" />
    </>
  ),
  Языки: (
    <>
      <path d="M16 22 H72 V58 H42 L28 72 V58 H16 Z" />
      <path d="M80 42 H104 V76 H94 V88 L80 76 H54 V66" />
      <path d="M32 48 L44 30 L56 48 M36 42 H52" />
    </>
  ),
  Аналитика: (
    <>
      <path d="M20 18 V84 H104" />
      <path d="M34 84 V60 H46 V84 M56 84 V46 H68 V84 M78 84 V32 H90 V84" />
      <path d="M30 46 L52 30 L66 34 L94 14" />
    </>
  ),
}

// книга для направлений, у которых нет своего рисунка
const book = <path d="M60 30 C46 20 30 22 20 26 V80 C30 76 46 74 60 84 C74 74 90 76 100 80 V26 C90 22 74 20 60 30 Z M60 30 V84" />

function Cover({ category, small }) {
  return (
    <svg className={small ? 'picture small' : 'picture'} viewBox="0 0 120 100" aria-hidden="true">
      <g fill="none" stroke="#12412f" strokeWidth={small ? 9 : 4} strokeLinecap="round" strokeLinejoin="round">
        {pictures[category] ?? book}
      </g>
    </svg>
  )
}

export default Cover
