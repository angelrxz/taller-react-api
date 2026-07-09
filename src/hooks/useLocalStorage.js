import { useEffect, useState } from 'react'

/**
 * Hook reutilizable que sincroniza un estado de React con localStorage,
 * para que favoritos y bloqueados no se pierdan al recargar la pagina.
 */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key)
      return stored ? JSON.parse(stored) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // localStorage no disponible (modo privado, cuota excedida, etc.)
    }
  }, [key, value])

  return [value, setValue]
}
