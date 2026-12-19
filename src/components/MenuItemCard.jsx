import { memo } from 'react'
import { useCart } from '../hooks/useCart.js'
import { Link } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'

function MenuItemCard({ item }) {
  const { user } = useAuth()
  const { addToCart, favourites, toggleFavourite } = useCart()
  const isFavourite = favourites.includes(item.id)

  return (
    <article className="card menu-card">
      {user ? (
        <button
          type="button"
          className={isFavourite ? 'fav-btn active' : 'fav-btn'}
          onClick={() => toggleFavourite(item.id)}
          aria-pressed={isFavourite}
          aria-label={isFavourite ? `Remove ${item.name} from favourites` : `Add ${item.name} to favourites`}
        >
          {isFavourite ? '♥' : '♡'}
        </button>
      ) : (
        <Link to="/login" className="muted">Log in to save favourites</Link>
      )}
      <div className="thumb" aria-hidden="true">{item.name.charAt(0)}</div>
      <p className="tag">{item.category}</p>
      <h3>{item.name}</h3>
      <p className="muted">{item.description}</p>
      <p className="price">RM {item.price.toFixed(2)}</p>
      <button className="btn" disabled={!item.available} onClick={() => addToCart(item)}>
        {item.available ? 'Add to cart' : 'Sold out'}
      </button>
    </article>
  )
}

export default memo(MenuItemCard)
