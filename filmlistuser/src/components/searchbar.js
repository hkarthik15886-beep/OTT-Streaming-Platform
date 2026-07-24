import "../styles/searchbar.css";

function SearchBar() {
  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="🔍 Search Movies..."
        className="search-input"
      />

      <button className="search-btn">
        Search
      </button>
    </div>
  );
}

export default SearchBar;