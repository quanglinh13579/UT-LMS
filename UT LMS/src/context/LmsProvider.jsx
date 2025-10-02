import { useReducer } from "react";
import { LmsContext } from "./LmsContext";

const initialState = {
    favorites: {},
    query: "",
    selectedItem: null,
};

function lmsREducer(state, action) {
    switch (action.type){
        case "TOGGLE_FAVORITE": {
            const { id, itemType } = action.payload;
            const key = '${itemType}-${id}' ;
            return {
                ...state,
                favorites: {
                    ...state.favorites,
                    [key]: !state.favorites[key],
                },
            };
        }
        case "CLEAR":
            return { ...state, favorites:{} };
        case "SET_QUERY":
            return { ...state, query: action.payload };
        case "SET_SELECTED":
            return { ...state, selectedItem: action.payload };
        default:
            return state;
    }
}
 export function LmsProvider({ children }) {
    const [state, dispatch] = useReducer(lmsREducer, initialState);
    const toggleFavorite = (id, itemType) =>
         dispatch({ type: "TOGGLE_FAVORITE", payload: { id, itemType } });

  const clearFavorites = () => dispatch({ type: "CLEAR" });

  const setQuery = (value) =>
    dispatch({ type: "SET_QUERY", payload: value });

  const setSelectedItem = (item) =>
    dispatch({ type: "SET_SELECTED", payload: item });

  const favoritesCount = Object.values(state.favorites).filter(Boolean).length;

  return (
    <LmsContext.Provider
      value={{
        favorites: state.favorites,
        query: state.query,
        selectedItem: state.selectedItem,

        toggleFavorite,
        clearFavorites,
        setQuery,
        setSelectedItem,
        favoritesCount,
        dispatchFavorites: dispatch,
      }}>
      {children}
    </LmsContext.Provider>
  );
}


       
