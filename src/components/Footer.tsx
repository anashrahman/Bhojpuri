function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">

        {/* Brand */}
        <div className="footer-brand">
          <div className="logo">
            <div className="logo-icon">▶</div>

            <span>
              Bhojpuri<span>Live</span>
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
          © 2026 BhojpuriLive. All rights reserved.
        </p>

        <div className="social-links">

          <a
            href="https://www.facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            title="Facebook"
          >
            FB
          </a>

          <a
            href="https://www.instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            title="Instagram"
          >
            IG
          </a>

          <a
            href="https://www.youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            title="YouTube"
          >
            YT
          </a>

        </div>

      </div>
    </footer>
  );
}

export default Footer;