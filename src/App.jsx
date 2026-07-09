import { useMemo, useState } from 'react'
import './App.css'
import { useFetch } from './hooks/useFetch.js'
import SearchBar from './components/SearchBar.jsx'
import CharacterList from './components/CharacterList.jsx'
import LoadingSpinner from './components/LoadingSpinner.jsx'
import ErrorMessage from './components/ErrorMessage.jsx'

const API_URL = 'https://rickandmortyapi.com/api/character'

function App() {
  const { data: characters, loading, error } = useFetch(API_URL, 3)
  const [searchTerm, setSearchTerm] = useState('')

  // Favoritos y bloqueados se implementan en los siguientes commits.
  const favorites = useMemo(() => [], [])
  const blocked = useMemo(() => [], [])

  function handleToggleFavorite() {}
  function handleToggleBlock() {}

  const visibleCharacters = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    return characters.filter((character) => character.name.toLowerCase().includes(term))
  }, [characters, searchTerm])

  return (
    <div className="app">
      <header className="app-header">
        <h1>Explorador Rick and Morty</h1>
        <p className="subtitle">Busca personajes, marca favoritos y bloquea los que no quieras ver</p>
      </header>

      <main className="app-main">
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

      <footer className="app-footer">
        <p>Integrante: Miguel Cabrera Diaz</p>
      </footer>
    </div>
  )
}

export default App
