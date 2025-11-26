import Hero from "../components/homeComponents/Hero";
import MoviesList from "../components/MoviesList";

function Home() {
  return (
    <div>
      <Hero />
      <MoviesList title="See Again" />
      <MoviesList title="Top 10 in your country" />
      <MoviesList title="Trending now" />
      <MoviesList title="Sci-fi shows" />
    </div>
  );
}

export default Home;
