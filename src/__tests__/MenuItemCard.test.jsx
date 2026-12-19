import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import MenuItemCard from '../components/MenuItemCard.jsx'
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'

vi.mock('../hooks/useCart.js', () => ({ useCart: vi.fn() }))
vi.mock('../hooks/useAuth.js', () => ({ useAuth: vi.fn() }))

const item = { id: 'x1', name: 'Nasi Lemak Ayam', description: 'Coconut rice', price: 7.5, category: 'Rice', available: true }
const addToCart = vi.fn()

function renderCard(props) {
  return render(<MemoryRouter><MenuItemCard item={{ ...item, ...props }} /></MemoryRouter>)
}

describe('MenuItemCard', () => {
  beforeEach(() => {
    addToCart.mockClear()
    useCart.mockReturnValue({ addToCart, favourites: [], toggleFavourite: vi.fn() })
    useAuth.mockReturnValue({ user: { uid: 'u1' } })
  })

  it('shows the name and the price with two decimals', () => {
    renderCard()
    expect(screen.getByText('Nasi Lemak Ayam')).toBeInTheDocument()
    expect(screen.getByText('RM 7.50')).toBeInTheDocument()
  })

  it('adds the item to the cart when Add to cart is clicked', async () => {
    renderCard()
    await userEvent.click(screen.getByRole('button', { name: 'Add to cart' }))
    expect(addToCart).toHaveBeenCalledWith(expect.objectContaining({ id: 'x1' }))
  })

  it('disables the button when the item is sold out', () => {
    renderCard({ available: false })
    expect(screen.getByRole('button', { name: 'Sold out' })).toBeDisabled()
  })
})