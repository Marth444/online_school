// логотип и иллюстрация: колба с пузырьками
function Flask({ className }) {
  return (
    <svg className={className} viewBox="0 0 160 160" aria-hidden="true">
      <circle cx="80" cy="80" r="76" fill="#cdf26a" />
      <path d="M52 102 L108 102 L120 124 Q126 136 112 136 L48 136 Q34 136 40 124 Z" fill="#2f7d4f" />
      <path d="M64 40 H96 M69 40 V70 L40 124 Q34 136 48 136 H112 Q126 136 120 124 L91 70 V40"
        fill="none" stroke="#12412f" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <circle className="bubble" cx="70" cy="116" r="6" fill="#cdf26a" />
      <circle className="bubble second" cx="92" cy="122" r="4" fill="#cdf26a" />
      <circle className="bubble third" cx="82" cy="88" r="5" fill="#12412f" />
    </svg>
  )
}

export default Flask
