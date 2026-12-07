
export type Genre = 'Драма' | 'Комедия' | 'Мюзикл' | 'Трагедия'
export type AgeRating = '0+' | '12+' | '16+' | '18+'

export interface TheaterEvent {
  id: string
  name: string
  description: string
  price: number
  dateTime: string
  genre: Genre
  ageRating: AgeRating
  isPushkinCard: boolean
  director: string
  dateLabel: string
  image: string
}
