import Header from '../components/Header'
import Footer from '../components/Footer'
import { useStore } from '../context/useStore'

const Contact = ({ navItems }) => {
  const { text } = useStore()
  return (
    <main className="page-shell">
      <Header navItems={navItems} />
      <section className="contact-page content-section">
        <h1>{text.contactTitle}</h1>
        <div className="contact-layout"><div><h2>{text.hours}</h2><p>{text.openHours}</p></div></div>
      </section>
      <Footer navItems={navItems} />
    </main>
  )
}

export default Contact
