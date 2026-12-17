import { Link, NavLink, useNavigate } from 'react-router'
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'

function Header() {
  const { count, favourites } = useCart()
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/')
  }

  return (
    <header className="header">
      <h1 className="logo"><Link to="/" className="logo-link">CampusEats</Link></h1>
      <nav className="nav">
        {/* end: otherwise "/" would match every URL and always look active */}
        <NavLink to="/" end>Vendors</NavLink>
        <NavLink to="/favourites">Favourites ({favourites.length})</NavLink>
        <NavLink to="/orders">Orders</NavLink>
        <NavLink to="/cart">Cart <span className="badge">{count}</span></NavLink>
        {user ? (
          <>
            <span className="user-name">Hi, {user.displayName || user.email}</span>
            <button type="button" className="link" onClick={handleLogout}>Log out</button>
          </>
        ) : (
          <NavLink to="/login">Log in</NavLink>
        )}
      </nav>
    </header>
  )
}

export default Header