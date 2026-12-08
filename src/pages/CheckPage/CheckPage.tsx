import { Link } from 'react-router-dom'
import PageStub from '../../components/PageStub/PageStub'

function CheckPage() {
  return (
    <PageStub
      subtitle="/check"
      title="Финальный экран"
      description="Электронный демонстрационный чек/билет, статус заказа «Успешно забронировано», уникальный номер брони, дата и время спектакля, а также инструкция, как получить билет в кассе театра."
    >
      <Link className="page-stub__link" to="/">
        Вернуться на главную
      </Link>
      <Link className="page-stub__link" to="/poster">
        Посмотреть другие спектакли
      </Link>
    </PageStub>
  )
}

export default CheckPage
