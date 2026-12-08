import './GiftCertificates.css'

function GiftCertificates() {
  return (
    <section className="gifts" id="sertificat">
      <div className="container gifts__inner">
        <div className="gifts__text">
          <h2 className="gifts__title">Подарочные сертификаты</h2>
          <p className="gifts__desc">
            Не знаете, что подарить близкому человеку? Подарите эмоции — сертификат
            Театра на любой спектакль текущего сезона.
          </p>
        </div>

        <div className="gifts__cards" aria-hidden="true">
          <div className="gift-cert gift-cert--back">Театр · 3000 ₽</div>
          <div className="gift-cert gift-cert--front">Театр · 5000 ₽</div>
        </div>
      </div>
    </section>
  )
}

export default GiftCertificates
