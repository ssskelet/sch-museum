import { useEffect, useRef, useState } from 'react'
import { oldTown } from '../data/content.js'
import { asset } from '../lib/asset.js'

export function OldTown() {
  const videoRef = useRef(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!reduced) {
      video.play().catch(() => {})
    }
  }, [])

  return (
    <section className="section section--oldtown" id="oldtown" aria-labelledby="oldtown-title">
      <div className="container oldtown">
        <div className="oldtown__intro" data-reveal>
          <p className="eyebrow">
            <span className="eyebrow__line" aria-hidden="true" />
            {oldTown.eyebrow}
          </p>
          <h2 id="oldtown-title">{oldTown.title}</h2>
          <p className="oldtown__text">{oldTown.text}</p>
        </div>

        <figure className="oldtown__media" data-reveal>
          {failed ? (
            <p className="oldtown__fallback">Видео недоступно в этом браузере.</p>
          ) : (
            <video
              ref={videoRef}
              controls
              muted
              loop
              playsInline
              preload="metadata"
              poster={asset(oldTown.poster)}
              aria-label="Видео: старый Минск на старинной фотографии"
              onError={() => setFailed(true)}
            >
              <source src={asset(oldTown.video)} type="video/mp4" />
            </video>
          )}
          <figcaption className="oldtown__caption">{oldTown.caption}</figcaption>
        </figure>
      </div>
    </section>
  )
}
