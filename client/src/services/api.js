import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(err);
  }
);

export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
  me: () => api.get('/auth/me'),
};

export const coursesAPI = {
  list: (params) => api.get('/courses', { params }),
  get: (slug) => api.get(`/courses/${slug}`),
  enroll: (id) => api.post(`/courses/${id}/enroll`),
  enrolled: () => api.get('/courses/user/enrolled'),
  teacherCourses: () => api.get('/courses/teacher/mine'),
  create: (data) => api.post('/courses', data),
};

export const progressAPI = {
  updateLesson: (data) => api.post('/progress/lesson', data),
  getCourse: (courseId) => api.get(`/progress/course/${courseId}`),
};

export const aiAPI = {
  chat: (data) => api.post('/ai/chat', data),
  generateQuiz: (data) => api.post('/ai/generate-quiz', data),
};

export const quizzesAPI = {
  getCourse: (courseId) => api.get(`/quizzes/course/${courseId}`),
  get: (id) => api.get(`/quizzes/${id}`),
  submit: (id, answers) => api.post(`/quizzes/${id}/submit`, { answers }),
};

export const certificatesAPI = {
  list: () => api.get('/certificates'),
  verify: (code) => api.get(`/certificates/verify/${code}`),
};

export const leaderboardAPI = {
  list: () => api.get('/leaderboard'),
  stats: () => api.get('/leaderboard/stats'),
};

export const notificationsAPI = {
  list: () => api.get('/notifications'),
  markRead: (id) => api.patch(`/notifications/${id}/read`),
  markAllRead: () => api.patch('/notifications/read-all'),
};

export const chatAPI = {
  rooms: () => api.get('/chat/rooms'),
  messages: (roomId) => api.get(`/chat/rooms/${roomId}/messages`),
  send: (roomId, content) => api.post(`/chat/rooms/${roomId}/messages`, { content }),
};

export const notesAPI = {
  list: (params) => api.get('/notes', { params }),
  create: (data) => api.post('/notes', data),
  update: (id, data) => api.put(`/notes/${id}`, data),
  delete: (id) => api.delete(`/notes/${id}`),
};

export const usersAPI = {
  updateProfile: (data) => api.put('/users/profile', data),
};

export const categoriesAPI = {
  list: () => api.get('/categories'),
};

export const searchAPI = {
  query: (q) => api.get('/search', { params: { q } }),
};

export const adminAPI = {
  dashboard: () => api.get('/admin/dashboard'),
  users: () => api.get('/admin/users'),
  updateRole: (id, role) => api.patch(`/admin/users/${id}/role`, { role }),
  publishCourse: (id, is_published) => api.patch(`/admin/courses/${id}/publish`, { is_published }),
};

export default api;
