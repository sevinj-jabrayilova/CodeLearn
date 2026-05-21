import axios from 'axios';
import { API_URL } from '../config/env';
import { tokenStorage } from '../utils/tokenStorage';
import { ROUTES } from '../config/routes';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

api.interceptors.request.use(
  (config) => {
    const token = tokenStorage.get();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      tokenStorage.clear();
      const isAuthPage = [ROUTES.LOGIN, ROUTES.REGISTER].some((path) =>
        window.location.pathname.startsWith(path)
      );
      if (!isAuthPage) {
        window.location.href = ROUTES.LOGIN;
      }
    }
    return Promise.reject(error);
  }
);

export default api;
