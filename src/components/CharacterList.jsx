import CharacterCard from './CharacterCard.jsx'

function CharacterList({ characters, favorites, blocked, onToggleFavorite, onToggleBlock }) {
  if (characters.length === 0) {
    return <p className="empty-message">No se encontraron personajes con ese criterio.</p>
  }

  return (
    <div className="card-grid">
      {characters.map((character) => (
        <CharacterCard
          key={character.id}
          character={character}
          isFavorite={favorites.includes(character.id)}
          isBlocked={blocked.includes(character.id)}
          onToggleFavorite={onToggleFavorite}
          onToggleBlock={onToggleBlock}
        />
      ))}
    </div>
  )
}

export default CharacterList
