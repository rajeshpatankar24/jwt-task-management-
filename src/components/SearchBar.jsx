import { useState } from 'react';

const SearchBar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(searchTerm);
  };

  const handleClear = () => {
    setSearchTerm('');
    onSearch('');
  };

  return (
    <div className="search-bar">
      <form onSubmit={handleSubmit}>
        <div className="search-input-group">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search tasks by title or description (supports regex)..."
            className="search-input"
          />
          <button type="submit" className="search-btn">
            🔍
          </button>
          {searchTerm && (
            <button type="button" onClick={handleClear} className="clear-btn">
              ✕
            </button>
          )}
        </div>
      </form>
      <div className="search-help">
        <small>
          Tip: Use regex patterns like "urgent|important" or "^Task" for advanced search
        </small>
      </div>
    </div>
  );
};

export default SearchBar;