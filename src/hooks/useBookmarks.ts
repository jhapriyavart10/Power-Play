import { useState, useEffect, useCallback } from 'react';
import { Repository } from '../types';

const STORAGE_KEY = 'github-repo-bookmarks';
const STORAGE_DATA_KEY = 'github-repo-bookmarks-data';

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<Set<number>>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? new Set(JSON.parse(stored)) : new Set();
    } catch {
      console.warn('Failed to load bookmarks from localStorage');
      return new Set();
    }
  });

  const [bookmarkedRepos, setBookmarkedRepos] = useState<Map<number, Repository>>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_DATA_KEY);
      if (stored) {
        const repos = JSON.parse(stored) as Repository[];
        return new Map(repos.map(repo => [repo.id, repo]));
      }
    } catch {
      console.warn('Failed to load bookmarked repositories from localStorage');
      return new Map();
    }
    return new Map();
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(bookmarks)));
      localStorage.setItem(STORAGE_DATA_KEY, JSON.stringify(Array.from(bookmarkedRepos.values())));
    } catch (error) {
      console.error('Failed to save bookmarks:', error);
      // TODO: Show user-friendly error notification
    }
  }, [bookmarks, bookmarkedRepos]);

  const toggleBookmark = useCallback((id: number, repository?: Repository) => {
    setBookmarks((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        setBookmarkedRepos((prevRepos) => {
          const nextRepos = new Map(prevRepos);
          nextRepos.delete(id);
          return nextRepos;
        });
      } else {
        next.add(id);
        if (repository) {
          setBookmarkedRepos((prevRepos) => {
            const nextRepos = new Map(prevRepos);
            nextRepos.set(id, repository);
            return nextRepos;
          });
        }
      }
      return next;
    });
  }, []);

  const clearAllBookmarks = useCallback(() => {
    setBookmarks(new Set());
    setBookmarkedRepos(new Map());
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(STORAGE_DATA_KEY);
    } catch (error) {
      console.error('Failed to clear bookmarks:', error);
    }
  }, []);

  return { bookmarks, toggleBookmark, clearAllBookmarks };
}
