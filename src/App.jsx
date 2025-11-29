import { Outlet, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import MyList from "./pages/MyList";
import MainLayout from "./layout/MainLayout";
import Browse from "./pages/Browse";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/mylist" element={<MyList />} />
        <Route path="/browse/:genre" element={<Browse />} />
      </Route>
    </Routes>
  );
}

export default App;
