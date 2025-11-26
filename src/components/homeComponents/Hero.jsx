import { Info, Play } from "lucide-react";
import { useEffect, useState } from "react";

function Hero() {
  const [currentMovie, setCurrentMovie] = useState({
    cast: [],
    extract: "",
    genres: [],
    href: "",
    thumbnail: "",
    title: "",
    year: 0,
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
    <div className="w-full h-[90vh] relative">
      <img
        src={currentMovie.thumbnail}
        alt="movie thumbnail"
        className="w-full h-full absolute object-cover"
      />
      <div className="absolute top-100 left-20 p-4">
        <div className="flex items-center gap-2">
          <img
            src="netflix_logo_small.png"
            alt="netflix logo"
            className="w-10"
          />
          <h2 className="text-white font-bold text-xl">SHOW</h2>
        </div>
        <h2 className="text-white font-bold text-9xl">{currentMovie.title}</h2>
        <div className="flex items-center gap-3 mt-10">
          <button className="flex bg-white text-black gap-2 px-4 py-2 rounded cursor-pointer font-bold">
            <Play />
            Play
          </button>
          <button className="flex bg-white text-black gap-2 px-4 py-2 rounded cursor-pointer font-bold opacity-60 hover:opacity-30 transition">
            <Info />
            More info
          </button>
        </div>
      </div>
    </div>
  );
}

export default Hero;
