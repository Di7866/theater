import { useRef, useState, useCallback } from 'react'
import type { TheaterEvent } from '../../types'
import EventCard from '../EventCard/EventCard'
import './Repertoire.css'

interface RepertoireProps {
  events: TheaterEvent[]
}

function Repertoire({ events }: RepertoireProps) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)

  const updateArrows = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    setCanPrev(track.scrollLeft > 4)
    setCanNext(Math.ceil(track.scrollLeft + track.offsetWidth) < track.scrollWidth - 4)
  }, [])

  const scrollByCards = (direction: 1 | -1) => {
    const track = trackRef.current
    if (!track) return
    const card = track.querySelector('.event-card') as HTMLElement | null
    const step = card ? card.offsetWidth + 16 : track.offsetWidth * 0.8
    track.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  return (
    <section className="repertoire" id="afiha">
      <div className="container">
        <div className="repertoire__head">
          <h2 className="repertoire__title">Афиша</h2>
        </div>

        <div className="repertoire__viewport">
          <button
            type="button"
            className={`scroll-button scroll-button--prev ${canPrev ? '' : 'is-hidden'}`}
            onClick={() => scrollByCards(-1)}
            aria-label="Предыдущие спектакли"
            disabled={!canPrev}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <div
            className="repertoire__track"
            ref={trackRef}
            onScroll={updateArrows}
          >
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>

          <button
            type="button"
            className={`scroll-button scroll-button--next ${canNext ? '' : 'is-hidden'}`}
            onClick={() => scrollByCards(1)}
            aria-label="Следующие спектакли"
            disabled={!canNext}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}

export default Repertoire
