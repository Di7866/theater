import { Link, NavLink } from 'react-router-dom'
import './Header.css'

const NAV_ITEMS = [
  { to: '/poster', label: 'АФИША' },
  { to: '/catalog', label: 'СОБЫТИЯ' }
]

function Header() {
  return (
    <header className="site-header">
      <div className="container header-content">
        <Link className="logo" to="/" aria-label="Театр — на главную">
          <span className="logo-text">ТЕАТР</span>
        </Link>

        <nav aria-label="Основная навигация">
          <ul className="nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    'nav-link' + (isActive ? ' nav-link--active' : '')
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
