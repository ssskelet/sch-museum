import { legacy } from '../data/content.js'
import { Icon } from './Icon.jsx'
import { Ornament } from './Ornament.jsx'

export function Legacy() {
  return (
    <section className="section section--legacy" id="legacy">
      <div className="container">
        <div className="section-head section-head--center" data-reveal>
          <p className="eyebrow eyebrow--center">
            <span className="eyebrow__line" aria-hidden="true" />
            След в истории
            <span className="eyebrow__line" aria-hidden="true" />
          </p>
          <h2>Духовное наследие</h2>
          <p className="section-head__lead">
            Дела митрополита Филарета продолжают жить в храмах, учебных заведениях
            и памяти людей.
          </p>
          <Ornament />
        </div>

        <div className="cards">
          {legacy.map((item) => (
            <article className="card" key={item.title} data-reveal>
              <span className="card__icon" aria-hidden="true">
                <Icon name={item.icon} size={26} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
