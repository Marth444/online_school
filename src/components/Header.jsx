import { Link, NavLink } from 'react-router-dom'
import Flask from './Flask'

function Header() {
  return (
    <header className="header">
      <svg className="formulas" viewBox="0 0 600 70" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g fill="#cdf26a" opacity="0.2" fontSize="14" fontStyle="italic" fontFamily="Georgia, serif">
          <text x="150" y="24">E = mc²</text>
          <text x="215" y="56">H₂O</text>
          <text x="270" y="22">∫ f(x) dx</text>
          <text x="315" y="58">a² + b²</text>
          <text x="20" y="64">π ≈ 3,14</text>
          <text x="520" y="64">∑ xᵢ</text>
        </g>
      </svg>

      <Link className="logo" to="/">
        <Flask className="logo-icon" />
        <span>
          <b>Колба</b>
          <small>навигатор курсов</small>
        </span>
      </Link>
      <nav>
        <NavLink to="/" end>Главная</NavLink>
        <NavLink to="/courses" end>Курсы</NavLink>
        <NavLink to="/my">Мои курсы</NavLink>
        <NavLink to="/courses/new">Добавить</NavLink>
      </nav>

      <svg className="wave" viewBox="0 0 120 14" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0 H120 V4 C100 16 80 14 60 7 C40 0 20 2 0 11 Z" fill="#12412f" />
      </svg>
    </header>
  )
}

export default Header
