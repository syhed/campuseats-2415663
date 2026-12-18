import { Link } from 'react-router'
import { useVendors } from '../hooks/useVendors.js'
import { useAllMenus } from '../hooks/useAllMenus.js'
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'
import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

function FavouritePage() {
  const { vendors, loading, error, reload } = useVendors()
  const menus = useAllMenus(vendors)
  const { favourites } = useCart()
  const { user } = useAuth()

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={reload} />

  if (!user) {
    return (
      <p className="muted">
        <Link to="/login">Log in</Link> to save favourites.
      </p>
    )
  }

  const groups = vendors
    .map((vendor) => ({
      vendor,
      items: (menus[vendor.id] ?? [])
        .filter((i) => favourites.includes(i.id))
        .map((i) => ({ ...i, vendorName: vendor.name })),
    }))
    .filter((g) => g.items.length > 0)

  return (
    <section>
      <h2 className="section-title">Your favourites</h2>
      {groups.length === 0 ? (
        <p className="muted">
          No favourites yet. Tap the heart on a dish in a <Link to="/">vendor’s menu</Link>.
        </p>
      ) : (
        groups.map(({ vendor, items }) => (
          <div key={vendor.id}>
            <h3><Link to={`/vendor/${vendor.id}`}>{vendor.name}</Link></h3>
            <MenuList items={items} />
          </div>
        ))
      )}
    </section>
  )
}

export default FavouritePage