import { useMemo, useState } from 'react'
import './App.css'
import { useFetch } from './hooks/useFetch.js'
import { useLocalStorage } from './hooks/useLocalStorage.js'
import SearchBar from './components/SearchBar.jsx'
import CharacterList from './components/CharacterList.jsx'
import FavoritesPanel from './components/FavoritesPanel.jsx'
import BlockedPanel from './components/BlockedPanel.jsx'
import LoadingSpinner from './components/LoadingSpinner.jsx'
import ErrorMessage from './components/ErrorMessage.jsx'
import Stats from './components/Stats.jsx'

const API_URL = 'https://rickandmortyapi.com/api/character'

function App() {
  const { data: characters, loading, error } = useFetch(API_URL, 3)
  const [searchTerm, setSearchTerm] = useState('')
  const [favorites, setFavorites] = useLocalStorage('rm-favorites', [])
  const [blocked, setBlocked] = useLocalStorage('rm-blocked', [])

  function handleToggleFavorite(id) {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]))
  }

  function handleToggleBlock(id) {
    setBlocked((prev) => {
      const isBlocked = prev.includes(id)
      return isBlocked ? prev.filter((blockedId) => blockedId !== id) : [...prev, id]
    })

    // Si el elemento estaba en favoritos y se bloquea, se retira automaticamente.
    setFavorites((prev) => (blocked.includes(id) ? prev : prev.filter((favId) => favId !== id)))
  }

  const visibleCharacters = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    return characters
      .filter((character) => !blocked.includes(character.id))
      .filter((character) => character.name.toLowerCase().includes(term))
  }, [characters, searchTerm, blocked])

  const favoriteCharacters = useMemo(
    () => characters.filter((character) => favorites.includes(character.id)),
    [characters, favorites],
  )

  const blockedCharacters = useMemo(
    () => characters.filter((character) => blocked.includes(character.id)),
    [characters, blocked],
  )

  return (
    <div className="app">
      <header className="app-header">
        <h1>Explorador Rick and Morty</h1>
        <p className="subtitle">Busca personajes, marca favoritos y bloquea los que no quieras ver</p>
      </header>

      <div className="app-body">
        <main className="app-main">
          <Stats total={characters.length} favoritesCount={favorites.length} blockedCount={blocked.length} />
          <SearchBar value={searchTerm} onChange={setSearchTerm} />

          {loading && <LoadingSpinner />}
          {!loading && error && <ErrorMessage message={error} />}
          {!loading && !error && (
            <CharacterList
              characters={visibleCharacters}
              favorites={favorites}
              blocked={blocked}
              onToggleFavorite={handleToggleFavorite}
              onToggleBlock={handleToggleBlock}
            />
          )}
        </main>

        <div className="sidebar-stack">
          <FavoritesPanel favoriteCharacters={favoriteCharacters} onRemove={handleToggleFavorite} />
          <BlockedPanel blockedCharacters={blockedCharacters} onUnblock={handleToggleBlock} />
        </div>
      </div>

      <footer className="app-footer">
        <p>Integrante: Miguel Cabrera Diaz</p>
      </footer>
    </div>
  )
}

export default App
