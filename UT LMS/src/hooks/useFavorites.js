import { useState, useEffect } from "react";

export function useFavorites() {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id, type) => {
    const key = `${type}-${id}`;
    setFavorites((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const clearFavorites = () => setFavorites({});
  const favoritesCount = Object.values(favorites).filter(Boolean).length;
  return { favorites, toggleFavorite, clearFavorites, favoritesCount };
}