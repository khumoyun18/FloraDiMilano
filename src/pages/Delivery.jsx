import Header from '../components/Header'
import Footer from '../components/Footer'
import { useStore } from '../context/useStore'

const Delivery = ({ navItems }) => {
  const { text } = useStore()
  return (
    <main className="page-shell">
      <Header navItems={navItems} />
      <section className="delivery-page content-section">
        <p className="section-kicker">05 / сервис</p>
        <h1>{text.deliveryTitle}</h1>
        <div className="delivery-grid">
          <article><strong>01</strong><h2>{text.deliveryMethod}</h2><p>{text.deliveryText}</p></article>
          <article><strong>02</strong><h2>{text.payment}</h2><p>{text.paymentText}</p></article>
          <article><strong>03</strong><h2>{text.care}</h2><p>{text.careText}</p></article>
        </div>
      </section>
      <Footer navItems={navItems} />
    </main>
  )
}

export default Delivery