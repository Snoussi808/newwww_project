import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Auth API functions
export const authAPI = {
  signup: async (data: {
    fullName: string;
    email: string;
    password: string;
    confirmPassword: string;
    gender: string;
    phone: string;
  }) => {
    const response = await api.post('/auth/signup', data);
    return response.data;
  },

  confirmEmail: async (data: { email: string; otp: string }) => {
    const response = await api.patch('/auth/confirm-email', data);
    return response.data;
  },

  resendEmailOtp: async (data: { email: string }) => {
    const response = await api.post('/auth/resend-email-otp', data);
    return response.data;
  },

  login: async (data: { email: string; password: string }) => {
    const response = await api.post('/auth/login', data);
    return response.data;
  },

  forgetPassword: async (data: { email: string }) => {
    const response = await api.patch('/auth/forget-password', data);
    return response.data;
  },

  resetPassword: async (data: { email: string; otp: string; password: string }) => {
    const response = await api.patch('/auth/reset-password', data);
    return response.data;
  },

  resendForgotPasswordOtp: async (data: { email: string }) => {
    const response = await api.post('/auth/resend-forgot-password-otp', data);
    return response.data;
  },
};

// Test API connection
export const testAPI = {
  healthCheck: async () => {
    const response = await api.get('/');
    return response.data;
  },
};