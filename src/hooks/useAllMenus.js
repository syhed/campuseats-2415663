import { useEffect, useState } from 'react'
import { subscribeToMenu } from '../services/vendors.js'

// Live menus for a list of vendors: { vendorId: [items] }.
// One listener per vendor, all stopped in ONE cleanup.
export function useAllMenus(vendors) {
  const [menus, setMenus] = useState({})

  useEffect(() => {
    const stops = vendors.map((v) =>
      subscribeToMenu(
        v.id,
        (items) => setMenus((prev) => ({ ...prev, [v.id]: items })),
        (err) => console.error('menu:', err.message),
      ),
    )
    return () => stops.forEach((stop) => stop())
  }, [vendors])

  return menus
}