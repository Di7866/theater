import type { TheaterEvent } from '../types'

const eventsMock: TheaterEvent[] = [
  {
    id: 'event-01',
    name: 'Женщины Есенина',
    description:
      'Документально-поэтический спектакль по мотивам биографии Сергея Есенина и историй женщин, окружавших поэта.',
    price: 1500,
    dateTime: '2026-01-14/19:00:00',
    genre: 'Драма',
    ageRating: '16+',
    isPushkinCard: true,
    director: 'Галина Полишук',
    dateLabel: '14 января',
    image: '/img/slaid1.jpg'
  },
  {
    id: 'event-02',
    name: 'Интуиция',
    description:
      'Камерный спектакль-размышление о природе человеческой интуиции и выборе, который меняет жизнь.',
    price: 2000,
    dateTime: '2026-12-09/19:00:00',
    genre: 'Драма',
    ageRating: '16+',
    isPushkinCard: true,
    director: 'Константин Хабенский',
    dateLabel: '9 декабря',
    image: '/img/slaid2.jpg'
  },
  {
    id: 'event-03',
    name: 'Вновь в столице',
    description:
      'Сценическая версия романа Льва Толстого: история любви, долга и неизбежного трагического финала.',
    price: 1800,
    dateTime: '2026-05-21/18:30:00',
    genre: 'Трагедия',
    ageRating: '16+',
    isPushkinCard: true,
    director: 'Владимир Кежун',
    dateLabel: '21 мая',
    image: '/img/slaid3.jpg'
  },
  {
    id: 'event-04',
    name: 'Ромео и Джульетта',
    description:
      'Классическая трагедия Уильяма Шекспира в современной постановке: о любви, которая сильнее вражды.',
    price: 1700,
    dateTime: '2026-02-28/19:00:00',
    genre: 'Трагедия',
    ageRating: '12+',
    isPushkinCard: true,
    director: 'Егор Перегудов',
    dateLabel: '28 февраля',
    image: '/img/slaid4.jpg'
  },
  {
    id: 'event-05',
    name: 'Чайка',
    description:
      'Комедия А. П. Чехова о творчестве, любви и разрушенных иллюзиях, поставленная на малой сцене театра.',
    price: 1300,
    dateTime: '2026-03-05/19:00:00',
    genre: 'Комедия',
    ageRating: '12+',
    isPushkinCard: false,
    director: 'Галина Полишук',
    dateLabel: '5 марта',
    image: '/img/slaid5.jpg'
  },
  {
    id: 'event-06',
    name: 'Три сестры',
    description:
      'Драма А. П. Чехова о провинциальной жизни и мечтах трёх сестёр о возвращении в Москву.',
    price: 1600,
    dateTime: '2026-04-12/18:00:00',
    genre: 'Драма',
    ageRating: '16+',
    isPushkinCard: true,
    director: 'Владимир Кежун',
    dateLabel: '12 апреля',
    image: '/img/slaid6.jpg'
  }
]

const premiereMock: TheaterEvent = {
  id: 'event-00',
  name: 'Истории',
  description:
    'Премьера спектакля «Истории» — восемь новелл о человеческих судьбах, объединённых одной темой: выбором.',
  price: 3200,
  dateTime: '2026-12-08/19:00:00',
  genre: 'Драма',
  ageRating: '16+',
  isPushkinCard: true,
  director: 'Егор Перегудов',
  dateLabel: '8 декабря',
  image: '/img/prem.jpg'
}

export function getEventsMock(): Promise<TheaterEvent[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(eventsMock), 1500)
  })
}

export function getPremiereMock(): Promise<TheaterEvent> {
  return new Promise((resolve) => {
    setTimeout(() => resolve(premiereMock), 900)
  })
}
