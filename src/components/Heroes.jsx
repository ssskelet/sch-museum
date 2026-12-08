import { heroes } from '../data/content.js'
import { asset } from '../lib/asset.js'
import { Ornament } from './Ornament.jsx'

export function Heroes() {
  const { banner, eyebrow, title, lead, hero } = heroes

  return (
    <section className="section section--heroes" id="heroes" aria-labelledby="heroes-title">
      <div className="container">
        <div className="heroes-banner" aria-hidden="true" data-reveal>
          <span className="heroes-banner__brand">
            <span className="heroes-banner__brand-top">{banner.brandTop}</span>
            <span className="heroes-banner__brand-bottom">{banner.brandBottom}</span>
          </span>
          <span className="heroes-banner__star" aria-hidden="true" />
          <span className="heroes-banner__title">{banner.title}</span>
          <span className="heroes-banner__star" aria-hidden="true" />
        </div>

        <div className="section-head section-head--center heroes__head" data-reveal>
          <p className="eyebrow eyebrow--center">
            <span className="eyebrow__line" aria-hidden="true" />
            {eyebrow}
            <span className="eyebrow__line" aria-hidden="true" />
          </p>
          <h2 id="heroes-title">{title}</h2>
          <p className="section-head__lead">{lead}</p>
          <Ornament />
        </div>

        <article className="hero-card" data-reveal aria-labelledby="hero-card-name">
          <div className="hero-card__frame">
            <div className="hero-card__photo">
              <img
                src={asset('chichov-portrait.jpg?v=2')}
                alt="Портрет Владимира Тимофеевича Чичова в военной форме"
                width="760"
                height="988"
                loading="lazy"
              />
            </div>

            <div className="hero-card__identity">
              <p className="hero-card__badge">Герой рядом</p>
              <h3 id="hero-card-name">
                {hero.name.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </h3>
              <p className="hero-card__dates">{hero.dates}</p>
              <p className="hero-card__rank">{hero.rank}</p>
            </div>
          </div>

          <div className="hero-card__story">
            <p className="hero-card__kicker">Боевой путь и заслуги</p>
            {hero.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}

            <div className="hero-card__awards">
              <p className="hero-card__awards-title">Награды</p>
              <ul>
                {hero.awards.map((award) => (
                  <li key={award}>{award}</li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
