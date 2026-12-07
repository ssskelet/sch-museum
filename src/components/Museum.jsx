import { meta, museum } from '../data/content.js'
import { asset } from '../lib/asset.js'
import { Icon } from './Icon.jsx'
import { Ornament } from './Ornament.jsx'

export function Museum() {
  return (
    <section className="section section--museum" id="museum">
      <div className="container museum">
        <div className="museum__intro" data-reveal>
          <p className="eyebrow">
            <span className="eyebrow__line" aria-hidden="true" />
            Экспозиция
          </p>
          <h2>{museum.title}</h2>
          <p className="museum__text">{museum.text}</p>

          <div className="museum__plaque">
            <img
              src={asset('sch-logo.png')}
              alt="Логотип ГУО «СШ № 207 г. Минска»"
              width="52"
              height="52"
              loading="lazy"
            />
            <span>
              <strong>{meta.school}</strong>
              <small>{meta.museum}</small>
            </span>
          </div>

          <Ornament className="ornament--left" />
        </div>

        <div className="museum__cards">
          {museum.cards.map((card) => (
            <article className="museum-card" key={card.title} data-reveal>
              <span className="museum-card__mark" aria-hidden="true">
                <Icon name="location" size={18} />
              </span>
              <div>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
              </div>
            </article>
          ))}
          <p className="museum__note">{museum.note}</p>
        </div>
      </div>
    </section>
  )
}
