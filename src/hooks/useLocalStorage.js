import { useEffect, useState } from 'react'

function read(key, initialValue) {
  try {
    const saved = localStorage.getItem(key)
    return saved !== null ? JSON.parse(saved) : initialValue
  } catch {
    return initialValue
  }
}

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => read(key, initialValue))
  const [prevKey, setPrevKey] = useState(key)

  // The key changed (another user logged in): load that key's data
  if (key !== prevKey) {
    setPrevKey(key)
    setValue(read(key, initialValue))
  }

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // storage full or disabled: keep working in memory only
    }
  }, [key, value])

  return [value, setValue]
}