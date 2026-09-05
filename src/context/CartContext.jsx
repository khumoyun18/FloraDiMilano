import { useEffect, useMemo, useState } from 'react'
import { CartContext } from './CartStore'

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('flora-cart')) || []
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem('flora-cart', JSON.stringify(items))
  }, [items])

  const addToCart = (product) => {
    setItems((current) => {
      const found = current.find((item) => item.id === product.id)
      if (found) return current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      return [...current, { ...product, quantity: 1 }]
    })
  }

  const changeQuantity = (id, amount) => {
    setItems((current) => current.flatMap((item) => {
      if (item.id !== id) return [item]
      const quantity = item.quantity + amount
      return quantity > 0 ? [{ ...item, quantity }] : []
    }))
  }

  const removeFromCart = (id) => setItems((current) => current.filter((item) => item.id !== id))
  const clearCart = () => setItems([])
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const value = useMemo(() => ({ items, addToCart, changeQuantity, removeFromCart, clearCart, itemCount, total }), [items, itemCount, total])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

