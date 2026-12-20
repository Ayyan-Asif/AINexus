import { Compass, Layers3, BookmarkCheck, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import './StatsBanner.css';

const features = [
  {
    icon: Compass,
    title: 'Discover',
    description: 'Find tools suited to your creative and professional needs.'
  },
  {
    icon: Layers3,
    title: 'Explore',
    description: 'Browse AI tools organized into meaningful categories.'
  },
  {
    icon: BookmarkCheck,
    title: 'Choose',
    description: 'Compare options and find the right tool for your workflow.'
  }
];

function StatsBanner() {
  return (
    <section className="stats-section">
      <div className="container stats-container">

        <motion.div
          className="stats-intro"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">A BETTER WAY TO EXPLORE</span>

          <h2>
            Less searching.
            <br />
            <span>More discovering.</span>
          </h2>

          <p>
            Finding useful AI technology shouldn't feel complicated.
            AI Nexus brings discovery, organization and exploration
            together in one place.
          </p>

          <a href="/explore" className="stats-link">
            Start exploring
            <ArrowUpRight size={17} />
          </a>
        </motion.div>

        <div className="stats-features">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                className="stats-feature"
                key={feature.title}
                initial={{ opacity: 0, x: 25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <div className="stats-feature-icon">
                  <Icon size={22} strokeWidth={1.6} />
                </div>

                <div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default StatsBanner;