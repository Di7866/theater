import { Link } from 'react-router-dom'
import PageStub from '../../components/PageStub/PageStub'

function PlacePage() {
  return (
    <PageStub
      subtitle="/place"
      title="Выбор мест"
      description="Кликабельная карта зрительного зала. Здесь можно будет выбрать свободные кресла и сразу увидеть их стоимость."
    >
      <Link className="page-stub__link" to="/order">
        Перейти к оформлению заказа
      </Link>
      <Link className="page-stub__link" to="/catalog">
        Изменить событие
      </Link>
    </PageStub>
  )
}

export default PlacePage
