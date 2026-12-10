import { meta } from '../data/content.js'
import { asset } from '../lib/asset.js'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <span className="site-footer__mark">
            <img
              src={asset('sch-logo.png')}
              alt="Логотип ГУО «СШ № 207 г. Минска»"
              width="56"
              height="56"
              loading="lazy"
            />
          </span>
          <div>
            <p className="site-footer__title">{meta.museum}</p>
            <p className="site-footer__school">{meta.school}</p>
          </div>
        </div>

        <nav className="site-footer__nav" aria-label="Навигация в подвале">
          <a href="#about">О Митрополите</a>
          <a href="#path">Жизненный путь</a>
          <a href="#legacy">Наследие</a>
          <a href="#heroes">Герои</a>
          <a href="#podvig">Подвиг</a>
          <a href="#oldtown">Старый Минск</a>
          <a href="#museum">О музее</a>
          <a href="#plan">План работы</a>
        </nav>
      </div>

      <div className="container site-footer__bottom">
        <p className="site-footer__credit">Made by ssskelet</p>
        <p className="site-footer__note">Сайт носит демонстративный характер</p>
      </div>
    </footer>
  )
}
