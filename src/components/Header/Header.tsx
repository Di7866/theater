import './Header.css'

const NAV_ITEMS = [
  { href: '#afiha', label: 'АФИША' },
  { href: '#', label: 'О ТЕАТРЕ' },
  { href: '#', label: 'ПОДАРОЧНЫЕ СЕРТИФИКАТЫ' }
]

function Header() {
  return (
    <header className="site-header">
      <div className="container header-content">
        <a className="logo" href="#top" aria-label="Театр — на главную">
          <span className="logo-text">ТЕАТР</span>
        </a>

        <nav aria-label="Основная навигация">
          <ul className="nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a className="nav-link" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
