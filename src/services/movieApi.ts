import { Movie, MovieDetails, Genre } from '@/types/movie';
import moviesData from '@/data/movies.json';

export const movieApi = {
  getPopularMovies: async (page: number = 1): Promise<{ results: Movie[]; total_pages: number }> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    return {
      results: moviesData.movies,
      total_pages: 1,
    };
  },

  getMovieDetails: async (movieId: number): Promise<MovieDetails> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    const movie = moviesData.movies.find(m => m.id === movieId);
    if (!movie) {
      throw new Error('Movie not found');
    }
    return movie as MovieDetails;
  },

  searchMovies: async (query: string, page: number = 1): Promise<{ results: Movie[]; total_pages: number }> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    const filtered = moviesData.movies.filter(movie =>
      movie.title.toLowerCase().includes(query.toLowerCase())
    );
    return {
      results: filtered,
      total_pages: 1,
    };
  },

  getGenres: async (): Promise<Genre[]> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    return moviesData.genres;
  },

  getMoviesByGenre: async (genreId: number, page: number = 1): Promise<{ results: Movie[]; total_pages: number }> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    const filtered = moviesData.movies.filter(movie =>
      movie.genre_ids.includes(genreId)
    );
    return {
      results: filtered,
      total_pages: 1,
    };
  },

  getImageUrl: (path: string, size: string = 'w500'): string => {
    // Return the path as-is since we're using direct URLs
    return path;
  },
};
