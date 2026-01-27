// import React from "react";
// import { Routes, Route } from "react-router-dom";

// import Home from "./pages/Home";
// import ShortFilms from "./pages/ShortFilms";
// import Movies from "./pages/Movies";  
// import Rerelease from "./pages/Rerelease";
// import Watch from "./pages/Watch";
// import ViewAll from "./pages/ViewAll";

// export default function App() {
//   return (
//     <Routes>
//       <Route path="/" element={<Home />} />
//       <Route path="/short-films" element={<ShortFilms />} />
//       <Route path="/watch/:id" element={<Watch />} />
//       <Route path="/movies" element={<Movies />} />
//       <Route path="/rerelease" element={<Rerelease />} />
//       <Route path="/view-all/:sectionKey" element={<ViewAll />} />
//     </Routes>
//   );
// }



// import React from "react";
// import { Routes, Route } from "react-router-dom";

// import Home from "./pages/Home";
// import ShortFilms from "./pages/ShortFilms";
// import Watch from "./pages/Watch";
// import ViewAll from "./pages/ViewAll";
// import Profile from "./pages/Profile";

// export default function App() {
//   return (
//     <Routes>
//       <Route path="/" element={<Home />} />
//       <Route path="/short-films" element={<ShortFilms />} />
//       <Route path="/watch/:id" element={<Watch />} />
//       <Route path="/view-all/:sectionKey" element={<ViewAll />} />
//       <Route path="/profile" element={<Profile />} />
//     </Routes>
//   );
// }



import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import ShortFilms from "./pages/ShortFilms";
import Watch from "./pages/Watch";
import ViewAll from "./pages/ViewAll";
import Profile from "./pages/Profile";
import MyList from "./pages/MyList";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/short-films" element={<ShortFilms />} />
      <Route path="/watch/:id" element={<Watch />} />
      <Route path="/view-all/:sectionKey" element={<ViewAll />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/my-list" element={<MyList />} />
    </Routes>
  );
}

