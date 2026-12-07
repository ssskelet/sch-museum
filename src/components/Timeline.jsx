import { timeline } from '../data/content.js'
import { Ornament } from './Ornament.jsx'

export function Timeline() {
  return (
    <section className="section section--timeline" id="path">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">
            <span className="eyebrow__line" aria-hidden="true" />
            Биография
          </p>
          <h2>Жизненный путь</h2>
          <p className="section-head__lead">
            Основные вехи служения митрополита Филарета — от духовной школы до
            Белорусского экзархата.
          </p>
          <Ornament />
        </div>

        <ol className="timeline">
          {timeline.map((item) => (
            <li className="timeline__item" key={item.year} data-reveal>
              <div className="timeline__year">{item.year}</div>
              <div className="timeline__marker" aria-hidden="true">
                <span />
              </div>
              <div className="timeline__body">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
