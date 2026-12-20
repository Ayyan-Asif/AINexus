
import { Search, ArrowUpRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import './Hero.css';

function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-container container">

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="hero-label">
            <Sparkles size={15} />
            <span>THE AI TOOL DIRECTORY</span>
          </div>

          <h1>
            Find the right tools.
            <br />
            <span>Make better things.</span>
          </h1>

          <p className="hero-description">
            Explore a curated collection of artificial intelligence tools
            designed to help you create, build, research and work smarter.
          </p>

          <form
            className="hero-search"
            action="/explore"
            method="GET"
          >
            <Search size={20} />

            <input
              type="search"
              name="q"
              placeholder="Search for AI tools, categories or ideas..."
              aria-label="Search AI tools"
            />

            <button type="submit">
              Search
              <ArrowUpRight size={17} />
            </button>
          </form>

          <div className="hero-popular">
            <span>POPULAR:</span>
            <a href="/explore?q=writing">Writing</a>
            <a href="/explore?q=image">Image Generation</a>
            <a href="/explore?q=coding">Coding</a>
            <a href="/explore?q=research">Research</a>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <div className="visual-card visual-card-main">
            <span className="visual-number">01 / DISCOVER</span>

            <div className="visual-symbol">
              <Sparkles size={42} strokeWidth={1.2} />
            </div>

            <h3>Ideas become possibilities.</h3>

            <p>
              The right technology can change the way you work.
            </p>

            <div className="visual-bottom">
              <span>EXPLORE WHAT'S POSSIBLE</span>
              <ArrowUpRight size={18} />
            </div>
          </div>

          <div className="visual-card visual-card-small">
            <span className="small-card-label">CURATED COLLECTION</span>
            <h2>500<span>+</span></h2>
            <p>AI tools to explore</p>
          </div>

          <div className="visual-decoration"></div>
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;
