import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import logo from "../assets/logo.jpeg";
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">

        {/* Brand */}
        <div className="footer-brand">
          <div className="logo">
           <img src={logo} alt="Bhojpuri Live Logo" width={30} height={30} />

            <span>
              Dhamal<span> Event</span>
            </span>
          </div>

          <p>
            Live entertainment, creators and community —
            all in one place.
          </p>
        </div>

        {/* Platform */}
        <div className="footer-column">
          <h3>Platform</h3>

          <a href="/live">Live</a>
          <a href="/explore">Explore</a>
          <a href="/creators">Creators</a>
        </div>

        {/* Creators */}
        <div className="footer-column">
          <h3>For Creators</h3>

          <a href="/creator/register">
            Become a Creator
          </a>

          <a href="/creator/dashboard">
            Creator Dashboard
          </a>

          <a href="/creator/help">
            Creator Help
          </a>
        </div>

        {/* Support */}
        <div className="footer-column">
          <h3>Support</h3>

          <a href="/help">
            Help Center
          </a>

          <a href="/terms">
            Terms
          </a>

          <a href="/privacy">
            Privacy
          </a>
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