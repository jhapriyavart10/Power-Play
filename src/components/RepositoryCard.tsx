import { memo, useCallback } from 'react';
import { Repository } from '../types';
import './RepositoryCard.css';

interface RepositoryCardProps {
  repository: Repository;
  isBookmarked: boolean;
  onToggleBookmark: (id: number, repository?: Repository) => void;
}

const RepositoryCard = memo(
  ({ repository, isBookmarked, onToggleBookmark }: RepositoryCardProps) => {
    const handleBookmarkClick = useCallback(() => {
      onToggleBookmark(repository.id, repository);
    }, [repository, onToggleBookmark]);

    const formatStarCount = (count: number): string => {
      if (count >= 1000) {
        return `${(count / 1000).toFixed(1)}k`;
      }
      return count.toString();
    };

    return (
      <article className="repository-card">
        <div className="card-header">
          <img
            src={repository.owner.avatar_url}
            alt={`${repository.owner.login} avatar`}
            className="avatar"
            loading="lazy"
          />
          <div className="header-content">
            <a
              href={repository.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="repo-name"
              title={repository.full_name}
            >
              {repository.full_name}
            </a>
            <button
              onClick={handleBookmarkClick}
              className={`bookmark-button ${isBookmarked ? 'bookmarked' : ''}`}
              aria-label={
                isBookmarked ? `Remove ${repository.name} from bookmarks` : `Add ${repository.name} to bookmarks`
              }
              title={isBookmarked ? 'Remove bookmark' : 'Add bookmark'}
            >
              <span className="star-icon">{isBookmarked ? '★' : '☆'}</span>
              <span className="bookmark-text">
                {isBookmarked ? 'Bookmarked' : 'Bookmark'}
              </span>
            </button>
          </div>
        </div>

        <p
          className="description"
          title={repository.description || 'No description available'}
        >
          {repository.description || 'No description available'}
        </p>

        <div className="card-footer">
          <div className="metadata">
            {repository.language && (
              <span
                className="language"
                title={`Primary language: ${repository.language}`}
              >
                <span className="language-dot" aria-hidden="true" />
                {repository.language}
              </span>
            )}
            <span
              className="stars"
              title={`${repository.stargazers_count.toLocaleString()} stars`}
            >
              ⭐ {formatStarCount(repository.stargazers_count)}
            </span>
          </div>
        </div>
      </article>
    );
  }
);

RepositoryCard.displayName = 'RepositoryCard';

export default RepositoryCard;
