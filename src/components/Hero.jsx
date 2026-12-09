import { useEffect, useRef, useState } from 'react'
import { hero, meta } from '../data/content.js'
import { asset } from '../lib/asset.js'
import { Icon } from './Icon.jsx'

function LivingPortrait() {
  const videoRef = useRef(null)
  const [failed, setFailed] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [ready, setReady] = useState(false)
  const [landscape, setLandscape] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!reduced) {
      video.play().catch(() => setPlaying(false))
    }
  }, [])

  const toggle = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      video.play().catch(() => {})
    } else {
      video.pause()
    }
  }

  return (
    <figure className={`portrait${landscape ? ' portrait--landscape' : ''}`} data-reveal>
      <div className="portrait__frame">
        <div className="portrait__inner">
          {!failed ? (
            <video
              ref={videoRef}
              className={`portrait__video${ready ? ' is-ready' : ''}`}
              src={asset('mitropolit-lp.mp4')}
              poster={asset('mitropolit-lp-poster.jpg')}
              muted
              loop
              playsInline
              preload="metadata"
              aria-label="Анимированный портрет митрополита Филарета"
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onCanPlay={() => setReady(true)}
              onLoadedMetadata={(event) =>
                setLandscape(event.currentTarget.videoWidth > event.currentTarget.videoHeight)
              }
              onError={() => setFailed(true)}
            />
          ) : (
            <div className="portrait__fallback" role="img" aria-label="Портрет митрополита Филарета">
              <span className="portrait__monogram">Ф</span>
              <span className="portrait__fallback-text">Портрет готовится к экспозиции</span>
            </div>
          )}

          {!failed && (
            <button
              className="portrait__control"
              type="button"
              onClick={toggle}
              aria-label={playing ? 'Приостановить видео' : 'Воспроизвести видео'}
            >
              <Icon name={playing ? 'pause' : 'play'} size={18} />
            </button>
          )}

          <span className="portrait__badge">Живой портрет</span>
        </div>
      </div>

      <figcaption className="portrait__caption">
        <span className="portrait__name">{meta.person}</span>
        <span className="portrait__years">{meta.years}</span>
      </figcaption>
    </figure>
  )
}

export function Hero() {
  return (
    <section className="hero" id="about">
      <div className="hero__glow" aria-hidden="true" />
      <div className="container hero__inner">
        <LivingPortrait />

        <div className="hero__content">
          <p className="eyebrow" data-reveal>
            <span className="eyebrow__line" aria-hidden="true" />
            {hero.eyebrow}
          </p>
          <h1 data-reveal>{hero.title}</h1>
          <p className="hero__subtitle" data-reveal>
            {hero.subtitle}
          </p>

          <div className="hero__paragraphs" data-reveal>
            {hero.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <dl className="hero__facts" data-reveal>
            {hero.facts.map((fact) => (
              <div className="fact" key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div className="hero__actions" data-reveal>
            <a className="button button--primary" href="#path">
              Жизненный путь
              <Icon name="arrow" size={18} />
            </a>
            <a className="button button--ghost" href="#museum">
              О музее
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
