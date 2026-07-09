import { useMemo } from 'react'
import './App.css'
import { useFetch } from './hooks/useFetch.js'
import CharacterList from './components/CharacterList.jsx'
import LoadingSpinner from './components/LoadingSpinner.jsx'
import ErrorMessage from './components/ErrorMessage.jsx'

const API_URL = 'https://rickandmortyapi.com/api/character'

function App() {
  const { data: characters, loading, error } = useFetch(API_URL, 3)

  // Favoritos y bloqueados se implementan en los siguientes commits.
  const favorites = useMemo(() => [], [])
  const blocked = useMemo(() => [], [])

  function handleToggleFavorite() {}
  function handleToggleBlock() {}

  return (
    <div className="app">
      <header className="app-header">
        <h1>Explorador Rick and Morty</h1>
        <p className="subtitle">Busca personajes, marca favoritos y bloquea los que no quieras ver</p>
      </header>

      <main className="app-main">
        {loading && <LoadingSpinner />}
        {!loading && error && <ErrorMessage message={error} />}
        {!loading && !error && (
          <CharacterList
            characters={characters}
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
