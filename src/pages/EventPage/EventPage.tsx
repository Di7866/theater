import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import type { TheaterEvent } from '../../types'
import { getEventsMock, getPremiereMock } from '../../mocks/events'
import PageStub from '../../components/PageStub/PageStub'

function EventPage() {
  const { id } = useParams<{ id: string }>()
  const [event, setEvent] = useState<TheaterEvent | null | undefined>(undefined)

  useEffect(() => {
    let active = true

    Promise.all([getEventsMock(), getPremiereMock()]).then(([events, premiere]) => {
      if (!active) return
      const found = [premiere, ...events].find((e) => e.id === id) ?? null
      setEvent(found)
    })

    return () => {
      active = false
    }
  }, [id])

  if (event === undefined) {
    return (
      <PageStub
        subtitle="/event/:id"
        title="Карточка события"
        description="Загрузка данных о постановке…"
      />
    )
  }

  if (event === null) {
    return (
      <PageStub
        subtitle="/event/:id"
        title="Карточка события"
        description="Событие с указанным идентификатором не найдено."
      >
        <Link className="page-stub__link" to="/catalog">
          Вернуться к списку событий
        </Link>
      </PageStub>
    )
  }

  return (
    <PageStub subtitle="/event/:id" title={event.name} description={event.description}>
      <ul className="page-stub__facts">
        <li>Режиссёр: {event.director}</li>
        <li>Жанр: {event.genre}</li>
        <li>Возрастной ценз: {event.ageRating}</li>
        <li>Дата сеанса: {event.dateLabel}</li>
        <li>Цена билета: от {event.price} ₽</li>
        <li>Пушкинская карта: {event.isPushkinCard ? 'доступна' : 'недоступна'}</li>
      </ul>
      <Link className="page-stub__link" to="/place">
        Выбрать места
      </Link>
      <Link className="page-stub__link" to="/catalog">
        К списку событий
      </Link>
    </PageStub>
  )
}

export default EventPage
