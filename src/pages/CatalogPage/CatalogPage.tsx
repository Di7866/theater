import { Link } from 'react-router-dom'
import PageStub from '../../components/PageStub/PageStub'

function CatalogPage() {
  return (
    <PageStub
      subtitle="/catalog"
      title="События"
      description="Полный список событий в виде таблицы с фильтрами по жанру, дате и возрастному ограничению, а также с поиском по названию постановки."
    >
      <Link className="page-stub__link" to="/event/event-01">
        Открыть пример карточки события
      </Link>
      <Link className="page-stub__link" to="/poster">
        Вернуться к афише
      </Link>
    </PageStub>
  )
}

export default CatalogPage
