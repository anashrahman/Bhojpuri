import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import logo from "../assets/logo.jpeg";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">

        {/* Brand */}
        <div className="footer-brand">
          <Link to="/" className="logo">
           <img src={logo} alt="Bhojpuri Live Logo" width={30} height={30} style={{ borderRadius: "6px" }} />

            <span>
              Bhojpuri<span>Live</span>
            </span>
          </Link>

          <p>
            Live entertainment, creators and community —
            all in one place.
          </p>
        </div>

        {/* Platform */}
        <div className="footer-column">
          <h3>Platform</h3>

          <Link to="/live">Live</Link>
          <Link to="/explore">Explore</Link>
          <Link to="/creators">Creators Hub</Link>
          <Link to="/book-for-event">Book for Event</Link>
        </div>

        {/* Creators */}
        <div className="footer-column">
          <h3>For Creators</h3>

          <Link to="/become-a-creator">
            Become a Creator
          </Link>

          <Link to="/creator/register">
            Creator Registration
          </Link>

          <Link to="/creators">
            Creator Showcase
          </Link>
        </div>

        {/* Support */}
        <div className="footer-column">
          <h3>Support</h3>

          <Link to="/book-for-event">
            Event Booking Help
          </Link>

          <Link to="/login">
            Login
          </Link>

          <Link to="/register">
            Register
          </Link>
        </div>

      </div>

      {/* Bottom */}
      <div className="footer-bottom">

        <p>
          © 2026 Dhamal Event. All rights reserved.
        </p>

        <div className="social-links">

          <a
            href="https://www.facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            title="Facebook"
          >
            <FaFacebook size={20} />
          </a>

          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            title="Instagram"
          >
            <FaInstagram size={20} />
          </a>

          <a
            href="https://www.youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            title="YouTube"
          >
            <FaYoutube size={20} />
          </a>

        </div>

      </div>
    </footer>
  );
}

export default Footer;