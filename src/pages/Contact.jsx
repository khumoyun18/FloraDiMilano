import Header from '../components/Header'
import Footer from '../components/Footer'
import { useStore } from '../context/useStore'

const Contact = ({ navItems }) => {
  const { text } = useStore()
  return (
    <main className="page-shell">
      <Header navItems={navItems} />
      <section className="contact-page content-section">
        <p className="section-kicker">03 / связь</p><h1>{text.contactTitle}</h1>
        <div className="contact-layout"><div><p className="contact-lead">{text.contactLead}</p><p>{text.addressLine}<br />{text.openHours}</p><a className="text-link" href="tel:+375291136969">+375 (29) 113-69-69</a><br /><a className="text-link" href="mailto:zakaz@loveflower.by">{text.emailAddress}</a></div><form className="contact-form" onSubmit={(event) => event.preventDefault()}><input required aria-label={text.name} placeholder={text.name} /><input required aria-label={text.phone} placeholder={text.phone} /><textarea required aria-label={text.yourComment} placeholder={text.yourComment} rows="5" /><button className="primary-button" type="submit">{text.send}</button></form></div>
      </section>
      <Footer navItems={navItems} />
    </main>
  )
}

export default Contact
