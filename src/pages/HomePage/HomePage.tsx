import { useEffect, useState } from 'react'
import type { TheaterEvent } from '../../types'
import { getEventsMock, getPremiereMock } from '../../mocks/events'
import Header from '../../components/Header/Header'
import Loader from '../../components/Loader/Loader'
import Premiere from '../../components/Premiere/Premiere'
import Repertoire from '../../components/Repertoire/Repertoire'
import GiftCertificates from '../../components/GiftCertificates/GiftCertificates'
import Newsletter from '../../components/Newsletter/Newsletter'
import Footer from '../../components/Footer/Footer'
import './HomePage.css'

function HomePage() {
  const [premiere, setPremiere] = useState<TheaterEvent | null>(null)
  const [events, setEvents] = useState<TheaterEvent[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let active = true

    Promise.all([getPremiereMock(), getEventsMock()]).then(([premiereData, eventsData]) => {
      if (!active) return
      setPremiere(premiereData)
      setEvents(eventsData)
      setIsLoading(false)
    })

    return () => {
      active = false
    }
  }, [])

  if (isLoading || !premiere) {
    return (
      <div className="home-page">
        <Header />
        <Loader />
        <Footer />
      </div>
    )
  }

  return (
    <div className="home-page">
      <Header />
      <main>
        <Premiere premiere={premiere} />
        <Repertoire events={events} />
        <GiftCertificates />
        <Newsletter />
      </main>
      <Footer />
    </div>
  )
}

export default HomePage
