import { useState, useEffect, useCallback } from 'react';
import { newsApi } from '../api/newsApi';
import { NewsArticle, NewsApiParams } from '../types/newsTypes';

interface UseNewsReturn {
  articles: NewsArticle[];
  loading: boolean;
  error: string | null;
  totalResults: number;
  currentPage: number;
  hasMorePages: boolean;
  fetchTopHeadlines: (params?: NewsApiParams) => Promise<void>;
  fetchByCategory: (category: string) => Promise<void>;
  fetchByCountry: (country: string) => Promise<void>;
  searchArticles: (query: string) => Promise<void>;
  loadMoreArticles: () => Promise<void>;
  refresh: () => Promise<void>;
}

export const useNews = (): UseNewsReturn => {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [totalResults, setTotalResults] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [hasMorePages, setHasMorePages] = useState<boolean>(true);
  const [currentParams, setCurrentParams] = useState<NewsApiParams>({});

  const fetchTopHeadlines = useCallback(async (params: NewsApiParams = {}) => {
    try {
      setLoading(true);
      setError(null);

      const response = await newsApi.getTopHeadlines({
        ...params,
        page: 1,
        pageSize: 10,
      });

      setArticles(response.articles);
      setTotalResults(response.totalResults);
      setCurrentPage(1);
      setHasMorePages(response.articles.length < response.totalResults);
      setCurrentParams(params);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch news');
      setArticles([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadMoreArticles = useCallback(async () => {
    if (loading || !hasMorePages) return;

    try {
      setLoading(true);
      const nextPage = currentPage + 1;

      const response = await newsApi.getTopHeadlines({
        ...currentParams,
        page: nextPage,
        pageSize: 10,
      });

      if (response.articles.length > 0) {
        setArticles(prev => [...prev, ...response.articles]);
        setCurrentPage(nextPage);
        const totalLoaded = (nextPage - 1) * 10 + response.articles.length;
        setHasMorePages(totalLoaded < totalResults);
      } else {
        setHasMorePages(false);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to load more articles',
      );
    } finally {
      setLoading(false);
    }
  }, [loading, hasMorePages, currentPage, currentParams, totalResults]);

  const fetchByCategory = useCallback(
    async (category: string) => {
      await fetchTopHeadlines({ category });
    },
    [fetchTopHeadlines],
  );

  const fetchByCountry = useCallback(
    async (country: string) => {
      await fetchTopHeadlines({ country });
    },
    [fetchTopHeadlines],
  );

  const searchArticles = useCallback(async (query: string) => {
    try {
      setLoading(true);
      setError(null);

      const response = await newsApi.searchArticles(query, { pageSize: 10 });
      setArticles(response.articles);
      setTotalResults(response.totalResults);
      setCurrentPage(1);
      setHasMorePages(response.articles.length < response.totalResults);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to search articles',
      );
      setArticles([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const refresh = useCallback(async () => {
    if (Object.keys(currentParams).length > 0) {
      await fetchTopHeadlines(currentParams);
    } else {
      await fetchTopHeadlines();
    }
  }, [fetchTopHeadlines, currentParams]);

  useEffect(() => {
    fetchTopHeadlines();
  }, [fetchTopHeadlines]);

  return {
    articles,
    loading,
    error,
    totalResults,
    currentPage,
    hasMorePages,
    fetchTopHeadlines,
    fetchByCategory,
    fetchByCountry,
    searchArticles,
    loadMoreArticles,
    refresh,
  };
};
