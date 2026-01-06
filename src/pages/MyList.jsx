import { useMovieList } from "../store/movieListContext";
import MovieCard from "../components/MovieCard";

function MyList() {
  const { myList } = useMovieList();

  return (
    <div className="p-4 mt-16">
      <div className="grid grid-cols-5">
        {myList.length === 0 ? (
          <p>No movies added yet.</p>
        ) : (
          myList.map((movie) => <MovieCard key={movie.id} movie={movie} />)
        )}
      </div>
    </div>
  );
}

export default MyList;
