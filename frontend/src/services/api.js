import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (credentials) => api.post('/login', credentials),
  logout: () => api.post('/logout'),
};

export const clientAPI = {
  searchByCIN: (cin) => api.get(`/clients/search/${cin}`),
  create: (clientData) => api.post('/clients', clientData),
  getDailyStats: () => api.get('/stats/daily'),
};

export const accountAPI = {
  create: (accountData) => api.post('/accounts', accountData),
  createFull: (data) => api.post('/accounts/create-full', data),
};

export default api;