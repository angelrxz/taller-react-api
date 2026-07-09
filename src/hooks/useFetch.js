import { useEffect, useState } from 'react'

/**
 * Hook reutilizable para consultar la API de Rick and Morty.
 * Trae varias paginas de personajes y expone el estado de carga/error,
 * tal como pide el taller (indicador de carga + mensaje de error claro).
 */
export function useFetch(baseUrl, pages = 3) {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false

    async function fetchData() {
      setLoading(true)
      setError(null)
      try {
        const urls = Array.from({ length: pages }, (_, i) => `${baseUrl}?page=${i + 1}`)
        const responses = await Promise.all(urls.map((url) => fetch(url)))

        for (const res of responses) {
          if (!res.ok) {
            throw new Error(`La API respondio con un error (${res.status})`)
          }
        }

        const jsons = await Promise.all(responses.map((res) => res.json()))
        const items = jsons.flatMap((json) => json.results ?? [])

        if (!cancelled) {
          setData(items)
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Ocurrio un error al cargar los datos desde la API')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    fetchData()

    return () => {
      cancelled = true
    }
  }, [baseUrl, pages])

  return { data, loading, error }
}
