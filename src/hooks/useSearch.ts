import { useState } from 'react'
import { normalizeSearch } from '../utils/normalizeSearch'

export function useSearch<K extends string, T extends Record<K, string>>(
  items: T[],
  key: K,
) {
  const [findItems, setFindItems] = useState<T[]>(items)

  function search(term: string) {
    const filteredList = items.filter((option) => {
      return normalizeSearch(option[key]).includes(normalizeSearch(term))
    })
    setFindItems(filteredList)
  }
  return { findItems, search }
}
