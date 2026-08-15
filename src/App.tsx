import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import Home from "./pages/Home";
import BookForEvent from "./pages/BookForEvent";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Header from "./components/Header";
import Footer from "./components/Footer";

function PlaceholderPage({ title, description, actionText, actionLink }: { title: string; description: string; actionText?: string; actionLink?: string }) {
  return (
    <div className="app">
      <Header />
      <main style={{ minHeight: "65vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "40px 20px" }}>
        <div style={{
          background: "linear-gradient(135deg, #161524, #0e0d16)",
          padding: "48px 36px",
          borderRadius: "24px",
          border: "1px solid #282438",
          maxWidth: "540px",
          width: "100%",
          boxShadow: "0 20px 40px rgba(0,0,0,0.5)"
        }}>
          <h1 style={{ fontSize: "2rem", marginBottom: "12px", background: "linear-gradient(135deg, #fff, #b8b8d0)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            {title}
          </h1>
          <p style={{ color: "#9898a7", marginBottom: "28px", lineHeight: 1.6 }}>
            {description}
          </p>
          {actionText && actionLink && (
            <Link to={actionLink} className="primary-button" style={{ display: "inline-block", padding: "12px 28px" }}>
              {actionText}
            </Link>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/live"
          element={
            <PlaceholderPage
              title="🔴 Live Streams"
              description="Live streaming features are launching soon. Check out our creator event bookings in the meantime!"
              actionText="Book Creators"
              actionLink="/book-for-event"
            />
          }
        />
        <Route
          path="/explore"
          element={
            <PlaceholderPage
              title="✨ Explore"
              description="Explore popular performances, songs, and comedy reels from top artists."
              actionText="Explore Events"
              actionLink="/book-for-event"
            />
          }
        />
        <Route
          path="/creators"
          element={
            <PlaceholderPage
              title="🌟 Creators Hub"
              description="Connect with trending Bhojpuri creators, dancers, singers, and entertainers."
              actionText="Browse Creators"
              actionLink="/book-for-event"
            />
          }
        />
        <Route path="/book-for-event" element={<BookForEvent />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/profile"
          element={
            <PlaceholderPage
              title="👤 User Profile"
              description="Manage your booked events, favorites, and creator subscriptions."
              actionText="Go to Home"
              actionLink="/"
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;