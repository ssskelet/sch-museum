import { useEffect, useState } from 'react'
import { meta } from '../data/content.js'
import { asset } from '../lib/asset.js'
import { Icon } from './Icon.jsx'

const links = [
  { href: '#about', label: 'О Митрополите' },
  { href: '#path', label: 'Жизненный путь' },
  { href: '#legacy', label: 'Наследие' },
  { href: '#heroes', label: 'Герои' },
  { href: '#podvig', label: 'Подвиг' },
  { href: '#museum', label: 'О музее' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="container site-header__inner">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <span className="brand__mark">
            <img
              src={asset('sch-logo.png')}
              alt="Логотип ГУО «СШ № 207 г. Минска»"
              width="64"
              height="64"
            />
          </span>
          <span className="brand__text">
            <span className="brand__eyebrow">{meta.school}</span>
            <span className="brand__title">
              <span className="brand__title-full">{meta.museum}</span>
              <span className="brand__title-short">{meta.museumShort}</span>
            </span>
          </span>
        </a>

        <nav className="site-nav" aria-label="Основная навигация">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </a>
          ))}
        </nav>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
          onClick={() => setOpen((value) => !value)}
        >
          <Icon name={open ? 'close' : 'menu'} size={22} />
        </button>
      </div>

      <nav id="mobile-nav" className="mobile-nav" aria-label="Мобильная навигация" hidden={!open}>
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
