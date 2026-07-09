function SearchBar({ value, onChange }) {
  return (
    <div className="search-bar">
      <input
        type="search"
        className="search-bar__input"
        placeholder="Buscar personaje por nombre..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label="Buscar personaje"
      />
    </div>
  )
}

export default SearchBar
