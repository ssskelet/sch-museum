import { podvig } from '../data/content.js'
import { asset } from '../lib/asset.js'

export function Podvig() {
  const { title, intro, quote, text, portrait, people, closing } = podvig

  return (
    <section className="section section--podvig" id="podvig" aria-labelledby="podvig-title">
      <div className="container">
        <div className="podvig" data-reveal>
          <div className="podvig__banner">
            <h2 className="podvig__title" id="podvig-title">
              {title}
            </h2>
            <span className="podvig__mark" aria-hidden="true" />
          </div>

          <div className="podvig__inner">
            <div className="podvig__lead">
              <div className="podvig__text">
                <p>{intro}</p>
                <blockquote className="podvig__quote">{quote}</blockquote>
                {text.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                ))}
              </div>

              <figure className="podvig__portrait">
                <img src={asset(portrait.photo)} alt={portrait.alt} loading="lazy" />
              </figure>
            </div>

            <ul className="podvig__people">
              {people.map((person) => (
                <li className="podvig-person" key={person.id}>
                  <div className="podvig-person__photo">
                    <img src={asset(person.photo)} alt={person.alt} loading="lazy" />
                  </div>
                  <p className="podvig-person__caption">
                    <strong>{person.name}</strong> {person.award}
                  </p>
                </li>
              ))}
            </ul>

            <p className="podvig__closing">{closing}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
