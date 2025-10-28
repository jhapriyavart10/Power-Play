import { useState, useCallback, useMemo, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import RepositoryList from './components/RepositoryList';
import FilterToggle from './components/FilterToggle';
import HeroSection from './components/HeroSection';
import { useDebounce } from './hooks/useDebounce';
import { useBookmarks } from './hooks/useBookmarks';
import { useGitHubSearch } from './hooks/useGitHubSearch';
import { Repository } from './types';
import './App.css';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showBookmarkedOnly, setShowBookmarkedOnly] = useState(false);
  const debouncedQuery = useDebounce(searchQuery, 300);
  
  const { bookmarks, toggleBookmark, clearAllBookmarks } = useBookmarks();
  const { repositories, loading, error } = useGitHubSearch(debouncedQuery);
  const [allBookmarkedRepos, setAllBookmarkedRepos] = useState<Repository[]>([]);

  // Load bookmarked repositories from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('github-repo-bookmarks-data');
      if (stored) {
        const repos = JSON.parse(stored) as Repository[];
        setAllBookmarkedRepos(repos);
      }
    } catch (error) {
      console.error('Failed to load bookmarked repositories:', error);
    }
  }, [bookmarks]);

  const handleSearchChange = useCallback((query: string) => {
    setSearchQuery(query);
    // Reset bookmarked filter when starting new search
    if (query.trim() && showBookmarkedOnly) {
      setShowBookmarkedOnly(false);
    }
  }, [showBookmarkedOnly]);

  const handleFilterToggle = useCallback(() => {
    setShowBookmarkedOnly((prev) => !prev);
  }, []);

  const handleSuggestionClick = useCallback((suggestion: string) => {
    setSearchQuery(suggestion);
    setShowBookmarkedOnly(false);
  }, []);

  const handleClearSearch = useCallback(() => {
    setSearchQuery('');
    setShowBookmarkedOnly(false);
  }, []);

  const filteredRepositories = useMemo(() => {
    if (showBookmarkedOnly) {
      // Show all bookmarked repositories
      let bookmarkedRepos = allBookmarkedRepos;
      
      // If there's a search query, filter bookmarked repos by the query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        bookmarkedRepos = bookmarkedRepos.filter((repo) => 
          repo.name.toLowerCase().includes(query) ||
          repo.full_name.toLowerCase().includes(query) ||
          repo.description?.toLowerCase().includes(query) ||
          repo.language?.toLowerCase().includes(query)
        );
      }
      
      return bookmarkedRepos;
    }
    
    // Normal search results
    return repositories;
  }, [showBookmarkedOnly, allBookmarkedRepos, repositories, searchQuery]);

  const showHero = !searchQuery.trim() && !showBookmarkedOnly;

  // Calculate bookmark count based on current view
  const currentBookmarkCount = useMemo(() => {
    if (showBookmarkedOnly) {
      // When showing bookmarked only, count filtered bookmarked repos
      return filteredRepositories.length;
    }
    if (showHero) {
      // On home page, show total bookmarks
      return bookmarks.size;
    }
    // When searching, show only bookmarks from current results
    return repositories.filter((repo) => bookmarks.has(repo.id)).length;
  }, [bookmarks, repositories, showHero, showBookmarkedOnly, filteredRepositories]);

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="logo-section">
            <span className="logo-icon">📚</span>
            <div className="logo-text">
              <h1 className="logo-title">GitVault</h1>
              <p className="logo-subtitle">Repository Archive</p>
            </div>
          </div>
          <nav className="header-nav">
            <button 
              onClick={handleClearSearch}
              className="nav-link"
              aria-label="Go to home"
            >
              Home
            </button>
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="nav-link"
              aria-label="Visit GitHub"
            >
              GitHub
            </a>
          </nav>
        </div>
      </header>

      <div className="app-container">
        <div className="controls">
          <SearchBar 
            value={searchQuery} 
            onChange={handleSearchChange}
            onClear={handleClearSearch}
          />
          <FilterToggle
            showBookmarkedOnly={showBookmarkedOnly}
            onToggle={handleFilterToggle}
            bookmarkCount={currentBookmarkCount}
            disabled={bookmarks.size === 0}
          />
        </div>

        {showHero && (
          <HeroSection 
            onSuggestionClick={handleSuggestionClick}
          />
        )}

        {!showHero && (
          <RepositoryList
            repositories={filteredRepositories}
            loading={loading && !showBookmarkedOnly}
            error={error}
            bookmarks={bookmarks}
            onToggleBookmark={toggleBookmark}
            showBookmarkedOnly={showBookmarkedOnly}
            hasSearchQuery={debouncedQuery.length > 0 || showBookmarkedOnly}
          />
        )}
      </div>

      <footer className="app-footer">
        <div className="footer-content">
          <p className="footer-text">
            <span className="footer-icon">✦</span>
            A modern GitHub repository explorer
            <span className="footer-icon">✦</span>
          </p>
          <p className="footer-year">Built with React & TypeScript • Est. 2025</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
