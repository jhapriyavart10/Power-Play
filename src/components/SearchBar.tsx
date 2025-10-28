import { memo, ChangeEvent } from 'react';
import './SearchBar.css';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onClear?: () => void;
}

const SearchBar = memo(({ value, onChange, onClear }: SearchBarProps) => {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  const handleClear = () => {
    if (onClear) {
      onClear();
    }
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search repositories... (e.g., react, typescript, vue)"
        value={value}
        onChange={handleChange}
        className="search-input"
        aria-label="Search GitHub repositories"
        autoComplete="off"
      />
      {value && (
        <button
          onClick={handleClear}
          className="clear-button"
          aria-label="Clear search"
          title="Clear search"
        >
          ✕
        </button>
      )}
      <span className="search-icon" aria-hidden="true">🔍</span>
    </div>
  );
});

SearchBar.displayName = 'SearchBar';

export default SearchBar;
