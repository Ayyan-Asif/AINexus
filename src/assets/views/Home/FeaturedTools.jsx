import {
  BrainCircuit,
  Palette,
  Code2,
  Search,
  AudioLines,
  MessageSquare,
  ArrowUpRight,
  ExternalLink,
  X
} from 'lucide-react';
import { tools } from '../../../data/tools';

import { motion } from 'framer-motion';
import { useLocation, Link } from 'react-router-dom';
import './FeaturedTools.css';



function FeaturedTools() {
  const location = useLocation();

  const categoryId = location.pathname.match(
    /^\/categories\/(\d+)$/
  )?.[1];

  const searchParams = new URLSearchParams(location.search);
  const searchQuery = searchParams.get('q')?.toLowerCase().trim() || '';

  const filteredTools = tools.filter(tool => {
    const matchesCategory = categoryId
      ? tool.categoryId === categoryId
      : true;

    const searchableText = `
      ${tool.name}
      ${tool.description}
      ${tool.category}
    `.toLowerCase();

    const matchesSearch = searchQuery
      ? searchableText.includes(searchQuery)
      : true;

    return matchesCategory && matchesSearch;
  });

  const resultsCount = filteredTools.length;

  return (
    <section className="featured-section section" id="featured">
      <div className="container">

        <div className="featured-header">
          <div>
            <span className="section-label">
              {searchQuery
                ? 'SEARCH RESULTS'
                : categoryId
                  ? 'CATEGORY COLLECTION'
                  : 'HANDPICKED DISCOVERIES'}
            </span>

            <h2 className="section-title">
              {searchQuery
                ? `Results for "${searchQuery}"`
                : categoryId
                  ? 'Explore these tools.'
                  : <>Tools worth <span>knowing.</span></>}
            </h2>

            <p className="featured-description">
              {searchQuery
                ? `${resultsCount} ${resultsCount === 1 ? 'tool' : 'tools'} found matching your search.`
                : categoryId
                  ? 'Discover tools selected for this category.'
                  : 'Explore useful AI platforms selected to help you work, create and think differently.'}
            </p>
          </div>

          <Link to="/explore" className="featured-view-all">
            Explore all tools
            <ArrowUpRight size={17} />
          </Link>
        </div>

        {resultsCount > 0 ? (
          <div className="tools-grid">

            {filteredTools.map((tool, index) => {
              const Icon = tool.icon;

              return (
                <motion.article
                  className="tool-card"
                  key={tool.name}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  whileHover={{ y: -6 }}
                >

                  <div className="tool-card-top">
                    <div className={`tool-icon ${tool.color}`}>
                      <Icon size={24} strokeWidth={1.7} />
                    </div>

                    <span className="tool-category">
                      {tool.category}
                    </span>
                  </div>

                  <div className="tool-information">
                    <h3>{tool.name}</h3>
                    <p>{tool.description}</p>
                  </div>

                  <div className="tool-card-bottom">
                    <span className="tool-pricing">
                      {tool.pricing}
                    </span>

                    <a
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tool-visit"
                    >
                      Visit Website
                      <ExternalLink size={14} />
                    </a>
                  </div>

                </motion.article>
              );
            })}

          </div>
        ) : (
          <div className="tools-empty-state">
            <Search size={30} />

            <h3>No tools found</h3>

            <p className="muted-text">
              {searchQuery
                ? `We couldn't find any tools matching "${searchQuery}". Try another search term.`
                : 'There are currently no tools available in this category.'}
            </p>

            {searchQuery && (
              <Link to="/explore" className="featured-view-all">
                <X size={16} />
                Clear search
              </Link>
            )}
          </div>
        )}

      </div>
    </section>
  );
}

export default FeaturedTools;