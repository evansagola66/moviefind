import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Heart, ArrowLeft, Calendar, Star, Clock } from 'lucide-react';
import { MovieDetails } from '@/types/movie';
import { movieApi } from '@/services/movieApi';
import { useFavorites } from '@/contexts/FavoritesContext';

export default function MovieDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [movie, setMovie] = useState<MovieDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (id) {
      loadMovie(parseInt(id));
    }
  }, [id]);

  const loadMovie = async (movieId: number) => {
    setLoading(true);
    try {
      const data = await movieApi.getMovieDetails(movieId);
      setMovie(data);
    } catch (error) {
      console.error('Failed to load movie:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-black border-t-transparent animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading movie details...</p>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-600 mb-4">Movie not found</p>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-black text-white hover:bg-gray-800 transition-colors"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const posterUrl = movie.poster_path
    ? movieApi.getImageUrl(movie.poster_path, 'w780')
    : 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&q=80';

  const favorite = isFavorite(movie.id);

  return (
    <div className="min-h-screen bg-white">
      {/* Back Button */}
      <div className="bg-black border-b-2 border-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-white hover:text-gray-300 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Back</span>
          </button>
        </div>
      </div>

      {/* Movie Details */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Poster - 40% width on desktop */}
          <div className="lg:col-span-2">
            <div className="sticky top-24">
              <img
                src={imageError ? 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=800&q=80' : posterUrl}
                alt={movie.title}
                onError={() => setImageError(true)}
                className="w-full border-4 border-black"
              />
            </div>
          </div>

          {/* Details - 60% width on desktop */}
          <div className="lg:col-span-3">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-2">{movie.title}</h1>
                {movie.tagline && (
                  <p className="text-lg text-gray-600 italic">"{movie.tagline}"</p>
                )}
              </div>
              <button
                onClick={() => toggleFavorite(movie.id)}
                className="p-3 bg-black hover:bg-gray-800 transition-colors flex-shrink-0"
                aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
              >
                <Heart
                  className={`w-6 h-6 ${
                    favorite ? 'fill-white text-white' : 'text-white'
                  }`}
                />
              </button>
            </div>

            {/* Meta Information */}
            <div className="flex flex-wrap gap-6 mb-8 pb-8 border-b-2 border-black">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-gray-600" />
                <span className="text-gray-800">
                  {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-gray-600" />
                <span className="text-gray-800 font-medium">
                  {movie.vote_average.toFixed(1)} / 10
                </span>
              </div>
              {movie.runtime && (
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-800">{movie.runtime} min</span>
                </div>
              )}
            </div>

            {/* Genres */}
            {movie.genres && movie.genres.length > 0 && (
              <div className="mb-8">
                <h2 className="text-sm font-bold uppercase tracking-wider mb-3">Genres</h2>
                <div className="flex flex-wrap gap-2">
                  {movie.genres.map((genre) => (
                    <span
                      key={genre.id}
                      className="px-4 py-2 bg-black text-white text-sm font-medium"
                    >
                      {genre.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Overview */}
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider mb-3">Overview</h2>
              <p className="text-gray-700 leading-relaxed text-lg">
                {movie.overview || 'No overview available.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
