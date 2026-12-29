import { useEffect, useState } from 'react'
import axios from 'axios'
import { products as fallbackProducts } from '../data/products'
import fallbackImage from '../assets/flower.png'

import { productName, productDescription } from '../data/productCopy'

const categoryKeys = ['mono', 'mixed', 'composition', 'gifts']

export const useProducts = (language = 'ru') => {
  const [products, setProducts] = useState(null)

  useEffect(() => {
    let active = true

    const controller = new AbortController()
    axios.get('/api/products.json', { signal: controller.signal, timeout: 8000 })
      .then(({ data }) => {
        if (active) setProducts(Array.isArray(data) ? data : fallbackProducts)
      })
      .catch(() => {
        if (active) setProducts(fallbackProducts)
      })

    return () => {
      active = false
      controller.abort()
    }
  }, [])

  return products?.map((product, index) => {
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
