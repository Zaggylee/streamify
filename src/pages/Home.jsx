// import { useEffect, useState } from "react";
// import Hero from "../components/homeComponents/Hero";
// import MoviesList from "../components/MoviesList";

// function Home() {
//   const [movies, setMovies] = useState([]);

//   useEffect(() => {
//     fetch("data.json")
//       .then((response) => response.json())
//       .then((data) => {
//         setMovies(data);
//       });
//   }, []);
//   return (
//     <div>
//       <Hero />
//       <MoviesList title="See Again" movies={movies.splice(0, 5)} />
//       <MoviesList title="Top 10 in your country" movies={movies.splice(6, 5)} />
//       <MoviesList title="Trending now" movies={movies.splice(12, 5)} />
//       <MoviesList title="Sci-fi shows" movies={movies.splice(18, 5)} />
//     </div>
//   );
// }

// export default Home;

import { useEffect, useState } from "react";
import Hero from "../components/homeComponents/Hero";
import MoviesList from "../components/MoviesList";

function Home() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch("data.json")
      .then((response) => response.json())
      .then((data) => setMovies(data));
  }, []);

  return (
    <div>
      <Hero />
      <MoviesList title="See Again" movies={movies.slice(0, 5)} />
      <MoviesList title="Top 10 in your country" movies={movies.slice(6, 11)} />
      <MoviesList title="Trending now" movies={movies.slice(12, 17)} />
      <MoviesList title="Sci-fi shows" movies={movies.slice(18, 23)} />
    </div>
  );
}

export default Home;
