import axios from 'axios';

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Attach token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auto-refresh on 401
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;
    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;
      const refresh = localStorage.getItem('refresh_token');
      if (refresh) {
        try {
          const { data } = await axios.post(`${BASE_URL}/api/token/refresh/`, { refresh });
          localStorage.setItem('access_token', data.access);
          original.headers.Authorization = `Bearer ${data.access}`;
          return api(original);
        } catch {
          localStorage.removeItem('access_token');
          localStorage.removeItem('refresh_token');
          window.location.href = '/login';
        }
      }
    }
    return Promise.reject(error);
  }
);

// AUTH
export const authAPI = {
  register: (data) => api.post('/api/auth/register/', data),
  login: (data) => api.post('/api/token/', data),
  refreshToken: (refresh) => api.post('/api/token/refresh/', { refresh }),
};

// USERS
export const usersAPI = {
  getMe: () => api.get('/api/users/me/'),
  updateProfile: (data) => api.patch('/api/users/update_profile/', data),
  changePassword: (data) => api.post('/api/users/change_password/', data),
};

// TASKS
export const tasksAPI = {
  getAll: (params) => api.get('/api/tasks/', { params }),
  getOne: (id) => api.get(`/api/tasks/${id}/`),
  create: (data) => api.post('/api/tasks/', data),
  update: (id, data) => api.patch(`/api/tasks/${id}/`, data),
  delete: (id) => api.delete(`/api/tasks/${id}/`),
  getSummary: () => api.get('/api/tasks/summary/'),
  markCompleted: (id) => api.patch(`/api/tasks/${id}/mark_completed/`),
  markPending: (id) => api.patch(`/api/tasks/${id}/mark_pending/`),
};

export default api;
