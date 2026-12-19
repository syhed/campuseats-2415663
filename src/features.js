// Toggle a favourite in a list of item ids. Never changes the original array.
export function toggleFavourite(ids, itemId) {
  return ids.includes(itemId) ? ids.filter((id) => id !== itemId) : [...ids, itemId]
}