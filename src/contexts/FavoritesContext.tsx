import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface FavoritesContextType {
  favorites: number[];
  addFavorite: (movieId: number) => void;
  removeFavorite: (movieId: number) => void;
  isFavorite: (movieId: number) => boolean;
  toggleFavorite: (movieId: number) => void;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<number[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('movieFavorites');
    if (stored) {
      try {
        setFavorites(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse favorites:', e);
      }
    }
  }, []);

  const addFavorite = (movieId: number) => {
    setFavorites((prev) => {
      const updated = [...prev, movieId];
      localStorage.setItem('movieFavorites', JSON.stringify(updated));
      return updated;
    });
  };

  const removeFavorite = (movieId: number) => {
    setFavorites((prev) => {
      const updated = prev.filter((id) => id !== movieId);
      localStorage.setItem('movieFavorites', JSON.stringify(updated));
      return updated;
    });
  };

  const isFavorite = (movieId: number) => {
    return favorites.includes(movieId);
  };

  const toggleFavorite = (movieId: number) => {
    if (isFavorite(movieId)) {
      removeFavorite(movieId);
    } else {
      addFavorite(movieId);
    }
  };

  return (
    <FavoritesContext.Provider
      value={{ favorites, addFavorite, removeFavorite, isFavorite, toggleFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within FavoritesProvider');
  }
  return context;
}
