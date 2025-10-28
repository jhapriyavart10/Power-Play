import { memo } from 'react';
import RepositoryCard from './RepositoryCard';
import { Repository } from '../types';
import './RepositoryList.css';

interface RepositoryListProps {
  repositories: Repository[];
  loading: boolean;
  error: string | null;
  bookmarks: Set<number>;
  onToggleBookmark: (id: number, repository?: Repository) => void;
  showBookmarkedOnly: boolean;
  hasSearchQuery: boolean;
}

const RepositoryList = memo(
  ({
    repositories,
    loading,
    error,
    bookmarks,
    onToggleBookmark,
    showBookmarkedOnly,
    hasSearchQuery,
  }: RepositoryListProps) => {
    if (loading) {
      return (
        <div className="state-container">
          <div className="loader" />
          <p>Searching repositories...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="state-container error">
          <span className="error-icon">⚠️</span>
          <h3>Oops! Something went wrong</h3>
          <p>{error}</p>
        </div>
      );
    }

    if (!hasSearchQuery && !showBookmarkedOnly) {
      return (
        <div className="state-container empty">
          <span className="empty-icon">🔍</span>
          <h3>Start Searching</h3>
          <p>Enter a search term to find GitHub repositories</p>
        </div>
      );
    }

    if (repositories.length === 0) {
      return (
        <div className="state-container empty">
          <span className="empty-icon">
            {showBookmarkedOnly ? '⭐' : '😕'}
          </span>
          <h3>
            {showBookmarkedOnly
              ? 'No Bookmarked Repositories'
              : 'No Results Found'}
          </h3>
          <p>
            {showBookmarkedOnly
              ? 'Start bookmarking repositories to see them here'
              : 'Try a different search term'}
          </p>
        </div>
      );
    }

    return (
      <div className="repository-list">
        {repositories.map((repo) => (
          <RepositoryCard
            key={repo.id}
            repository={repo}
            isBookmarked={bookmarks.has(repo.id)}
            onToggleBookmark={onToggleBookmark}
          />
        ))}
      </div>
    );
  }
);

RepositoryList.displayName = 'RepositoryList';

export default RepositoryList;
