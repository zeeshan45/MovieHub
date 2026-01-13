import axios, { AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';
import { LoginCredentials, LoginResponse, Movie, PaginatedResponse } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config: AxiosRequestConfig) => {
    const token = localStorage.getItem('token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle 401 errors
api.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authApi = {
  login: async (credentials: LoginCredentials): Promise<LoginResponse> => {
    const response = await api.post<LoginResponse>('/auth/login', credentials);
    return response.data;
  },
};

export const moviesApi = {
  getMovies: async (page: number = 1, pageSize: number = 8): Promise<PaginatedResponse<Movie>> => {
    const response = await api.get<PaginatedResponse<Movie>>(`/movies?page=${page}&pageSize=${pageSize}`);
    return response.data;
  },

  getMovie: async (id: string): Promise<Movie> => {
    const response = await api.get<Movie>(`/movies/${id}`);
    return response.data;
  },

  createMovie: async (movieData: { title: string; publishingYear: number }, poster?: File): Promise<Movie> => {
    const formData = new FormData();
    formData.append('title', movieData.title);
    formData.append('publishingYear', movieData.publishingYear.toString());
    if (poster) {
      formData.append('poster', poster);
    }

    const response = await api.post<Movie>('/movies', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  updateMovie: async (
    id: string,
    movieData: { title: string; publishingYear: number },
    poster?: File
  ): Promise<Movie> => {
    const formData = new FormData();
    formData.append('title', movieData.title);
    formData.append('publishingYear', movieData.publishingYear.toString());
    if (poster) {
      formData.append('poster', poster);
    }

    const response = await api.patch<Movie>(`/movies/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  deleteMovie: async (id: string): Promise<void> => {
    await api.delete(`/movies/${id}`);
  },
};

export default api;

