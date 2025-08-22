import apiClient from './apiClient';
import { NewsResponse, NewsApiParams } from '../types/newsTypes';
import { API_CONFIG } from '../config/api';
import { NEWS_CATEGORIES } from '../constants/newsCategories';
import { NEWS_COUNTRIES } from '../constants/newsCountries';

export const newsApi = {
  getTopHeadlines: async (
    params: NewsApiParams = {},
  ): Promise<NewsResponse> => {
    const response = await apiClient.get('/v2/top-headlines', {
      params: {
        apiKey: API_CONFIG.NEWS_API_KEY,
        country: params.country || API_CONFIG.DEFAULT_COUNTRY,
        category: params.category,
        pageSize: params.pageSize || API_CONFIG.DEFAULT_PAGE_SIZE,
        page: params.page || 1,
        ...params,
      },
    });
    return response.data;
  },

  getTopHeadlinesByCountry: async (
    country: string,
    params: Omit<NewsApiParams, 'country'> = {},
  ): Promise<NewsResponse> => {
    return newsApi.getTopHeadlines({ ...params, country });
  },

  getTopHeadlinesByCategory: async (
    category: string,
    params: Omit<NewsApiParams, 'category'> = {},
  ): Promise<NewsResponse> => {
    return newsApi.getTopHeadlines({ ...params, category });
  },

  searchArticles: async (
    query: string,
    params: Omit<NewsApiParams, 'q'> = {},
  ): Promise<NewsResponse> => {
    const response = await apiClient.get('/v2/everything', {
      params: {
        apiKey: API_CONFIG.NEWS_API_KEY,
        q: query,
        pageSize: params.pageSize || API_CONFIG.DEFAULT_PAGE_SIZE,
        page: params.page || 1,
        sortBy: 'publishedAt',
        language: API_CONFIG.DEFAULT_LANGUAGE,
        ...params,
      },
    });
    return response.data;
  },

  getCategories: (): readonly string[] => {
    return NEWS_CATEGORIES;
  },

  getCountries: (): readonly {
    readonly code: string;
    readonly name: string;
  }[] => {
    return NEWS_COUNTRIES;
  },
};
