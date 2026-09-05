import Header from '../components/Header'
import Footer from '../components/Footer'
import { useStore } from '../context/useStore'

const About = ({ navItems }) => {
  const { text } = useStore()
  return (
    <main className="page-shell">
      <Header navItems={navItems} />
      <section className="about-page content-section">
        <p className="section-kicker">02 / история</p><h1>{text.aboutTitle}</h1>
        <div className="about-layout"><div className="about-photo" /><div><p className="about-lead">{text.aboutLead}</p><p>{text.aboutText}</p><p>{text.aboutText2}</p></div></div>
      </section>
      <Footer navItems={navItems} />
    </main>
  )
}

export default About
