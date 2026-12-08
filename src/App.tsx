import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import HomePage from './pages/HomePage/HomePage'
import PosterPage from './pages/PosterPage/PosterPage'
import CatalogPage from './pages/CatalogPage/CatalogPage'
import EventPage from './pages/EventPage/EventPage'
import PlacePage from './pages/PlacePage/PlacePage'
import OrderPage from './pages/OrderPage/OrderPage'
import CheckPage from './pages/CheckPage/CheckPage'
import NotFoundPage from './pages/NotFoundPage/NotFoundPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="poster" element={<PosterPage />} />
        <Route path="catalog" element={<CatalogPage />} />
        <Route path="event/:id" element={<EventPage />} />
        <Route path="place" element={<PlacePage />} />
        <Route path="order" element={<OrderPage />} />
        <Route path="check" element={<CheckPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
