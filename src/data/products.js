const baseProducts = [
  { id: 'best-day', name: 'Лучший день', category: 'Сборные букеты', price: 167, image: 'https://images.pexels.com/photos/162127/pink-dahlia-flower-pink-flower-bloom-162127.jpeg?auto=compress&cs=tinysrgb&w=700&q=85', badge: 'NEW' },
  { id: 'morning-roses', name: 'Утро в саду', category: 'Монобукеты', price: 185, image: 'https://images.pexels.com/photos/50582/rose-white-flowers-red-roses-50582.jpeg?auto=compress&cs=tinysrgb&w=700&q=85' },
  { id: 'tender-cloud', name: 'Нежное облако', category: 'Композиции', price: 210, image: 'https://images.pexels.com/photos/66474/nature-park-green-natural-beauty-66474.jpeg?auto=compress&cs=tinysrgb&w=700&q=85', badge: 'SALE' },
  { id: 'garden-story', name: 'История сада', category: 'Сборные букеты', price: 195, image: 'https://images.pexels.com/photos/56866/garden-rose-red-pink-56866.jpeg?auto=compress&cs=tinysrgb&w=700&q=85' },
  { id: 'pink-muse', name: 'Розовая муза', category: 'Композиции', price: 225, image: 'https://images.pexels.com/photos/90209/pexels-photo-90209.jpeg?auto=compress&cs=tinysrgb&w=700&q=85' },
  { id: 'wild-bloom', name: 'Дикий цветок', category: 'Подарки', price: 155, image: 'https://images.pexels.com/photos/36764/marguerite-daisy-beauty-beauty-of-nature.jpg?auto=compress&cs=tinysrgb&w=700&q=85' },
  { id: 'white-rose', name: 'Белая роза', category: 'Монобукеты', price: 180, image: 'https://images.pexels.com/photos/30652/pexels-photo-30652.jpg?auto=compress&cs=tinysrgb&w=700&q=85' },
  { id: 'summer-light', name: 'Свет лета', category: 'Сборные букеты', price: 205, image: 'https://images.pexels.com/photos/35357/child-children-girl-happy.jpg?auto=compress&cs=tinysrgb&w=700&q=85' },
  { id: 'italian-garden', name: 'Итальянский сад', category: 'Композиции', price: 245, image: 'https://images.pexels.com/photos/8698/flowers-plant-bloom-blossom.jpg?auto=compress&cs=tinysrgb&w=700&q=85' },
]

const flowerImages = [
  'https://images.pexels.com/photos/162127/pink-dahlia-flower-pink-flower-bloom-162127.jpeg',
  'https://images.pexels.com/photos/50582/rose-white-flowers-red-roses-50582.jpeg',
  'https://images.pexels.com/photos/66474/nature-park-green-natural-beauty-66474.jpeg',
  'https://images.pexels.com/photos/56866/garden-rose-red-pink-56866.jpeg',
  'https://images.pexels.com/photos/90209/pexels-photo-90209.jpeg',
  'https://images.pexels.com/photos/36764/marguerite-daisy-beauty-beauty-of-nature.jpg',
  'https://images.pexels.com/photos/30652/pexels-photo-30652.jpg',
  'https://images.pexels.com/photos/8698/flowers-plant-bloom-blossom.jpg',
]

const flowerNames = ['Белая роза', 'Итальянский сад', 'Розовая муза', 'Нежная орхидея', 'Солнечный ранункулюс', 'Флорентийский букет', 'Дикий цветок', 'Утро в саду', 'Лавандовый свет', 'Красный мак']
const categories = ['Монобукеты', 'Сборные букеты', 'Композиции', 'Подарки']

export const products = Array.from({ length: 120 }, (_, index) => {
  const base = baseProducts[index % baseProducts.length]
  return {
    ...base,
    id: `flower-${index + 1}`,
    name: flowerNames[index % flowerNames.length],
    category: categories[index % categories.length],
    price: 145 + ((index * 17) % 130),
    image: `${flowerImages[index % flowerImages.length]}?auto=format&fit=crop&w=700&q=85`,
    badge: index === 0 ? 'NEW' : index === 2 ? 'SALE' : undefined,
  }
})
