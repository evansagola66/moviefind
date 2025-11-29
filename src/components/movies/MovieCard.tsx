import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { Movie } from '@/types/movie';
import { useFavorites } from '@/contexts/FavoritesContext';
import { movieApi } from '@/services/movieApi';

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const [imageError, setImageError] = useState(false);
  const favorite = isFavorite(movie.id);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(movie.id);
  };

  const posterUrl = movie.poster_path
    ? movieApi.getImageUrl(movie.poster_path, 'w500')
    : 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500&q=80';

  return (
    <Link to={`/movie/${movie.id}`} className="group block bg-white">
      <div className="relative overflow-hidden aspect-[2/3]">
        {/* Movie Poster */}
        <img
          src={imageError ? 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500&q=80' : posterUrl}
          alt={movie.title}
          onError={() => setImageError(true)}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Favorite Button */}
        <button
          onClick={handleFavoriteClick}
          className="absolute top-3 right-3 p-2 bg-black/70 hover:bg-black transition-colors z-10"
          aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart
            className={`w-5 h-5 transition-colors ${
              favorite ? 'fill-white text-white' : 'text-white'
            }`}
          />
        </button>

        {/* Title Overlay on Hover */}
        <div className="absolute inset-x-0 bottom-0 bg-black/90 text-white p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <h3 className="font-bold text-sm line-clamp-2">{movie.title}</h3>
          <p className="text-xs text-gray-300 mt-1">
            {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
          </p>
        </div>
      </div>

      {/* Title Bar (Always Visible) */}
      <div className="bg-black text-white p-3 border-t border-white">
        <h3 className="font-medium text-sm line-clamp-1">{movie.title}</h3>
        <div className="flex items-center justify-between mt-1">
          <span className="text-xs text-gray-400">
            {movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A'}
          </span>
          <span className="text-xs text-gray-400">★ {movie.vote_average.toFixed(1)}</span>
        </div>
      </div>
    </Link>
  );
}
