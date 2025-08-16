import axios from 'axios';
import { APIResponse, User, BiblePassage, JournalEntry, CommunityPost, PrayerRequest } from '../types';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  register: async (userData: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
  }): Promise<APIResponse<{ user: User; token: string }>> => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  login: async (credentials: {
    email: string;
    password: string;
  }): Promise<APIResponse<{ user: User; token: string }>> => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },

  logout: async (): Promise<APIResponse<null>> => {
    const response = await api.post('/auth/logout');
    return response.data;
  },

  getCurrentUser: async (): Promise<APIResponse<User>> => {
    const response = await api.get('/auth/me');
    return response.data;
  },
};

// Bible API
export const bibleAPI = {
  getTodaysPassage: async (): Promise<APIResponse<BiblePassage>> => {
    const response = await api.get('/bible/today');
    return response.data;
  },

  getPassageByDate: async (date: string): Promise<APIResponse<BiblePassage>> => {
    const response = await api.get(`/bible/passage/${date}`);
    return response.data;
  },

  getReadingPlans: async (): Promise<APIResponse<any[]>> => {
    const response = await api.get('/bible/reading-plans');
    return response.data;
  },

  generateReflectionQuestions: async (passage: string): Promise<APIResponse<string[]>> => {
    const response = await api.post('/bible/reflection-questions', { passage });
    return response.data;
  },
};

// Journal API
export const journalAPI = {
  getEntries: async (filters?: {
    page?: number;
    limit?: number;
    mood?: string;
    search?: string;
  }): Promise<APIResponse<JournalEntry[]>> => {
    const response = await api.get('/journal/entries', { params: filters });
    return response.data;
  },

  createEntry: async (entryData: {
    title?: string;
    content: string;
    mood: string;
    isPrivate: boolean;
    tags: string[];
  }): Promise<APIResponse<JournalEntry>> => {
    const response = await api.post('/journal/entries', entryData);
    return response.data;
  },

  updateEntry: async (id: string, entryData: Partial<JournalEntry>): Promise<APIResponse<JournalEntry>> => {
    const response = await api.put(`/journal/entries/${id}`, entryData);
    return response.data;
  },

  deleteEntry: async (id: string): Promise<APIResponse<null>> => {
    const response = await api.delete(`/journal/entries/${id}`);
    return response.data;
  },
};

// Community API
export const communityAPI = {
  getFeed: async (filters?: {
    page?: number;
    limit?: number;
    type?: string;
  }): Promise<APIResponse<CommunityPost[]>> => {
    const response = await api.get('/community/feed', { params: filters });
    return response.data;
  },

  createPost: async (postData: {
    content: string;
    type: string;
    bibleReference?: string;
    tags: string[];
  }): Promise<APIResponse<CommunityPost>> => {
    const response = await api.post('/community/posts', postData);
    return response.data;
  },

  likePost: async (postId: string): Promise<APIResponse<null>> => {
    const response = await api.post(`/community/posts/${postId}/like`);
    return response.data;
  },

  getGroups: async (): Promise<APIResponse<any[]>> => {
    const response = await api.get('/community/groups');
    return response.data;
  },

  joinGroup: async (groupId: string): Promise<APIResponse<null>> => {
    const response = await api.post(`/community/groups/${groupId}/join`);
    return response.data;
  },
};

// Prayer API
export const prayerAPI = {
  getRequests: async (filters?: {
    page?: number;
    limit?: number;
    category?: string;
    trustLevel?: string;
  }): Promise<APIResponse<PrayerRequest[]>> => {
    const response = await api.get('/prayer/requests', { params: filters });
    return response.data;
  },

  createRequest: async (requestData: {
    title: string;
    description: string;
    category: string;
    isAnonymous: boolean;
    trustLevel: string;
  }): Promise<APIResponse<PrayerRequest>> => {
    const response = await api.post('/prayer/requests', requestData);
    return response.data;
  },

  prayForRequest: async (requestId: string): Promise<APIResponse<null>> => {
    const response = await api.post(`/prayer/requests/${requestId}/pray`);
    return response.data;
  },

  markAnswered: async (requestId: string, testimony?: string): Promise<APIResponse<null>> => {
    const response = await api.post(`/prayer/requests/${requestId}/answered`, { testimony });
    return response.data;
  },

  getTestimonies: async (): Promise<APIResponse<any[]>> => {
    const response = await api.get('/prayer/testimonies');
    return response.data;
  },
};

// User API
export const userAPI = {
  updateProfile: async (profileData: Partial<User>): Promise<APIResponse<User>> => {
    const response = await api.put('/users/profile', profileData);
    return response.data;
  },

  getSpiritualGrowthSummary: async (weekStart: string): Promise<APIResponse<any>> => {
    const response = await api.get(`/users/growth-summary/${weekStart}`);
    return response.data;
  },

  exportWeeklySummary: async (weekStart: string): Promise<APIResponse<{ downloadUrl: string }>> => {
    const response = await api.post(`/users/export-summary/${weekStart}`);
    return response.data;
  },
};

export default api;