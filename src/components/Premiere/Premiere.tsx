import { useNavigate } from 'react-router-dom'
import type { TheaterEvent } from '../../types'
import './Premiere.css'

interface PremiereProps {
  premiere: TheaterEvent
}

function Premiere({ premiere }: PremiereProps) {
  const navigate = useNavigate()

  return (
    <section className="premiere" id="top" style={{ backgroundImage: `url(${premiere.image})` }}>
      <div className="premiere-overlay" />
      <div className="container premiere-content">
        <p className="premiere-date">{premiere.dateLabel.toUpperCase()}</p>

        <div className="premiere-bottom">
          <div className="premiere-meta">
            <p className="premiere-director">{premiere.director}</p>
            <h1 className="premiere-title">{premiere.name.toUpperCase()}</h1>
          </div>

          <button
            type="button"
            className="button-premier"
            onClick={() => navigate('/place')}
          >
            КУПИТЬ БИЛЕТ
          </button>
        </div>
      </div>
    </section>
  )
}

export default Premiere
