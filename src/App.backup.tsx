import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import BookForEvent from "./pages/BookForEvent";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/live"
          element={<div>Live Page Coming Soon</div>}
        />

        <Route
          path="/explore"
          element={<div>Explore Page Coming Soon</div>}
        />

        <Route
          path="/creators"
          element={<div>Creators Page Coming Soon</div>}
        />

        <Route
          path="/book-for-event"
          element={<BookForEvent />}
        />

        <Route
          path="/profile"
          element={<div>Profile Page Coming Soon</div>}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;