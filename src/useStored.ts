import { useEffect, useState } from 'react'

/** State saved in this browser. Falls back to in-memory state when storage is blocked or full. */
export function useStored<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved === null ? initial : (JSON.parse(saved) as T)
    } catch {
      return initial
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage unavailable (private browsing or quota): keep working for this visit.
    }
  }, [key, value])

  return [value, setValue] as const
}
