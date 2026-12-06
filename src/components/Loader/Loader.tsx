import './Loader.css'

function Loader() {
  return (
    <div className="loader" role="status" aria-live="polite">
      <div className="loader-spinner" aria-hidden="true" />
      <p className="loader-text">Загрузка…</p>
    </div>
  )
}

export default Loader
