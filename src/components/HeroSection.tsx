import { memo } from 'react';
import './HeroSection.css';

interface HeroSectionProps {
  onSuggestionClick: (suggestion: string) => void;
}

const suggestions = [
  { term: 'react', icon: '⚛️', description: 'A JavaScript library for building user interfaces' },
  { term: 'typescript', icon: '📘', description: 'JavaScript with syntax for types' },
  { term: 'vue', icon: '💚', description: 'The progressive JavaScript framework' },
  { term: 'nodejs', icon: '🟢', description: 'JavaScript runtime built on Chrome V8 engine' },
  { term: 'python', icon: '🐍', description: 'High-level programming language' },
  { term: 'docker', icon: '🐳', description: 'Platform for containerized applications' },
];

const HeroSection = memo(({ onSuggestionClick }: HeroSectionProps) => {
  return (
    <div className="hero-section">
      <div className="hero-content">
        <h2 className="hero-title">Repository Search Dashboard</h2>
        <p className="hero-description">
          Search and discover open source projects from GitHub's extensive repository catalog. 
          Use the search bar above to find projects by name, topic, or technology stack. 
          Bookmark your favorite repositories for quick access later.
        </p>

        <div className="suggestions-section">
          <h3 className="suggestions-title">Browse by Technology</h3>
          <p className="suggestions-subtitle">Select a technology to view related repositories</p>
          
          <div className="suggestions-grid">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion.term}
                className="suggestion-card"
                onClick={() => onSuggestionClick(suggestion.term)}
              >
                <span className="suggestion-icon">{suggestion.icon}</span>
                <div className="suggestion-content">
                  <span className="suggestion-term">{suggestion.term}</span>
                  <span className="suggestion-description">{suggestion.description}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="hero-features">
          <div className="feature">
            <span className="feature-icon">🔍</span>
            <h4>Search & Filter</h4>
            <p>Search repositories with real-time results and advanced filtering options</p>
          </div>
          <div className="feature">
            <span className="feature-icon">⭐</span>
            <h4>Bookmark Management</h4>
            <p>Save and organize your favorite repositories for easy access</p>
          </div>
          <div className="feature">
            <span className="feature-icon">💾</span>
            <h4>Persistent Storage</h4>
            <p>Your bookmarks are automatically saved and available offline</p>
          </div>
        </div>
      </div>
    </div>
  );
});

HeroSection.displayName = 'HeroSection';

export default HeroSection;
