import { Link } from 'react-router-dom'
import PageStub from '../../components/PageStub/PageStub'

function OrderPage() {
  return (
    <PageStub
      subtitle="/order"
      title="Оформление заказа"
      description="Список выбранных мест и итоговая сумма к оплате. Здесь будет форма с контактными данными покупателя и подтверждение бронирования."
    >
      <Link className="page-stub__link" to="/check">
        Подтвердить заказ
      </Link>
      <Link className="page-stub__link" to="/place">
        Изменить выбор мест
      </Link>
    </PageStub>
  )
}

export default OrderPage
