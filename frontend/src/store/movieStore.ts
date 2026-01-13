import { create } from 'zustand';
import { Movie } from '../types';

interface MovieState {
  movies: Movie[];
  currentPage: number;
  totalPages: number;
  total: number;
  setMovies: (movies: Movie[], total: number, page: number, pageSize: number) => void;
  setPage: (page: number) => void;
}

export const useMovieStore = create<MovieState>((set) => ({
  movies: [],
  currentPage: 1,
  totalPages: 1,
  total: 0,

  setMovies: (movies, total, page, pageSize) =>
    set({
      movies,
      total,
      currentPage: page,
      totalPages: Math.ceil(total / pageSize),
    }),

  setPage: (page) => set({ currentPage: page }),
}));

