function Stats({ total, favoritesCount, blockedCount }) {
  return (
    <div className="stats">
      <div className="stats__item">
        <span className="stats__value">{total}</span>
        <span className="stats__label">Totales</span>
      </div>
      <div className="stats__item">
        <span className="stats__value">{favoritesCount}</span>
        <span className="stats__label">Favoritos</span>
      </div>
      <div className="stats__item">
        <span className="stats__value">{blockedCount}</span>
        <span className="stats__label">Bloqueados</span>
      </div>
    </div>
  )
}

export default Stats
