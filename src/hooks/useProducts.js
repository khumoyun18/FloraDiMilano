import { useEffect, useState } from 'react'
import axios from 'axios'
import { products as fallbackProducts } from '../data/products'
import fallbackImage from '../assets/flower.png'

import { productName, productDescription } from '../data/productCopy'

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
    return {
      ...product,
      id: product.id || `flower-${index + 1}`,
      name: productName(product, language),
      description: productDescription(product, language),
      price: product.price,
      categoryKey: product.categoryKey || categoryKeys[index % categoryKeys.length],
      image: product.image || fallbackImage,
    }
  })
}
