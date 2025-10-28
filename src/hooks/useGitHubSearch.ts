import { useState, useEffect } from 'react';
import { Repository, GitHubSearchResponse } from '../types';

const GITHUB_API_URL = 'https://api.github.com/search/repositories';
const RESULTS_PER_PAGE = 30;

export function useGitHubSearch(query: string) {
  const [repositories, setRepositories] = useState<Repository[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!query.trim()) {
      setRepositories([]);
      setError(null);
      return;
    }

    const abortController = new AbortController();
    let isStale = false;

    const searchRepositories = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `${GITHUB_API_URL}?q=${encodeURIComponent(query)}&per_page=${RESULTS_PER_PAGE}&sort=stars&order=desc`,
          {
            signal: abortController.signal,
            headers: {
              Accept: 'application/vnd.github.v3+json',
            },
          }
        );

        if (!response.ok) {
          if (response.status === 403) {
            throw new Error('GitHub API rate limit exceeded. Please try again in a few minutes.');
          }
          if (response.status === 422) {
            throw new Error('Invalid search query. Please try different keywords.');
          }
          throw new Error(`Search failed: ${response.statusText}`);
        }

        const data: GitHubSearchResponse = await response.json();
        
        if (!isStale) {
          setRepositories(data.items);
        }
      } catch (err) {
        if (err instanceof Error) {
          if (err.name !== 'AbortError' && !isStale) {
            setError(err.message);
            setRepositories([]);
          }
        } else {
          setError('An unexpected error occurred. Please try again.');
        }
      } finally {
        if (!isStale) {
          setLoading(false);
        }
      }
    };

    searchRepositories();

    return () => {
      isStale = true;
      abortController.abort();
    };
  }, [query]);

  return { repositories, loading, error };
}
