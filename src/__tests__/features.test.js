import { describe, it, expect } from 'vitest'
import { toggleFavourite } from '../features.js'

describe('toggleFavourite', () => {
  it('adds an item that is not a favourite yet', () => {
    expect(toggleFavourite(['a'], 'b')).toEqual(['a', 'b'])
  })

  it('removes an item that already is a favourite', () => {
    expect(toggleFavourite(['a', 'b'], 'a')).toEqual(['b'])
  })

  it('toggling twice gives the original list, and the input is not changed', () => {
    const original = ['a']
    const result = toggleFavourite(toggleFavourite(original, 'b'), 'b')
    expect(result).toEqual(['a'])
    expect(original).toEqual(['a'])
  })
})