import Header from '../components/Header'
import Footer from '../components/Footer'
import { useStore } from '../context/useStore'

const Faq = ({ navItems }) => {
  const { language, text } = useStore()
  const questions = {
    uz: [['Buyurtma qanday beriladi?', 'Katalogdan buket tanlang, savatga qo‘shing va yetkazib berish uchun ma’lumotlaringizni qoldiring.'], ['Buket qachon yetkaziladi?', 'Buyurtmalarni siz tanlagan kuni yetkazamiz. Aniq vaqtni menejer kelishadi.'], ['Individual buket tayyorlash mumkinmi?', 'Ha. Aloqa formasida istaklaringizni yozing, florist mos gullar va budjetni taklif qiladi.'], ['Buyurtma qanday to‘lanadi?', 'Buyurtmani onlayn karta orqali yoki menejer bilan kelishilgandan so‘ng to‘lashingiz mumkin.']],
    en: [['How do I place an order?', 'Choose a bouquet in the catalog, add it to your cart and leave your delivery details.'], ['How quickly will it be delivered?', 'We deliver on the day you choose. A manager confirms the exact time.'], ['Can I create a custom bouquet?', 'Yes. Describe your wishes in the contact form and a florist will suggest flowers and a budget.'], ['How can I pay?', 'You can pay online by card or after confirming the details with a manager.']],
    ru: [['Как оформить заказ?', 'Выберите букет в каталоге, добавьте его в корзину и оставьте данные для доставки.'], ['Как быстро доставят букет?', 'Мы доставляем заказы в выбранный вами день. Точное время согласует менеджер.'], ['Можно ли собрать индивидуальный букет?', 'Да. Опишите пожелания в форме контактов, а флорист предложит подходящие цветы и бюджет.'], ['Как оплатить заказ?', 'Оплатить заказ можно картой онлайн или после согласования с менеджером.']],
    fr: [["Comment passer commande ?","Choisissez un bouquet dans le catalogue, ajoutez-le au panier et indiquez vos coordonnées de livraison."],["Quand mon bouquet sera-t-il livré ?","Nous livrons le jour de votre choix. L’heure exacte est confirmée avec vous."],["Puis-je commander un bouquet sur mesure ?","Oui. Décrivez vos envies dans le formulaire de contact. Un fleuriste vous proposera des fleurs adaptées à votre budget."],["Comment puis-je payer ?","Vous pouvez payer par carte en ligne ou convenir d’un autre mode de paiement avec notre équipe."]],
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
