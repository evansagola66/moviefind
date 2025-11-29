export interface Movie {
  id: number;
  title: string;
  poster_path: string;
  release_date: string;
  vote_average: number;
  overview: string;
  genre_ids: number[];
}

export interface MovieDetails extends Movie {
  genres: { id: number; name: string }[];
  runtime: number;
  tagline: string;
}

export interface FavoriteMovie {
  id: number;
  title: string;
  poster_path: string;
}

export interface Genre {
  id: number;
  name: string;
}
