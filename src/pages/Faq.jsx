import Header from '../components/Header'
import Footer from '../components/Footer'
import { useStore } from '../context/useStore'

const Faq = ({ navItems }) => {
  const { language, text } = useStore()
  const questions = language === 'uz'
    ? [['Buyurtma qanday beriladi?', 'Katalogdan buket tanlang, savatga qo‘shing va yetkazib berish uchun ma’lumotlaringizni qoldiring.'], ['Buket qachon yetkaziladi?', 'Buyurtmalarni Minsk bo‘ylab siz tanlagan kuni yetkazamiz. Aniq vaqtni menejer kelishadi.'], ['Individual buket tayyorlash mumkinmi?', 'Ha. Aloqa formasida istaklaringizni yozing, florist mos gullar va budjetni taklif qiladi.'], ['Buyurtma qanday to‘lanadi?', 'Buyurtmani onlayn karta orqali yoki menejer bilan kelishilgandan so‘ng to‘lashingiz mumkin.']]
    : language === 'en'
      ? [['How do I place an order?', 'Choose a bouquet in the catalog, add it to your cart and leave your delivery details.'], ['How quickly will it be delivered?', 'We deliver across Minsk on the day you choose. A manager confirms the exact time.'], ['Can I create a custom bouquet?', 'Yes. Describe your wishes in the contact form and a florist will suggest flowers and a budget.'], ['How can I pay?', 'You can pay online by card or after confirming the details with a manager.']]
      : [['Как оформить заказ?', 'Выберите букет в каталоге, добавьте его в корзину и оставьте данные для доставки.'], ['Как быстро доставят букет?', 'Мы доставляем заказы по Минску в выбранный вами день. Точное время согласует менеджер.'], ['Можно ли собрать индивидуальный букет?', 'Да. Опишите пожелания в форме контактов, а флорист предложит подходящие цветы и бюджет.'], ['Как оплатить заказ?', 'Оплатить заказ можно картой онлайн или после согласования с менеджером.']]
  return (
    <main className="page-shell">
      <Header navItems={navItems} />
      <section className="faq-page content-section">
        <p className="section-kicker">04 / помощь</p><h1>{text.faqTitle}</h1>
        <div className="faq-list">{questions.map(([question, answer]) => <details key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</div>
      </section>
      <Footer navItems={navItems} />
    </main>
  )
}

export default Faq
