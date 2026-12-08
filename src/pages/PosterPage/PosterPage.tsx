import { Link } from 'react-router-dom'
import PageStub from '../../components/PageStub/PageStub'

function PosterPage() {
  return (
    <PageStub
      subtitle="/poster"
      title="Афиша"
      description="Подборка главных спектаклей и баннеры с премьерами месяца. Здесь будет располагаться интерактивная афиша театра с акцентом на ближайшие премьеры."
    >
      <Link className="page-stub__link" to="/catalog">
        Перейти к полному списку событий
      </Link>
    </PageStub>
  )
}

export default PosterPage
