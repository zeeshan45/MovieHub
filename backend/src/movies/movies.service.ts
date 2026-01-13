import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';
import { Movie } from './entities/movie.entity';

@Injectable()
export class MoviesService {
  private movies: Movie[] = [];

  async create(createMovieDto: CreateMovieDto, poster?: string): Promise<Movie> {
    const movie: Movie = {
      id: Date.now().toString(),
      ...createMovieDto,
      poster,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.movies.push(movie);
    return movie;
  }

  async findAll(page: number = 1, pageSize: number = 8): Promise<{
    data: Movie[];
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
  }> {
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    const paginatedMovies = this.movies.slice(start, end);
    const total = this.movies.length;
    const totalPages = Math.ceil(total / pageSize);

    return {
      data: paginatedMovies,
      total,
      page,
      pageSize,
      totalPages,
    };
  }

  async findOne(id: string): Promise<Movie> {
    const movie = this.movies.find((m) => m.id === id);
    if (!movie) {
      throw new NotFoundException(`Movie with ID ${id} not found`);
    }
    return movie;
  }

  async update(id: string, updateMovieDto: UpdateMovieDto, poster?: string): Promise<Movie> {
    const movieIndex = this.movies.findIndex((m) => m.id === id);
    if (movieIndex === -1) {
      throw new NotFoundException(`Movie with ID ${id} not found`);
    }

    const existingMovie = this.movies[movieIndex];
    this.movies[movieIndex] = {
      ...existingMovie,
      ...updateMovieDto,
      poster: poster || existingMovie.poster,
      updatedAt: new Date().toISOString(),
    };

    return this.movies[movieIndex];
  }

  async remove(id: string): Promise<void> {
    const movieIndex = this.movies.findIndex((m) => m.id === id);
    if (movieIndex === -1) {
      throw new NotFoundException(`Movie with ID ${id} not found`);
    }
    this.movies.splice(movieIndex, 1);
  }
}

