import { french } from './french.js'

const keys = {
  home: ['Главная', 'Bosh sahifa', 'Home'], catalog: ['Каталог', 'Katalog', 'Catalog'], delivery: ['Доставка и оплата', 'Yetkazib berish va to‘lov', 'Delivery & payment'], about: ['О нас', 'Biz haqimizda', 'About us'], contact: ['Контакты', 'Aloqa', 'Contacts'], faq: ['FAQ', 'Savollar', 'FAQ'], history: ['История', 'Tarix', 'History'], account: ['Аккаунт', 'Profil', 'Account'], cart: ['Корзина', 'Savat', 'Cart'], empty: ['В корзине пока пусто', 'Savat hozircha bo‘sh', 'Your cart is empty'], checkout: ['Оформить заказ', 'Buyurtma berish', 'Checkout'], confirm: ['Подтвердить заказ', 'Buyurtmani tasdiqlash', 'Confirm order'], register: ['Регистрация', 'Ro‘yxatdan o‘tish', 'Register'], login: ['Войти', 'Kirish', 'Log in'], logout: ['Выйти', 'Chiqish', 'Log out'], name: ['Ваше имя', 'Ismingiz', 'Your name'], phone: ['Телефон', 'Telefon', 'Phone'], address: ['Адрес доставки', 'Yetkazib berish manzili', 'Delivery address'], email: ['Email', 'Email', 'Email'], password: ['Пароль', 'Parol', 'Password'], search: ['Поиск букета', 'Gul qidirish', 'Search flowers'], catalogTitle: ['Каталог', 'Katalog', 'Catalog'], catalogLead: ['Итальянские цветы и букеты для особенных событий.', 'Maxsus tadbirlar uchun italyan gullari va buketlar.', 'Italian flowers and bouquets for special occasions.'], heroSubtitle: ['Создаём для тех, кто ценит свежесть и изящество цветов', 'Gullarning yangiligi va nafisligini qadrlaydiganlar uchun yaratamiz', 'Created for those who value freshness and floral elegance'], intro: ['У нас большой выбор цветов, букетов и подарков.', 'Bizda gullar, buketlar va sovg‘alarning katta tanlovi bor.', 'Discover flowers, bouquets and gifts for every occasion.'], popular: ['Популярные букеты', 'Mashhur buketlar', 'Popular bouquets'], aboutTitle: ['О нас', 'Biz haqimizda', 'About us'], contactTitle: ['Контакты', 'Aloqa', 'Contacts'], faqTitle: ['Частые вопросы', 'Ko‘p beriladigan savollar', 'Frequently asked questions'], deliveryTitle: ['Доставка и оплата', 'Yetkazib berish va to‘lov', 'Delivery & payment'], all: ['Все цветы', 'Barcha gullar', 'All flowers'], mono: ['Монобукеты', 'Mono buketlar', 'Mono bouquets'], mixed: ['Сборные букеты', 'Aralash buketlar', 'Mixed bouquets'], composition: ['Композиции', 'Kompozitsiyalar', 'Compositions'], gifts: ['Подарки', 'Sovg‘alar', 'Gifts'], add: ['В корзину', 'Savatga', 'Add to cart'], notFound: ['Ничего не найдено', 'Hech narsa topilmadi', 'Nothing found'], orderSaved: ['Спасибо! Заказ принят.', 'Rahmat! Buyurtma qabul qilindi.', 'Thank you! Your order was saved.'], historyTitle: ['История заказов', 'Buyurtmalar tarixi', 'Order history'], noOrders: ['У вас пока нет заказов.', 'Sizda hali buyurtmalar yo‘q.', 'You have no orders yet.'], loginHistory: ['Войдите, чтобы видеть свои заказы.', 'Buyurtmalarni ko‘rish uchun kiring.', 'Log in to see your orders.'], duplicate: ['Этот email уже зарегистрирован.', 'Bu email allaqachon ro‘yxatdan o‘tgan.', 'This email is already registered.'], wrongLogin: ['Неверный email или пароль.', 'Email yoki parol noto‘g‘ri.', 'Incorrect email or password.'], balloons: ['Шары', 'Sharlar', 'Balloons'], fruitBaskets: ['Фруктовые корзины', 'Meva savatlari', 'Fruit baskets'], openHours: ['Ежедневно с 10:00 до 21:00', 'Har kuni 10:00 dan 21:00 gacha', 'Every day from 10:00 to 21:00'], order: ['Заказать', 'Buyurtma berish', 'Order'], deliveryMethod: ['Доставка', 'Yetkazib berish', 'Delivery'], payment: ['Оплата', 'To‘lov', 'Payment'], care: ['Забота', 'G‘amxo‘rlik', 'Care'], deliveryText: ['Доставляем букеты каждый день.', 'Buketlarni har kuni yetkazib beramiz.', 'We deliver bouquets every day.'], paymentText: ['В демозаказе можно выбрать наличные или карту. Оплата не списывается.', 'Demo buyurtmada naqd yoki kartani tanlash mumkin. Pul yechilmaydi.', 'Choose cash or card for this demo order. No payment is charged.'], careText: ['Каждый букет собирается в день доставки.', 'Har bir buket yetkazish kuni tayyorlanadi.', 'Every bouquet is created on delivery day.'], aboutLead: ['Мы создаём цветы, которые остаются в памяти.', 'Xotirada qoladigan gullarni yaratamiz.', 'We create flowers that stay in your memory.'], aboutText: ['Flora di Milano — команда флористов и свежих букетов.', 'Flora di Milano — floristlar va yangi buketlar jamoasi.', 'Flora di Milano is a team of florists and fresh bouquets.'], aboutText2: ['Собираем букеты под событие и настроение.', 'Tadbir va kayfiyatga mos buketlar tayyorlaymiz.', 'We create bouquets for every occasion and mood.'], contactLead: ['Расскажите нам о событии, и мы соберём букет для вас.', 'Tadbiringizni ayting, biz siz uchun buket tayyorlaymiz.', 'Tell us about your occasion and we will create a bouquet.'], sectionCatalog: ['каталог', 'katalog', 'catalog'], sectionChoice: ['выбор', 'tanlov', 'selection'], sectionProcess: ['процесс', 'jarayon', 'process'], sectionInspiration: ['вдохновение', 'ilhom', 'inspiration'], sectionHelp: ['помощь', 'yordam', 'help'], popularLead: ['Любимые композиции наших клиентов', 'Mijozlarimiz sevgan kompozitsiyalar', 'Our clients’ favorite arrangements'], fullCatalog: ['Смотреть весь каталог', 'To‘liq katalogni ko‘rish', 'View full catalog'], orderHeading: ['Как сделать заказ', 'Qanday buyurtma beriladi', 'How to order'], specialHeading: ['Особенный повод?', 'Maxsus bayrammi?', 'A special occasion?'], specialText: ['Создадим уникальный букет для любого события.', 'Har qanday tadbir uchun noyob buket yaratamiz.', 'We create a unique bouquet for every event.'], customBouquet: ['Собрать индивидуальный букет', 'Individual buket yaratish', 'Create a custom bouquet'], questionsHeading: ['Остались вопросы?', 'Savollaringiz bormi?', 'Any questions?'], feedbackText: ['Отправьте вопрос через форму обратной связи.', 'Savolingizni forma orqali yuboring.', 'Send your question through the form.'], yourComment: ['Ваш комментарий', 'Izohingiz', 'Your comment'], send: ['Отправить', 'Yuborish', 'Send'], total: ['Итого', 'Jami', 'Total'], card: ['Карта', 'Karta', 'Card'], cash: ['Наличные', 'Naqd', 'Cash']
}

