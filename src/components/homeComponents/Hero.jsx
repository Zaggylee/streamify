import { Info, Play } from "lucide-react";
import { useEffect, useState } from "react";

function Hero() {
  const [currentMovie, setCurrentMovie] = useState({
    id: "",
    movie_id: 0,
    original_title: "",
    original_language: "",
    overview: "",
    popularity: 0,
    poster_path: "",
    backdrop_path: "",
    release_date: "",
    vote_average: 0,
    vote_count: 0,
    adult: 0,
    created_at: "",
    updated_at: "",
    casts: [],
  });

  useEffect(() => {
    fetch("data.json")
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        setCurrentMovie(data[Math.floor(Math.random() * data.length)]);
      });
  }, []);
  return (
    <div className="w-full h-[90vh] relative mb-[150px]">
      <img
        src={currentMovie.backdrop_path}
        alt="movie thumbnail"
        className="w-full h-full absolute object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

      <div className="absolute bottom-20 left-20 p-4">
        <div className="flex items-center gap-2">
          <img
            src="netflix_logo_small.png"
            alt="netflix logo"
            className="w-10"
          />
          <h2 className="text-white font-bold text-xl">SHOW</h2>
        </div>

        <h2 className="text-white font-bold text-9xl">
          {currentMovie.original_title}
        </h2>

        <div className="flex items-center gap-3 mt-10">
          <button className="flex bg-white text-black gap-2 px-4 py-2 rounded cursor-pointer font-bold hover:bg-white/60 transition">
            <Play />
            Play
          </button>

          <button className="flex bg-white/70 text-black gap-2 px-4 py-2 rounded cursor-pointer font-bold hover:bg-white/20 transition">
            <Info />
            More info
          </button>
        </div>
      </div>
    </div>
  );
}

export default Hero;
