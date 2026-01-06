import { createContext, useContext, useState } from "react";

const MovieListContext = createContext();

export function MovieListProvider({ children }) {
  const [myList, setMyList] = useState([]);

  const addToList = (movie) => {
    // avoid duplicates
    setMyList((prev) =>
      prev.some((m) => m.id === movie.id) ? prev : [...prev, movie]
    );
  };

  return (
    <MovieListContext.Provider value={{ myList, addToList }}>
      {children}
    </MovieListContext.Provider>
  );
}

export function useMovieList() {
  return useContext(MovieListContext);
}
