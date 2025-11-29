import { useState, useEffect } from 'react';
import { Movie, Genre } from '@/types/movie';
import { movieApi } from '@/services/movieApi';
import MovieGrid from '@/components/movies/MovieGrid';
import SearchBar from '@/components/movies/SearchBar';
import GenreFilter from '@/components/movies/GenreFilter';

export default function HomePage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedGenre, setSelectedGenre] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    loadGenres();
    loadMovies();
  }, []);

  useEffect(() => {
    loadMovies();
  }, [selectedGenre, searchQuery]);

  const loadGenres = async () => {
    try {
      const genreList = await movieApi.getGenres();
      setGenres(genreList);
    } catch (error) {
      console.error('Failed to load genres:', error);
    }
  };

  const loadMovies = async () => {
    setLoading(true);
    try {
      let data;
      if (searchQuery) {
        data = await movieApi.searchMovies(searchQuery);
      } else if (selectedGenre) {
        data = await movieApi.getMoviesByGenre(selectedGenre);
      } else {
        data = await movieApi.getPopularMovies();
      }
      setMovies(data.results);
    } catch (error) {
      console.error('Failed to load movies:', error);
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setSelectedGenre(null);
  };

  const handleGenreChange = (genreId: number | null) => {
    setSelectedGenre(genreId);
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-black text-white py-16 border-b-4 border-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">
            DISCOVER MOVIES
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl">
            Browse thousands of films, save your favorites, and build your personal collection
          </p>
          <SearchBar onSearch={handleSearch} />
        </div>
      </div>

      {/* Filters Section */}
      <div className="bg-gray-50 border-b-2 border-black py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-sm font-bold uppercase tracking-wider mb-4">Filter by Genre</h2>
          <GenreFilter
            genres={genres}
            selectedGenre={selectedGenre}
            onGenreChange={handleGenreChange}
          />
        </div>
      </div>

      {/* Movies Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {searchQuery && (
          <div className="mb-6">
            <p className="text-gray-600">
              Search results for: <span className="font-bold text-black">"{searchQuery}"</span>
            </p>
          </div>
        )}
        <MovieGrid movies={movies} loading={loading} />
      </div>
    </div>
  );
}
