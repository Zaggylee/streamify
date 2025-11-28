import MovieCard from "./MovieCard";

function MoviesList({ title, movies }) {
  return (
    <div className="bg-black text-white -mt-[150px] relative h-[400px] mb-[50px] px-4 py-8">
      <h2 className="mb-8 text-xl font-bold">{title}</h2>
      <div className="flex gap-2 justify-evenly ">
        {movies.map((movie) => {
          return <MovieCard key={movie.id} movie={movie} />;
        })}
      </div>
    </div>
  );
}

export default MoviesList;
