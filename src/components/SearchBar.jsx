function SearchBar({
  query,
  onQueryChange,
}) {
  return (
    <input
      type="text"
      placeholder="Search for a country..."
      value={query}
      onChange={(e) =>
        onQueryChange(e.target.value)
      }
      className="search-input"
    />
  )
}

export default SearchBar