Object.assign(keys, {
  close: ["Закрыть","Yopish","Close"],
  username: ["Имя пользователя","Foydalanuvchi nomi","Username"],
  showPassword: ["Показать","Ko‘rsatish","Show"],
  hidePassword: ["Скрыть","Yashirish","Hide"],
  demo: ["Демоаккаунт хранится в этом браузере. Выберите отдельный пароль.","Demo hisob shu brauzerda saqlanadi. Alohida parol tanlang.","This demo account stays in this browser. Use a separate password."],
  passwordHint: ["Не менее 8 символов","Kamida 8 ta belgi","At least 8 characters"],
  recovery: ["Код восстановления","Tiklash kodi","Recovery code"],
  saveCode: ["Сохраните код для восстановления пароля в этом браузере.","Bu brauzerda parolni tiklash uchun kodni saqlab qo‘ying.","Save this code to reset your password in this browser."],
  done: ["Готово","Tayyor","Done"],
  recoveryError: ["Проверьте адрес почты и код восстановления.","Email va tiklash kodini tekshiring.","Check the email address and recovery code."],
  saveError: ["Не удалось сохранить изменения. Попробуйте ещё раз.","O‘zgarishlarni saqlab bo‘lmadi. Qayta urinib ko‘ring.","Could not save changes. Try again."],
  menu: ["Меню","Menyu","Menu"],
  closeMenu: ["Закрыть меню","Menyuni yopish","Close menu"],
  languageLabel: ['Язык', 'Til', 'Language'],
  currencyLabel: ['Валюта', 'Valyuta', 'Currency'],
  hours: ['Часы работы', 'Ish vaqti', 'Opening hours'],
  footerNav: ['Разделы сайта', 'Sayt bo‘limlari', 'Site navigation'],
  since: ['С 2024 года', '2024-yildan beri', 'Est. 2024'],
  flowerTagline: ['Свежие сезонные цветы ручной сборки', 'Mavsumiy gullardan qo‘lda terilgan guldastalar', 'Fresh seasonal flowers, hand-tied'],
  NEW: ['Новинка', 'Yangi', 'New'],
  SALE: ['Скидка', 'Chegirma', 'Sale'],
  orderLabel: ['Заказ', 'Buyurtma', 'Order'],
  forgotPassword: ['Забыли пароль?', 'Parolni unutdingizmi?', 'Forgot password?'],
  resetPassword: ['Новый пароль', 'Yangi parol', 'New password'],
  resetPasswordButton: ['Изменить пароль', 'Parolni o‘zgartirish', 'Change password'],
  resetHint: ['Введите email и новый пароль.', 'Email va yangi parolni kiriting.', 'Enter your email and new password.'],
  passwordUpdated: ['Пароль изменён.', 'Parol o‘zgartirildi.', 'Password updated.'],
  promoCode: ['Промокод', 'Promokod', 'Promo code'],
  applyPromo: ['Применить', 'Qo‘llash', 'Apply'],
  promoApplied: ['Скидка 10% применена.', '10% chegirma qo‘llandi.', '10% discount applied.'],
  invalidPromo: ['Неверный промокод.', 'Promokod noto‘g‘ri.', 'Invalid promo code.'],
  discount: ['Скидка', 'Chegirma', 'Discount'],
  editProfile: ['Редактировать профиль', 'Profilni tahrirlash', 'Edit profile'],
  saveProfile: ['Сохранить', 'Saqlash', 'Save'],
})

const languageIndex = { ru: 0, uz: 1, en: 2 }
keys.cardNumber = ['Номер карты', 'Karta raqami', 'Card number']
keys.cardExpiry = ['ММ/ГГ', 'OO/YY', 'MM/YY']
keys.cardCvv = ['CVV', 'CVV', 'CVV']
const existingLanguages = Object.fromEntries(Object.entries(languageIndex).map(([language, index]) => [language, Object.fromEntries(Object.entries(keys).map(([key, values]) => [key, values[index]]))]))

export const translations = { ...existingLanguages, fr: french }
