function BlockedPanel({ blockedCharacters, onUnblock }) {
  return (
    <aside className="sidebar">
      <h2 className="sidebar__title">Bloqueados ({blockedCharacters.length})</h2>
      {blockedCharacters.length === 0 ? (
        <p className="sidebar__empty">No hay personajes bloqueados.</p>
      ) : (
        <ul className="sidebar__list">
          {blockedCharacters.map((character) => (
            <li key={character.id} className="sidebar__item">
              <img src={character.image} alt={character.name} className="sidebar__thumb" />
              <span className="sidebar__name">{character.name}</span>
              <button
                type="button"
                className="icon-btn"
                onClick={() => onUnblock(character.id)}
                title="Desbloquear"
              >
                🔓
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  )
}

export default BlockedPanel
