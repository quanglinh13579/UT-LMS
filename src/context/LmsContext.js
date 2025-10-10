import { createContext, useContext, useState } from "react";
import { useFavorites } from "../hooks/useFavorites";
	const LmsContext = createContext();

	export function LmsProvider({ children }) {
    const [query, setQuery] = useState("");
    const [selectedItem, setSelectedItem] = useState(null);
		const { favorites, toggleFavorite, favoritesCount } = useFavorites();

    return (
      <LmsContext.Provider
        value={{
          query,
          setQuery,
          selectedItem,
          setSelectedItem,
          favorites,
          toggleFavorite,
          favoritesCount,
        }}
      >
          {children}
      </LmsContext.Provider>
    );
	}

	export function useLmsContext() {
  	return useContext(LmsContext);
}