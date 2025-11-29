import { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';
import { Movie } from '@/types/movie';
import { movieApi } from '@/services/movieApi';
import { useFavorites } from '@/contexts/FavoritesContext';
import MovieGrid from '@/components/movies/MovieGrid';

export default function FavoritesPage() {
  const { favorites } = useFavorites();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFavoriteMovies();
  }, [favorites]);

  const loadFavoriteMovies = async () => {
    if (favorites.length === 0) {
      setMovies([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const moviePromises = favorites.map((id) => movieApi.getMovieDetails(id));
      const movieData = await Promise.all(moviePromises);
      setMovies(movieData);
    } catch (error) {
      console.error('Failed to load favorite movies:', error);
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="bg-black text-white py-16 border-b-4 border-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-4">
            <Heart className="w-10 h-10 fill-white" />
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">YOUR FAVORITES</h1>
          </div>
          <p className="text-lg md:text-xl text-gray-300">
            {favorites.length === 0
              ? 'You haven\'t added any favorites yet'
              : `${favorites.length} ${favorites.length === 1 ? 'movie' : 'movies'} saved`}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading ? (
          <MovieGrid movies={[]} loading={true} />
        ) : favorites.length === 0 ? (
          <div className="text-center py-20">
            <Heart className="w-20 h-20 text-gray-300 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-gray-800 mb-2">No favorites yet</h2>
            <p className="text-gray-600 mb-8">
              Start exploring movies and click the heart icon to save your favorites
            </p>
            <a
              href="/"
              className="inline-block px-8 py-3 bg-black text-white font-medium hover:bg-gray-800 transition-colors"
            >
              Browse Movies
            </a>
          </div>
        ) : (
          <MovieGrid movies={movies} loading={false} />
        )}
      </div>
    </div>
  );
}
