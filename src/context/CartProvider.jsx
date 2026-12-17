import { CartContext } from './cart-context.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import {useAuth} from '../hooks/useAuth.js'

export function CartProvider({ children }) {
  const { user } = useAuth()
  const [cart, setCart] = useLocalStorage('campuseats-cart', []) // lines of { item, qty }
  const [orders, setOrders] = useLocalStorage('campuseats-orders', [])
  const [favourites, setFavourites] = useLocalStorage(
    user ? `ce-favs-${user.uid}` : 'ce-favs-guest', []
  )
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

  function placeOrder(details) {
    const order = {
      id: Date.now(),
      ...details,
      items: cart,
      total,
      placedAt: new Date().toISOString(),
    }
    setOrders((prev) => [order, ...prev]) // newest first
    setCart([])
    return order
  }

  function toggleFavourite(itemId) {
    setFavourites((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
    )
  }

  const value = {
    cart, orders, count, total,
    addToCart, changeQty, removeFromCart, placeOrder,
    favourites, toggleFavourite,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
