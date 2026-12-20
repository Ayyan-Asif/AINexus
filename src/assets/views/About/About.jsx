import './About.css';
import {
  Compass,
  Target,
  Lightbulb,
  Layers,
  ArrowUpRight
} from 'lucide-react';

function About() {
  return (
    <div className="about-page">

      <section className="about-hero">
        <div className="container">
          <span className="section-label">
            <Compass size={15} /> ABOUT AI NEXUS
          </span>

          <h1 className="section-title">
            Technology moves fast.<br />
            <span className="muted-text">Finding the right tools shouldn't be difficult.</span>
          </h1>

          <p className="muted-text">
            AI Nexus is a curated directory designed to help people
            discover artificial intelligence tools for creativity,
            productivity, research and development.
          </p>

          <a href="/explore" className="about-link">
            Explore the directory <ArrowUpRight size={17} />
          </a>
        </div>
      </section>

      <section className="about-intro section">
        <div className="container about-grid">

          <div>
            <span className="section-label">OUR PURPOSE</span>
            <h2 className="section-title">
              Making AI <span>accessible.</span>
            </h2>
          </div>

          <div>
            <p className="muted-text">
              Artificial intelligence is transforming the way we
              work, learn and create. However, discovering useful
              tools among thousands of available platforms can be
              overwhelming.
            </p>

            <p className="muted-text">
              AI Nexus brings useful tools together in one organized
              place, helping users spend less time searching and
              more time building something meaningful.
            </p>
          </div>

        </div>
      </section>

      <section className="about-values section">
        <div className="container">

          <span className="section-label">WHAT WE STAND FOR</span>

          <h2 className="section-title">
            Built around <span>discovery.</span>
          </h2>

          <div className="values-grid">

            <article className="value-card">
              <div className="value-icon">
                <Target size={25} />
              </div>
              <h3>Our Mission</h3>
              <p>
                Make discovering useful AI tools simpler,
                faster and more accessible.
              </p>
            </article>

            <article className="value-card">
              <div className="value-icon">
                <Lightbulb size={25} />
              </div>
              <h3>Our Vision</h3>
              <p>
                Create a space where curiosity leads to
                better ideas, creativity and innovation.
              </p>
            </article>

            <article className="value-card">
              <div className="value-icon">
                <Layers size={25} />
              </div>
              <h3>Our Approach</h3>
              <p>
                Organize AI platforms into meaningful
                categories so users can find what they need.
              </p>
            </article>

          </div>
        </div>
      </section>

      <section className="about-cta section">
        <div className="container">
          <h2 className="section-title">
            Ready to discover <span>something new?</span>
          </h2>

          <a href="/explore" className="about-link">
            Start exploring <ArrowUpRight size={17} />
          </a>
        </div>
      </section>

    </div>
  );
}

export default About;