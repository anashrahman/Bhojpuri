import {
  Bell,
  Languages,
  Menu,
  Search,
  User,
  X,
} from "lucide-react";
import { useState } from "react";

function Header() {
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <>
      <header className="header">
        <div className="header-left">
          <button
            className="mobile-menu-button"
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="Toggle menu"
          >
            {mobileMenu ? <X size={22} /> : <Menu size={22} />}
          </button>

          <a href="/" className="logo">
            <div className="logo-icon">▶</div>

            <span>
              Bhojpuri<span>Live</span>
            </span>
          </a>
        </div>

        <nav className="desktop-nav">
          <a className="active" href="/">
            Home
          </a>

          <a href="/live">Live</a>

          <a href="/explore">Explore</a>

          <a href="/creators">Creators</a>
        </nav>

        <div className="search-box">
          <Search size={18} />

          <input
            type="search"
            placeholder="Search creators, live..."
            aria-label="Search"
          />
        </div>

        <div className="header-actions">
          <button
            className="icon-button"
            aria-label="Change language"
            title="Language"
          >
            <Languages size={19} />
          </button>

          <button
            className="icon-button notification"
            aria-label="Notifications"
            title="Notifications"
          >
            <Bell size={19} />
            <span />
          </button>

          <button
            className="profile-button"
            aria-label="Profile"
            title="Profile"
          >
            <User size={18} />
          </button>
        </div>
      </header>

      {mobileMenu && (
        <div className="mobile-menu">
          <a href="/" onClick={() => setMobileMenu(false)}>
            Home
          </a>

          <a href="/live" onClick={() => setMobileMenu(false)}>
            Live
          </a>

          <a href="/explore" onClick={() => setMobileMenu(false)}>
            Explore
          </a>

          <a href="/creators" onClick={() => setMobileMenu(false)}>
            Creators
          </a>
        </div>
      )}
    </>
  );
}

export default Header;