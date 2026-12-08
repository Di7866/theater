import { Link } from 'react-router-dom'
import PageStub from '../../components/PageStub/PageStub'

function NotFoundPage() {
  return (
    <PageStub
      subtitle="404"
      title="Страница не найдена"
      description="Запрошенный адрес не существует. Вернитесь на главную страницу или откройте афишу спектаклей."
    >
      <Link className="page-stub__link" to="/">
        На главную
      </Link>
      <Link className="page-stub__link" to="/poster">
        Открыть афишу
      </Link>
    </PageStub>
  )
}

export default NotFoundPage
