
import {
  Code2,
  ArrowUpRight,
  Command,
} from 'lucide-react';

import './Footer.css';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">

        <div className="footer-main">

          {/* Brand */}
          <div className="footer-brand">
            <a href="/" className="footer-logo">
              <span className="footer-logo-icon">
                <Command size={20} />
              </span>
              <span>
                AI<span>NEXUS</span>
              </span>
            </a>

            <p>
              Discover the tools shaping tomorrow.
              A curated space for people who create,
              build and think differently.
            </p>

            {/* Social Links */}
            <div className="footer-socials">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Code2 size={18} />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>
            </div>
          </div>

          {/* Explore */}
          <div className="footer-column">
            <h4>EXPLORE</h4>
            <a href="/">Home</a>
            <a href="/explore">All Tools</a>
            <a href="/categories">Categories</a>
            <a href="/about">About Us</a>
          </div>

          {/* Resources */}
          <div className="footer-column">
            <h4>RESOURCES</h4>
            <a href="/contact">Contact</a>
            <a href="/faq">FAQs</a>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Use</a>
          </div>

          {/* Call to Action */}
          <div className="footer-cta">
            <span>START EXPLORING</span>

            <h3>Find your next favourite tool.</h3>

            <a href="/explore">
              Explore AI Tools
              <ArrowUpRight size={17} />
            </a>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="footer-bottom">
          <p>© 2026 AI Nexus. All rights reserved.</p>
          <p>Designed for curious minds.</p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;