function CharacterCard({ character, isFavorite, isBlocked, onToggleFavorite, onToggleBlock }) {
  return (
    <article className={`card ${isBlocked ? 'card--blocked' : ''}`}>
      <img src={character.image} alt={character.name} className="card__image" />
      <div className="card__body">
        <h3 className="card__title">{character.name}</h3>
        <p className="card__meta">{character.species} · {character.status}</p>
      </div>
      <div className="card__actions">
        <button
          type="button"
          className={`icon-btn ${isFavorite ? 'icon-btn--active' : ''}`}
          onClick={() => onToggleFavorite(character.id)}
          aria-pressed={isFavorite}
          title={isFavorite ? 'Quitar de favoritos' : 'Marcar como favorito'}
        >
          {isFavorite ? '★' : '☆'}
        </button>
        <button
          type="button"
          className={`icon-btn ${isBlocked ? 'icon-btn--active' : ''}`}
          onClick={() => onToggleBlock(character.id)}
          aria-pressed={isBlocked}
          title={isBlocked ? 'Desbloquear' : 'Bloquear'}
        >
          {isBlocked ? '🔓' : '🔒'}
        </button>
      </div>
    </article>
  )
}

export default CharacterCard
