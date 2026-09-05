import { useEffect, useState } from 'react'
import axios from 'axios'
import { products as fallbackProducts } from '../data/products'
import fallbackImage from '../assets/flower.png'

const localizedProducts = [
  ['Coral roses', 'Коралловые розы', 'Marjon rangli atirgullar', 'Coral roses with seasonal greenery.', 'Коралловые розы с сезонной зеленью.', 'Mavsumiy yashillik bilan marjon rangli atirgullar.'],
  ['White roses', 'Белые розы', 'Oq atirgullar', 'A delicate bouquet of fresh white roses.', 'Нежный букет свежих белых роз.', 'Yangi oq atirgullardan nafis buket.'],
  ['Hydrangea and roses', 'Гортензия и розы', 'Gortenziya va atirgullar', 'Blue hydrangea with pink and white roses.', 'Голубая гортензия с розовыми и белыми розами.', 'Pushti va oq atirgullar bilan moviy gortenziya.'],
  ['White gladiolus', 'Белый гладиолус', 'Oq gladiolus', 'Tall white gladiolus flowers with greenery.', 'Белые гладиолусы с зеленью.', 'Yashillik bilan oq gladiolus gullari.'],
  ['Pink roses', 'Розовые розы', 'Pushti atirgullar', 'Bright pink roses with white flowers and eucalyptus.', 'Яркие розовые розы с белыми цветами и эвкалиптом.', 'Oq gullar va evkalipt bilan yorqin pushti atirgullar.'],
  ['Mixed flowers', 'Смешанные цветы', 'Aralash gullar', 'Roses, daisies and seasonal flowers in a mixed arrangement.', 'Розы, ромашки и сезонные цветы в смешанной композиции.', 'Atirgul, moychechak va mavsumiy gullardan aralash kompozitsiya.'],
  ['Dried flowers', 'Сухоцветы', 'Quritilgan gullar', 'Pink dried flowers with a long-lasting natural beauty.', 'Розовые сухоцветы, которые долго сохраняют красоту.', 'Uzoq vaqt chiroyini saqlaydigan pushti quritilgan gullar.'],
  ['Yellow gladiolus', 'Жёлтый гладиолус', 'Sariq gladiolus', 'Yellow gladiolus with delicate purple accents.', 'Жёлтые гладиолусы с нежными фиолетовыми акцентами.', 'Nozik binafsha aksentli sariq gladiolus.'],
  ['Hot pink roses', 'Ярко-розовые розы', 'Yorqin pushti atirgullar', 'A generous bouquet of hot pink roses.', 'Пышный букет ярко-розовых роз.', 'Yorqin pushti atirgullardan katta buket.'],
  ['Yellow roses', 'Жёлтые розы', 'Sariq atirgullar', 'Fresh yellow roses with green leaves.', 'Свежие жёлтые розы с зелёными листьями.', 'Yashil barglar bilan yangi sariq atirgullar.'],
  ['Lavender', 'Лаванда', 'Lavanda', 'A fragrant bouquet of dried lavender.', 'Ароматный букет сухой лаванды.', 'Xushbo‘y quritilgan lavanda buketi.'],
  ['Pink roses bouquet', 'Букет розовых роз', 'Pushti atirgullar buketi', 'A full bouquet of vivid pink roses.', 'Пышный букет ярких розовых роз.', 'Yorqin pushti atirgullardan to‘liq buket.'],
  ['Red roses', 'Красные розы', 'Qizil atirgullar', 'Classic red roses for a heartfelt gift.', 'Классические красные розы для искреннего подарка.', 'Samimiy sovg‘a uchun klassik qizil atirgullar.'],
  ['Peonies', 'Пионы', 'Pionlar', 'Fragrant peonies with soft layered petals.', 'Ароматные пионы с нежными лепестками.', 'Nafis bargli xushbo‘y pionlar.'],
  ['Tulips', 'Тюльпаны', 'Lolalar', 'Fresh seasonal tulips in a bright palette.', 'Свежие сезонные тюльпаны в яркой палитре.', 'Yorqin rangdagi yangi mavsumiy lolalar.'],
  ['Orchids', 'Орхидеи', 'Orxideyalar', 'Elegant orchids with long-lasting blooms.', 'Элегантные орхидеи с долгим цветением.', 'Uzoq gullaydigan nafis orxideyalar.'],
  ['Sunflowers', 'Подсолнухи', 'Kungaboqarlar', 'Sunny sunflowers that bring a cheerful mood.', 'Солнечные подсолнухи для радостного настроения.', 'Quvonch kayfiyatini beruvchi quyoshli kungaboqarlar.'],
  ['Chrysanthemums', 'Хризантемы', 'Xrizantemalar', 'Abundant chrysanthemums with fresh greenery.', 'Пышные хризантемы со свежей зеленью.', 'Yangi yashillik bilan serbarg xrizantemalar.'],
  ['Lisianthus', 'Лизиантус', 'Liziantuslar', 'Delicate lisianthus flowers in pastel shades.', 'Нежный лизиантус в пастельных оттенках.', 'Pastel rangdagi nafis liziantuslar.'],
  ['Carnations', 'Гвоздики', 'Chinnigullar', 'Textured carnations in soft romantic colors.', 'Фактурные гвоздики в романтичных оттенках.', 'Romantik rangdagi nafis chinnigullar.'],
  ['Irises', 'Ирисы', 'Irislar', 'Expressive irises with elegant violet petals.', 'Выразительные ирисы с фиолетовыми лепестками.', 'Binafsha bargli ifodali irislar.'],
  ['Alstroemeria', 'Альстромерии', 'Alstromeriyalar', 'Bright alstroemeria flowers for a lively bouquet.', 'Яркие альстромерии для живого букета.', 'Jonli buket uchun yorqin alstromeriyalar.'],
  ['Anemones', 'Анемоны', 'Anemonalar', 'Graphic anemones with contrasting centers.', 'Графичные анемоны с контрастными серединками.', 'Qarama-qarshi markazli nafis anemonalar.'],
  ['Ranunculus', 'Ранункулюсы', 'Ranunkulyuslar', 'Layered ranunculus flowers with delicate petals.', 'Махровые ранункулюсы с нежными лепестками.', 'Nafis bargli qatlamli ranunkulyuslar.'],
  ['Dahlias', 'Георгины', 'Dahlialar', 'Full dahlias with rich colorful blooms.', 'Пышные георгины насыщенных оттенков.', 'To‘yingan rangdagi katta dahlialar.'],
  ['Calla lilies', 'Каллы', 'Kala gullari', 'Minimal calla lilies with sculptural lines.', 'Минималистичные каллы с выразительной формой.', 'Aniq shaklli minimalist kala gullari.'],
  ['Freesias', 'Фрезии', 'Frezialar', 'Fragrant freesias with delicate open flowers.', 'Ароматные фрезии с нежными цветками.', 'Nafis gullagan xushbo‘y frezialar.'],
  ['Snapdragons', 'Львиный зев', 'Arslon og‘zi', 'Tall snapdragons that add height and movement.', 'Высокие львиный зевы добавляют букету динамику.', 'Buketga balandlik va harakat beruvchi gullar.'],
  ['Mimosa', 'Мимоза', 'Mimoza', 'Golden mimosa branches with a fresh spring scent.', 'Золотистая мимоза с весенним ароматом.', 'Bahor iforli tillarang mimoza shoxlari.'],
  ['Protea', 'Протея', 'Proteya', 'A distinctive protea for a modern arrangement.', 'Выразительная протея для современной композиции.', 'Zamonaviy kompozitsiya uchun o‘ziga xos proteya.'],
  ['Eustoma', 'Эустома', 'Eustoma', 'Soft eustoma blooms with refined petals.', 'Нежная эустома с изящными лепестками.', 'Nafis bargli mayin eustoma gullari.'],
  ['Baby’s breath', 'Гипсофила', 'Gipsofila', 'Airy baby’s breath for a light delicate bouquet.', 'Воздушная гипсофила для легкого букета.', 'Yengil buket uchun havodor gipsofila.'],
  ['Eucalyptus', 'Эвкалипт', 'Evkalipt', 'Fragrant eucalyptus greenery for a fresh accent.', 'Ароматный эвкалипт для свежего акцента.', 'Yangi aksent uchun xushbo‘y evkalipt.'],
  ['Peach roses', 'Персиковые розы', 'Shaftoli rangli atirgullar', 'Soft peach roses with warm natural tones.', 'Нежные персиковые розы в теплых тонах.', 'Iliq rangdagi mayin shaftoli atirgullar.'],
  ['Cream roses', 'Кремовые розы', 'Krem rangli atirgullar', 'Cream roses with a smooth elegant finish.', 'Кремовые розы с элегантным оттенком.', 'Nafis tusdagi krem rangli atirgullar.'],
  ['Burgundy roses', 'Бордовые розы', 'Bordo atirgullar', 'Deep burgundy roses with dramatic color.', 'Глубокие бордовые розы выразительного цвета.', 'Ta’sirchan to‘q bordo atirgullar.'],
  ['White lilies', 'Белые лилии', 'Oq liliyalar', 'Fragrant white lilies with graceful open blooms.', 'Ароматные белые лилии с изящными цветами.', 'Nafis gullagan xushbo‘y oq liliyalar.'],
  ['Pink lilies', 'Розовые лилии', 'Pushti liliyalar', 'Pink lilies with a soft romantic fragrance.', 'Розовые лилии с нежным ароматом.', 'Mayin iforli pushti liliyalar.'],
  ['Blue delphinium', 'Синий дельфиниум', 'Ko‘k delphinium', 'Blue delphinium stems with airy vertical blooms.', 'Синий дельфиниум с воздушными соцветиями.', 'Havodor guldastali ko‘k delphinium.'],
  ['White daisies', 'Белые ромашки', 'Oq moychechaklar', 'Simple white daisies with sunny centers.', 'Нежные белые ромашки с солнечными серединками.', 'Quyosh rang markazli mayin oq moychechaklar.'],
  ['Pink carnations', 'Розовые гвоздики', 'Pushti chinnigullar', 'Pink carnations with ruffled textured petals.', 'Розовые гвоздики с фактурными лепестками.', 'Nafis bargli pushti chinnigullar.'],
  ['Purple asters', 'Фиолетовые астры', 'Binafsha astralar', 'Purple asters with a bright garden character.', 'Фиолетовые астры с садовым характером.', 'Bog‘ kayfiyatidagi binafsha astralar.'],
  ['White alstroemeria', 'Белые альстромерии', 'Oq alstromeriyalar', 'White alstroemeria with subtle colored details.', 'Белые альстромерии с тонкими цветными деталями.', 'Nozik rangli detallarga ega oq alstromeriyalar.'],
  ['Pink gerberas', 'Розовые герберы', 'Pushti gerberalar', 'Cheerful pink gerberas with open faces.', 'Жизнерадостные розовые герберы.', 'Quvnoq ochilgan pushti gerberalar.'],
  ['White gerberas', 'Белые герберы', 'Oq gerberalar', 'Clean white gerberas for a bright arrangement.', 'Чистые белые герберы для светлой композиции.', 'Yorqin kompozitsiya uchun toza oq gerberalar.'],
  ['Red tulips', 'Красные тюльпаны', 'Qizil lolalar', 'Vivid red tulips with smooth elegant stems.', 'Яркие красные тюльпаны на изящных стеблях.', 'Nafis poyali yorqin qizil lolalar.'],
  ['Pink tulips', 'Розовые тюльпаны', 'Pushti lolalar', 'Tender pink tulips for a gentle seasonal gift.', 'Нежные розовые тюльпаны для сезонного подарка.', 'Mavsumiy nozik sovg‘a uchun pushti lolalar.'],
  ['White peonies', 'Белые пионы', 'Oq pionlar', 'White peonies with a lush rounded shape.', 'Белые пионы пышной округлой формы.', 'Yumaloq shaklli serbarg oq pionlar.'],
  ['Pink peonies', 'Розовые пионы', 'Pushti pionlar', 'Romantic pink peonies with layered petals.', 'Романтичные розовые пионы с многослойными лепестками.', 'Ko‘p qatlamli romantik pushti pionlar.'],
  ['Garden roses', 'Садовые розы', 'Bog‘ atirgullari', 'Garden roses with a full natural bloom.', 'Садовые розы с пышным натуральным цветком.', 'Tabiiy serbarg ochilgan bog‘ atirgullari.'],
  ['Spray roses', 'Кустовые розы', 'Shoxli atirgullar', 'Spray roses with many small delicate blooms.', 'Кустовые розы с множеством нежных цветков.', 'Ko‘plab mayda nafis gullari bor shoxli atirgullar.'],
  ['Blue hydrangea', 'Голубая гортензия', 'Moviy gortenziya', 'Full blue hydrangea with soft cloud-like florets.', 'Пышная голубая гортензия с нежными соцветиями.', 'Bulutdek nafis to‘liq moviy gortenziya.'],
  ['White hydrangea', 'Белая гортензия', 'Oq gortenziya', 'White hydrangea for a clean elegant composition.', 'Белая гортензия для чистой элегантной композиции.', 'Toza va nafis kompozitsiya uchun oq gortenziya.'],
  ['Pink hydrangea', 'Розовая гортензия', 'Pushti gortenziya', 'Pink hydrangea with a soft romantic tone.', 'Розовая гортензия в нежном романтичном тоне.', 'Mayin romantik tusdagi pushti gortenziya.'],
  ['Dried lavender', 'Сухая лаванда', 'Quritilgan lavanda', 'Dried lavender with a calming natural fragrance.', 'Сухая лаванда с успокаивающим ароматом.', 'Tinchlantiruvchi iforli quritilgan lavanda.'],
  ['Dried eucalyptus', 'Сухой эвкалипт', 'Quritilgan evkalipt', 'Dried eucalyptus for a modern lasting arrangement.', 'Сухой эвкалипт для современной долговечной композиции.', 'Uzoq saqlanadigan zamonaviy kompozitsiya uchun quritilgan evkalipt.'],
  ['Pampas grass', 'Пампасная трава', 'Pampas o‘ti', 'Soft pampas grass for a light textured decor piece.', 'Мягкая пампасная трава для фактурного декора.', 'Nafis dekor uchun yumshoq pampas o‘ti.'],
  ['Cotton flowers', 'Хлопок', 'Paxta gullari', 'Natural cotton stems with a soft winter texture.', 'Натуральные хлопковые ветви с мягкой текстурой.', 'Mayin teksturali tabiiy paxta shoxlari.'],
  ['Waxflower', 'Ваксфлауэр', 'Vaksflauer', 'Tiny waxflower blooms add a delicate finishing touch.', 'Мелкие цветы ваксфлауэра создают нежный акцент.', 'Mayda vaksflauer gullari nafis aksent beradi.'],
  ['Statice', 'Статица', 'Statitsa', 'Long-lasting statice in vivid purple shades.', 'Стойкая статица насыщенных фиолетовых оттенков.', 'To‘yingan binafsha rangdagi uzoq saqlanuvchi statitsa.'],
  ['Muscari', 'Мускари', 'Muskari', 'Small blue muscari flowers with a spring character.', 'Небольшие синие мускари с весенним характером.', 'Bahor kayfiyatidagi mayda ko‘k muskari gullari.'],
]

const categoryKeys = ['mono', 'mixed', 'composition', 'gifts']

export const useProducts = (language = 'ru') => {
  const [products, setProducts] = useState(fallbackProducts)

  useEffect(() => {
    let active = true

    axios.get('/api/products.json')
      .then(({ data }) => {
        if (active && Array.isArray(data)) setProducts(data)
      })
      .catch(() => {
        // Keep the fallback catalog available when the API is unavailable.
      })

    return () => {
      active = false
    }
  }, [])

  return products.map((product, index) => {
    const localized = localizedProducts[index % localizedProducts.length]
    const offset = language === 'en' ? 0 : language === 'uz' ? 2 : 1
    const descriptionOffset = language === 'en' ? 3 : language === 'uz' ? 5 : 4
    return {
      ...product,
      id: product.id || `flower-${index + 1}`,
      name: localized[offset],
      description: localized[descriptionOffset],
      price: product.price,
      categoryKey: product.categoryKey || categoryKeys[index % categoryKeys.length],
      image: product.image || fallbackImage,
    }
  })
}
