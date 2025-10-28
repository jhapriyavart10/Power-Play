import { memo } from 'react';
import './FilterToggle.css';

interface FilterToggleProps {
  showBookmarkedOnly: boolean;
  onToggle: () => void;
  bookmarkCount: number;
  disabled?: boolean;
}

const FilterToggle = memo(
  ({ showBookmarkedOnly, onToggle, bookmarkCount, disabled = false }: FilterToggleProps) => {
    return (
      <div className="filter-toggle">
        <button
          onClick={onToggle}
          className={`toggle-button ${showBookmarkedOnly ? 'active' : ''} ${disabled ? 'disabled' : ''}`}
          aria-pressed={showBookmarkedOnly}
          disabled={disabled}
          title={disabled ? 'No bookmarks yet' : showBookmarkedOnly ? 'Show all repositories' : 'Show bookmarked only'}
        >
          <span className="toggle-icon">
            {showBookmarkedOnly ? '⭐' : '☆'}
          </span>
          <span className="toggle-text">
            {showBookmarkedOnly ? 'Show All' : 'Bookmarked'}
          </span>
          {bookmarkCount > 0 && (
            <span className="bookmark-count">{bookmarkCount}</span>
          )}
        </button>
      </div>
    );
  }
);

FilterToggle.displayName = 'FilterToggle';

export default FilterToggle;
