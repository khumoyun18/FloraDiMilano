import { Link } from 'react-router-dom'
import { useStore } from '../context/useStore'
import logo from '../assets/logo.png'
import flowerImage from '../assets/flower.png'

const Hero = ({ subtitle = 'Создаём для тех, кто ценит свежесть и изящество цветов' }) => {
  const { text } = useStore()
  const features = [text.mono, text.composition, text.balloons, text.fruitBaskets]
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-copy">
          <div className="hero-kicker"><span>FM</span><i /> <span>EST. 2024</span></div>
          <p className="eyebrow">{text.heroSubtitle || subtitle}</p>
          <h1><span>FLORA DI</span><span>MILANO</span></h1>
          <p className="hero-description">{text.intro}</p>
          <div className="hero-cta-row"><Link className="primary-button" to="/catalog">{text.catalog}</Link><Link className="hero-secondary-link" to="/about">{text.about} <span>↗</span></Link></div>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="hero-art-frame"><img src={flowerImage} alt="Flora di Milano bouquet" /></div>
          <div className="hero-logo-card"><img src={logo} alt="Flora di Milano logo" /></div>
          <span className="hero-art-label">FRESH / SEASONAL / HAND-TIED</span>
        </div>

        <aside className="hero-side">
          <div className="side-info">
            <p className="label">{text.emailAddress}</p>
            <p className="label">{text.addressLine}</p>
            <p className="label">{text.openHours}</p>
          </div>

          <div className="social-stack" aria-label="Social media links"><span>IG</span><span>TK</span><span>FB</span></div>
        </aside>
      </div>

      <div className="hero-feature-panel">
        <div className="feature-list">
          {features.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero