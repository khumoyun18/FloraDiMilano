import Header from '../components/Header'
import Footer from '../components/Footer'
import { useStore } from '../context/useStore'

const Faq = ({ navItems }) => {
  const { language, text } = useStore()
  const questions = {
    uz: [['Buyurtma qanday beriladi?', 'Katalogdan buket tanlang, savatga qo‘shing va yetkazib berish uchun ma’lumotlaringizni qoldiring.'], ['Buket qachon yetkaziladi?', 'Buyurtmalarni siz tanlagan kuni yetkazamiz. Aniq vaqtni menejer kelishadi.'], ['Buyurtma qanday to‘lanadi?', 'Buyurtma formasida naqd to‘lov ko‘rsatiladi.']],
    en: [['How do I place an order?', 'Choose a bouquet in the catalog, add it to your cart and leave your delivery details.'], ['How quickly will it be delivered?', 'We deliver on the day you choose. A manager confirms the exact time.'], ['How can I pay?', 'The checkout form shows cash as the payment method.']],
    ru: [['Как оформить заказ?', 'Выберите букет в каталоге, добавьте его в корзину и оставьте данные для доставки.'], ['Как быстро доставят букет?', 'Мы доставляем заказы в выбранный вами день. Точное время согласует менеджер.'], ['Как оплатить заказ?', 'В форме заказа указан наличный расчёт.']],
    fr: [["Comment passer commande ?","Choisissez un bouquet dans le catalogue, ajoutez-le au panier et indiquez vos coordonnées de livraison."],["Quand mon bouquet sera-t-il livré ?","Nous livrons le jour de votre choix. L’heure exacte est confirmée avec vous."],["Comment puis-je payer ?","Le formulaire de commande indique le paiement en espèces."]],
  }[language]
  return (
    <main className="page-shell">
      <Header navItems={navItems} />
      <section className="faq-page content-section">
        <h1>{text.faqTitle}</h1>
        <div className="faq-list">{questions.map(([question, answer]) => <details key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</div>
      </section>
      <Footer navItems={navItems} />
    </main>
  )
}

export default Faq
