import './Footer.css'

const SOCIALS = [
  { id: 'vk', label: 'ВКонтакте', href: '#vk' },
  { id: 'ok', label: 'Одноклассники', href: '#ok' },
  { id: 'R', label: 'Rutube', href: '#R' }
]

const PARTNERS = ['Пушкинская карта', 'Министерство культуры РФ']

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer__inner">

        <div className="footer__columns">
          {/* Адрес */}
          <div className="footer__col">
            <p className="footer__label">Адрес:</p>
            <p className="footer__big">Барнаул</p>
            <p className="footer__big">Крупской 132</p>
          </div>

          {/* Касса и соцсети */}
          <div className="footer__col footer__col--center">
            <p className="footer__label">Касса театра</p>
            <a className="footer__big footer__phone">
              +7 (923) 790-16-96
            </a>
            <ul className="footer__socials">
              {SOCIALS.map((s) => (
                <li key={s.id}>
                  <a className="footer__social" href={s.href} aria-label={s.label} title={s.label}>
                    {s.id.toUpperCase()}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Партнёры */}
          <div className="footer__col">
            <p className="footer__label">Партнеры</p>
            <ul className="footer__partners">
              {PARTNERS.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </div>

        <p className="footer__copyright">© 2026 Театр</p>
      </div>
    </footer>
  )
}

export default Footer
