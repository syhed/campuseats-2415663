import { useEffect, useState } from 'react'
import { CartContext } from './cart-context.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import {useAuth} from '../hooks/useAuth.js'
import { subscribeToFavourites, addFavourite, removeFavourite } from '../services/favourites.js'

export function CartProvider({ children }) {
  const { user } = useAuth()
  const [cart, setCart] = useLocalStorage('campuseats-cart', []) // lines of { item, qty }
  const [favourites, setFavourites] = useState([])

// Live listener: re-subscribes when the user changes (login / logout).
useEffect(() => {
  if (!user) {
    setFavourites([])
    return
  }
  return subscribeToFavourites(
    user.uid,
    setFavourites,
    (err) => console.error('favourites:', err.message),
  )
}, [user])
  const count = cart.reduce((sum, line) => sum + line.qty, 0)
  const total = cart.reduce((sum, line) => sum + line.item.price * line.qty, 0)

  function addToCart(item) {
    setCart((prev) => {
      const exists = prev.some((line) => line.item.id === item.id)
      if (exists) {
        return prev.map((line) =>
          line.item.id === item.id ? { ...line, qty: line.qty + 1 } : line
        )
      }
      return [...prev, { item, qty: 1 }]
    })
  }

  function changeQty(itemId, delta) {
    setCart((prev) =>
      prev
        .map((line) => (line.item.id === itemId ? { ...line, qty: line.qty + delta } : line))
        .filter((line) => line.qty > 0)
    )
  }

  function removeFromCart(itemId) {
    setCart((prev) => prev.filter((line) => line.item.id !== itemId))
  }

  function toggleFavourite(itemId) {
  if (!user) return
  return favourites.includes(itemId)
    ? removeFavourite(user.uid, itemId)
    : addFavourite(user.uid, itemId)
  }

  function clearCart() { 
    setCart([]) 
  }

  const value = {
    cart, count, total,
    addToCart, changeQty, removeFromCart, clearCart,
    favourites, toggleFavourite,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
