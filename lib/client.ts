import { getLocalStorage, removeLocalStorage } from '@/helper/localStorage';
import axios from 'axios';
import Cookies from 'js-cookie';
const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL;

const api = axios.create({
  baseURL,
});

api.interceptors.request.use(
  (config) => {
    const accessToken = Cookies.get('accessToken');
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    } else {
      console.warn('No token found in localStorage');
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      Cookies.remove('accessToken');
      Cookies.remove('subStatus');
      if (window.location.pathname !== '/agency/login') {
        window.location.href = '/agency/login';
      }
    }

    return Promise.reject(error);
  },
);

export default api;
