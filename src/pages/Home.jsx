import ProductLoading from '../components/ProductLoading'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import Hero from '../components/Hero'
import Footer from '../components/Footer'
import { useCart } from '../context/useCart'
import { useStore } from '../context/useStore'
import { useProducts } from '../hooks/useProducts'
import fallbackImage from '../assets/flower.png'

const Home = ({ navItems }) => {
  const { addToCart } = useCart()
  const { language, text, formatPrice } = useStore()
  const products = useProducts(language)
  const orderSteps = {
    uz: [['1-QADAM', 'Sotib olmoqchi bo‘lgan gul yoki sovg‘ani tanlang'], ['2-QADAM', 'Buyurtma bering va email orqali tasdiq oling'], ['3-QADAM', 'Floristlarimiz kun boshida buketingizni ehtiyotkorlik bilan tayyorlaydi'], ['4-QADAM', 'Kuryer buyurtmangizni ko‘rsatilgan manzilga yetkazadi'], ['5-QADAM', 'Gullaringizdan zavqlaning']],
    en: [['STEP 1', 'Choose the flowers or gifts you would like to buy'], ['STEP 2', 'Place your order and receive confirmation by email'], ['STEP 3', 'Our florists carefully create your bouquet at the start of the day'], ['STEP 4', 'A courier delivers your order to the address provided'], ['STEP 5', 'Enjoy the flowers at home or with someone you love']],
    ru: [['1 ШАГ', 'Выберите цветы или подарки, которые хотите купить'], ['2 ШАГ', 'Оформите заказ и получите подтверждение по email'], ['3 ШАГ', 'Наши флористы бережно создадут букет в начале дня'], ['4 ШАГ', 'Курьер доставит заказ по указанному адресу'], ['5 ШАГ', 'Наслаждайтесь цветами дома или с любимым человеком']],
    fr: [["ÉTAPE 1","Choisissez vos fleurs ou votre cadeau."],["ÉTAPE 2","Passez commande et recevez la confirmation par e-mail."],["ÉTAPE 3","Nos fleuristes préparent votre bouquet avec soin."],["ÉTAPE 4","Un coursier livre votre commande à l’adresse indiquée."],["ÉTAPE 5","Profitez de vos fleurs ou offrez-les à un être cher."]],
  }[language]

  return (
    <main className="page-shell home-shell">
      <Header navItems={navItems} />
      <Hero />
      <section className="catalog-intro content-section">
        <div>
          <p className="section-kicker">01 / {text.sectionCatalog}</p>
          <h2>{text.catalogTitle}</h2>
        </div>
        <div className="intro-copy">
          <p>{text.intro}</p>
          <Link className="text-link" to="/catalog">{text.catalog} →</Link>
        </div>
      </section>

      <section className="product-section content-section">
        <div className="section-heading">
          <div><p className="section-kicker">02 / {text.sectionChoice}</p><h2>{text.popular}</h2></div>
          <p>{text.popularLead}</p>
        </div>
        <div className="product-grid">
          {products == null ? <ProductLoading /> : products.slice(0, 3).map((product) => <article className="product-card" key={product.id}>
            <div className="product-image-wrap"><img src={product.image} onError={(event) => { event.currentTarget.onerror = null; event.currentTarget.src = fallbackImage }} alt={product.name} />{product.badge && <span className="product-badge">{text[product.badge] || product.badge}</span>}</div>
            <h3>{product.name}</h3><p className="product-description">{product.description}</p><p className="product-rating">★ {product.rating}</p><p>{formatPrice(product.price)}</p><button className="outline-button" type="button" onClick={() => addToCart(product)}>{text.add}</button>
          </article>)}
        </div>
        <Link className="text-link" to="/catalog">{text.fullCatalog} →</Link>
      </section>

      <section className="order-section content-section">
        <div className="order-flower" />
        <div className="order-content"><p className="section-kicker">03 / {text.sectionProcess}</p><h2>{text.orderHeading}</h2>
          <div className="steps-grid">{orderSteps.map(([title, text]) => <div className="step" key={title}><h3>{title}</h3><p>{text}</p></div>)}</div>
        </div>
      </section>

      <section className="season-section content-section">
        <div className="season-copy"><p className="section-kicker">04 / {text.sectionInspiration}</p><h2>{text.specialHeading}</h2><p>{text.specialText}</p><Link className="primary-button" to="/contact">{text.customBouquet}</Link></div>
        <div className="season-collage"><img src="https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=600&q=85" alt="" /><img src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=600&q=85" alt="" /><img src="https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=600&q=85" alt="" /></div>
      </section>

      <section className="faq-section content-section"><div><p className="section-kicker">05 / {text.sectionHelp}</p><h2>{text.questionsHeading}</h2></div><div className="faq-layout"><div className="faq-copy"><p>{text.feedbackText}</p></div><form className="contact-form"><input aria-label={text.name} placeholder={text.name} /><input aria-label={text.phone} placeholder={text.phone} /><textarea aria-label={text.yourComment} placeholder={text.yourComment} rows="4" /><button className="primary-button" type="submit">{text.send}</button></form></div></section>
      <Footer navItems={navItems} />
    </main>
  )
}

export default Home