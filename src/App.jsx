import { useEffect } from 'react'
import { Footer } from './components/Footer.jsx'
import { Header } from './components/Header.jsx'
import { Hero } from './components/Hero.jsx'
import { Heroes } from './components/Heroes.jsx'
import { Legacy } from './components/Legacy.jsx'
import { Museum } from './components/Museum.jsx'
import { OldTown } from './components/OldTown.jsx'
import { Plan } from './components/Plan.jsx'
import { Podvig } from './components/Podvig.jsx'
import { Timeline } from './components/Timeline.jsx'

export default function App() {
  useEffect(() => {
    // Прямая ссылка с якорем (#museum) работает и после монтирования React.
    if (!window.location.hash) return
    let id = window.location.hash.slice(1)
    try {
      id = decodeURIComponent(id)
    } catch {
      /* некорректная кодировка — просто не прокручиваем */
    }
    const target = document.getElementById(id)
    if (!target) return
    const frame = requestAnimationFrame(() => target.scrollIntoView())
    return () => cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    // Анимация появления секций — только прогрессивное улучшение.
    // Контент виден по умолчанию, даже если наблюдатель не сработает.
    const items = document.querySelectorAll('.section [data-reveal]')
    if (!items.length || !('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -50px 0px' },
    )

    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">
        Перейти к содержанию
      </a>
      <span id="top" aria-hidden="true" />
      <Header />
      <main id="main">
        <Hero />
        <Timeline />
        <Legacy />
        <Heroes />
        <Podvig />
        <OldTown />
        <Museum />
        <Plan />
      </main>
      <Footer />
    </>
  )
}
