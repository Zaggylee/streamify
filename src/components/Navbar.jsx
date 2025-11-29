import { Bell, Search } from "lucide-react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="flex p-4 items-center z-10 fixed top-0 left-0 w-full bg-transparent">
      <img src="../../public/netflix_logo.png" alt="Logo" className="w-25" />
      <div className="flex gap-3 ml-6 text-white font-bold">
        <Link to="/">Home</Link>
        <Link to="/browse/movies">Movies</Link>
        <Link to="/browse/shows">Shows</Link>
        <Link to="/browse/series">Series</Link>
        <Link to="/mylist">My List</Link>
      </div>
      <div className="flex gap-3 ml-auto text-white">
        <Search />
        <Bell />
      </div>
    </nav>
  );
}

export default Navbar;
