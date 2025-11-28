import { useEffect, useState } from "react";
import Hero from "../components/homeComponents/Hero";
import MoviesList from "../components/MoviesList";

function Home() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch("data.json")
      .then((response) => response.json())
      .then((data) => {
        setMovies(data);
      });
  }, []);
  return (
    <div>
      <Hero />
      <MoviesList title="See Again" movies={movies.splice(0, 5)} />
      <MoviesList title="Top 10 in your country" movies={movies.splice(6, 5)} />
      <MoviesList title="Trending now" movies={movies.splice(12, 5)} />
      <MoviesList title="Sci-fi shows" movies={movies.splice(18, 5)} />
    </div>
  );
}

export default Home;
