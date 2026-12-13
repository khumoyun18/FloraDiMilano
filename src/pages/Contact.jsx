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
        <div className="contact-layout"><div><p className="contact-lead">{text.contactLead}</p><p>{text.openHours}</p></div><form className="contact-form" onSubmit={(event) => event.preventDefault()}><input required aria-label={text.name} placeholder={text.name} /><input required aria-label={text.phone} placeholder={text.phone} /><textarea required aria-label={text.yourComment} placeholder={text.yourComment} rows="5" /><button className="primary-button" type="submit">{text.send}</button></form></div>
      </section>
      <Footer navItems={navItems} />
    </main>
  )
}

export default Contact
