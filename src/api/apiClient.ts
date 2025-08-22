import axios from 'axios';
import { NEWS_API_BASE_URL } from '@env';

const apiClient = axios.create({
  baseURL: NEWS_API_BASE_URL,
});

export default apiClient;
