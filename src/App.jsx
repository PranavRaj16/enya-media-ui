import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Watch from "./pages/Watch";
import ShortFilms from "./pages/ShortFilms";
import Movies from "./pages/Movies";
import Rerelease from "./pages/Rerelease";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/short-films" element={<ShortFilms />} />
      <Route path="/movies" element={<Movies />} />
      <Route path="/rerelease" element={<Rerelease />} />
      <Route path="/watch/:id" element={<Watch />} />
    </Routes>
  );
}
