import { Genre } from '@/types/movie';

interface GenreFilterProps {
  genres: Genre[];
  selectedGenre: number | null;
  onGenreChange: (genreId: number | null) => void;
}

export default function GenreFilter({ genres, selectedGenre, onGenreChange }: GenreFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onGenreChange(null)}
        className={`px-4 py-2 text-sm font-medium transition-colors border-2 ${
          selectedGenre === null
            ? 'bg-black text-white border-black'
            : 'bg-white text-black border-black hover:bg-gray-100'
        }`}
      >
        All
      </button>
      {genres.map((genre) => (
        <button
          key={genre.id}
          onClick={() => onGenreChange(genre.id)}
          className={`px-4 py-2 text-sm font-medium transition-colors border-2 ${
            selectedGenre === genre.id
              ? 'bg-black text-white border-black'
              : 'bg-white text-black border-black hover:bg-gray-100'
          }`}
        >
          {genre.name}
        </button>
      ))}
    </div>
  );
}
