import {
  ChevronDownCircle,
  PlayCircle,
  PlusCircle,
  ThumbsDown,
  ThumbsUp,
  CheckCircle,
} from "lucide-react";
import { useMovieList } from "../store/movieListContext";
function MovieCard({ movie }) {
  const { addToList, myList } = useMovieList();
  const isAdded = myList.some((m) => m.id === movie.id);
  return (
    <div className="cursor-pointer w-[300px] h-[160px] relative rounded-lg overflow-hidden hover:scale-110 hover:h-[400px] hover:z-10 transition-all duration-300 group hover:shadow-lg">
      <img
        src={movie.backdrop_path}
        alt={"Movie" + movie.original_title}
        key={movie.id}
        className="absolute object-cover"
      />

      <div className="absolute top-0 left-0 right-0 hidden child group-hover:block bg-black">
        <img
          src={movie.backdrop_path}
          alt={"Movie" + movie.original_title}
          key={movie.id}
          className="w-full h-[200px] object-cover"
        />
        <div className="w-full flex items-center gap-2 p-2">
          <button>
            <PlayCircle />
          </button>
          <button onClick={() => addToList(movie)}>
            {isAdded ? (
              <CheckCircle className="text-green-500" />
            ) : (
              <PlusCircle className="text-white" />
            )}
          </button>

          <button>
            <ThumbsUp />
          </button>
          <button>
            <ThumbsDown />
          </button>
          <button className="ml-auto">
            <ChevronDownCircle />
          </button>
        </div>
        <div className="p-2">
          <h2>{movie.original_title}</h2>
          <p className="truncate">{movie.overview}</p>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;
