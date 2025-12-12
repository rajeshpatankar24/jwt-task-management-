import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api';
const TOKEN_KEY = 'auth_token';

// Simple axios instance
const api = axios.create({
  baseURL: BASE_URL,
});

// Helper to get auth headers
const getAuthHeaders = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem(TOKEN_KEY)}`,
  },
});

// Auth functions
export const login = async (email, password) => {
  const response = await api.post('/auth/login', { email, password });
  if (response.data.token) {
    localStorage.setItem(TOKEN_KEY, response.data.token);
  }
  return response;
};

export const signup = async (userData) => {
  return api.post('/auth/signup', userData);
};

export const getCurrentUser = async () => {
  return api.get('/auth/me', getAuthHeaders());
};

// Task functions
export const getAllTasks = async () => {
  return api.get('/tasks', getAuthHeaders());
};

export const createTask = async (taskData) => {
  return api.post('/tasks', taskData, getAuthHeaders());
};

export const updateTask = async (taskId, taskData) => {
  return api.put(`/tasks/${taskId}`, taskData, getAuthHeaders());
};

export const deleteTask = async (taskId) => {
  return api.delete(`/tasks/${taskId}`, getAuthHeaders());
};

export const searchTasks = async (query) => {
  return api.get(`/tasks/search?q=${query}`, getAuthHeaders());
};