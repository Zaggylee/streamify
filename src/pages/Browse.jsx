import { useState } from "react";
import MovieCard from "../components/MovieCard";

function Browse({ movies }) {
  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("");
  const [rating, setRating] = useState(0);

  // Filter Logic
  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.original_title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesLanguage =
      language === "" || movie.original_language === language;
    const matchesRating = movie.vote_average >= rating;

    return matchesSearch && matchesLanguage && matchesRating;
  });

  return (
    <div className="flex w-full mt-9">
      {/* SIDEBAR FILTER */}
      <div className="w-[250px] bg-gray-800 p-4 m-7 h-80 sticky top-0 rounded-md">
        <h2 className="text-xl font-semibold mb-4">Filter</h2>

        {/* Search Input */}
        <div className="mb-4">
          <label className="text-sm">Search by Name</label>
          <input
            type="text"
            className="w-full p-2 rounded bg-gray-700 text-white mt-1"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Language Filter */}
        <div className="mb-4">
          <label className="text-sm">Language</label>
          <select
            className="w-full p-2 rounded bg-gray-700 text-white mt-1"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="">All</option>
            <option value="en">English</option>
            <option value="fr">French</option>
            <option value="ja">Japanese</option>
            <option value="ko">Korean</option>
            <option value="hi">Hindi</option>
          </select>
        </div>
        {/* Rating Filter */}
        <div className="mb-6">
          <label className="text-sm">Minimum Rating: {rating}</label>
          <input
            type="range"
            min="0"
            max="10"
            step="0.1"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            className="w-full mt-2"
          />
        </div>
      </div>

      {/* MOVIE GRID */}
      <div className="flex-1 p-4 grid grid-cols-4 gap-4">
        {filteredMovies.length === 0 ? (
          <p>No movies found.</p>
        ) : (
          filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))
        )}
      </div>
    </div>
  );
}

export default Browse;
