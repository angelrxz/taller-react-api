function FavoritesPanel({ favoriteCharacters, onRemove }) {
  return (
    <aside className="sidebar">
      <h2 className="sidebar__title">Favoritos ({favoriteCharacters.length})</h2>
      {favoriteCharacters.length === 0 ? (
        <p className="sidebar__empty">Aun no tienes favoritos. Toca la estrella de un personaje para agregarlo.</p>
      ) : (
        <ul className="sidebar__list">
          {favoriteCharacters.map((character) => (
            <li key={character.id} className="sidebar__item">
              <img src={character.image} alt={character.name} className="sidebar__thumb" />
              <span className="sidebar__name">{character.name}</span>
              <button
                type="button"
                className="icon-btn"
                onClick={() => onRemove(character.id)}
                title="Quitar de favoritos"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  )
}

export default FavoritesPanel
