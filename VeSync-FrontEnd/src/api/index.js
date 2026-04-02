import api from './axios';

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
};

export const chatAPI = {
  getConversations: () => api.get('/home'),
  getChatHistory: (conversationId) => api.get(`/chat/${conversationId}`),
  askAI: (data) => api.post('/ai', data),
};

export const userAPI = {
  getProfile: () => api.get('/user/me'),
  updateProfile: (data) => api.post('/user/update/profile', data),
  updatePassword: (data) => api.post('/user/update/pswd', data),
  deleteAccount: () => api.post('/user/delete'),
};

export default api;
