import { Link } from 'react-router-dom'
import type { TheaterEvent } from '../../types'
import './EventCard.css'

interface EventCardProps {
  event: TheaterEvent
}

function EventCard({ event }: EventCardProps) {
  return (
    <Link
      className="event-card"
      to={`/event/${event.id}`}
      aria-label={`Открыть описание спектакля «${event.name}»`}
    >
      <img className="event-card__image" src={event.image} alt={event.name} loading="lazy" />

      <div className="event-card__overlay" />

      <span className="event-card__date">{event.dateLabel}</span>

      <div className="event-card__info">
        <p className="event-card__director">{event.director}</p>
        <h3 className="event-card__name">{event.name}</h3>
        <p className="event-card__price">от {event.price} ₽</p>
      </div>

      <span className="event-card__age" aria-label={`Возрастное ограничение ${event.ageRating}`}>
        {event.ageRating}
      </span>
    </Link>
  )
}

export default EventCard
