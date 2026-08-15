import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Bell,
  Languages,
  Menu,
  Search,
  User,
  X,
  CalendarDays,
} from "lucide-react";
import logo from "../assets/logo.jpeg";

function Header() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/book-for-event?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Live", path: "/live" },
    { name: "Explore", path: "/explore" },
    { name: "Creators", path: "/creators" },
    { name: "Book for Event", path: "/book-for-event" },
  ];

  return (
    <>
      <header className="header">
        <div className="header-left">
          <button
            type="button"
            className="mobile-menu-button"
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Toggle menu"
          >
            {mobileMenu ? <X size={22} /> : <Menu size={22} />}
          </button>

          <Link to="/" className="logo">
            <img
              src={logo}
              alt="Bhojpuri Live Logo"
              style={{ width: "32px", height: "32px", borderRadius: "8px", objectFit: "cover" }}
            />
            <span>
              Bhojpuri<span>Live</span>
            </span>
          </Link>
        </div>

        <nav className="desktop-nav">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={location.pathname === link.path ? "active" : ""}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <form onSubmit={handleSearch} className="search-box">
          <Search size={18} />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search creators, live, events..."
            aria-label="Search"
          />
        </form>

        <div className="header-actions">
          <button
            type="button"
            className="icon-button"
            aria-label="Book for Event"
            title="Book for Event"
            onClick={() => navigate("/book-for-event")}
          >
            <CalendarDays size={18} />
          </button>

          <button
            type="button"
            className="icon-button"
            aria-label="Change language"
            title="Language"
          >
            <Languages size={19} />
          </button>

          <button
            type="button"
            className="icon-button notification"
            aria-label="Notifications"
            title="Notifications"
          >
            <Bell size={19} />
            <span />
          </button>

          <Link
            to="/login"
            className="profile-button"
            aria-label="Profile or Login"
            title="Login / Profile"
          >
            <User size={18} />
          </Link>
        </div>
      </header>

      {mobileMenu && (
        <div className="mobile-menu">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenu(false)}
              className={location.pathname === link.path ? "active" : ""}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/login"
            onClick={() => setMobileMenu(false)}
            style={{ marginTop: "10px", color: "#ff2d87" }}
          >
            Login / Register
          </Link>
        </div>
      )}
    </>
  );
}

export default Header;