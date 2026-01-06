import { Outlet, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import MyList from "./pages/MyList";
import MainLayout from "./layout/MainLayout";
import Browse from "./pages/Browse";
import { useState, useEffect } from "react";

function App() {
  const [allMovies, setAllMovies] = useState([]);
  useEffect(() => {
    fetch("data.json")
      .then((res) => res.json())
      .then((data) => setAllMovies(data));
  }, []);
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/mylist" element={<MyList />} />
        <Route path="/browse/:genre" element={<Browse movies={allMovies} />} />
      </Route>
    </Routes>
  );
}

export default App;
