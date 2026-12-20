import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  SlidersHorizontal,
  ArrowUpRight,
  ExternalLink,
  X,
  Compass,
  LayoutGrid
} from 'lucide-react';
import { Link } from 'react-router-dom';

import { categories } from '../../../data/categories';
import { tools } from '../../../data/tools';

import './Explore.css';

const categoryFilters = [
  { id: 'all', name: 'All Tools' },
  ...categories.map((category) => ({
    id: category.id,
    name: category.name
  }))
];

function Explore() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [pricingFilter, setPricingFilter] = useState('all');
  const [sortBy, setSortBy] = useState('az');

  const filteredTools = useMemo(() => {
    let result = [...tools];

    // Search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();

      result = result.filter((tool) => {
        const searchableText =
          `${tool.name} ${tool.description} ${tool.category}`.toLowerCase();

        return searchableText.includes(query);
      });
    }

    // Category filter
    if (activeCategory !== 'all') {
      result = result.filter(
        (tool) => tool.categoryId === activeCategory
      );
    }

    // Pricing filter
    if (pricingFilter === 'free') {
      result = result.filter(
        (tool) => tool.pricing.toLowerCase().includes('free')
      );
    }

    if (pricingFilter === 'paid') {
      result = result.filter(
        (tool) => tool.pricing.toLowerCase().includes('paid')
      );
    }

    // Sorting
    if (sortBy === 'az') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sortBy === 'za') {
      result.sort((a, b) => b.name.localeCompare(a.name));
    }

    if (sortBy === 'category') {
      result.sort((a, b) => a.category.localeCompare(b.category));
    }

    return result;
  }, [searchQuery, activeCategory, pricingFilter, sortBy]);

  const clearFilters = () => {
    setSearchQuery('');
    setActiveCategory('all');
    setPricingFilter('all');
    setSortBy('az');
  };

  return (
    <main className="directory-page">

      {/* Directory Hero */}
      <section className="directory-hero">
        <div className="container">

          <span className="section-label">
            <Compass size={15} />
            THE AI DIRECTORY
          </span>

          <h1>
            Find the right tools.
            <span> Make better things.</span>
          </h1>

          <p>
            Explore artificial intelligence tools for writing,
            creativity, development, research and everything in between.
          </p>

          {/* Search */}
          <div className="directory-search">
            <Search size={21} />

            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tools, categories or keywords..."
              aria-label="Search AI tools"
            />

            {searchQuery && (
              <button
                type="button"
                className="directory-clear-search"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                <X size={18} />
              </button>
            )}

            <span className="directory-search-shortcut">
              {filteredTools.length} tools
            </span>
          </div>

          {/* Popular Categories */}
          <div className="directory-quick-categories">
            <span>POPULAR:</span>

            {[
              'Writing & Content',
              'Image Generation',
              'Coding & Development'
            ].map((categoryName) => {
              const categoryItem = categoryFilters.find(
                (item) => item.name === categoryName
              );

              return (
                <button
                  type="button"
                  key={categoryName}
                  onClick={() => setActiveCategory(categoryItem.id)}
                >
                  {categoryName}
                </button>
              );
            })}
          </div>

        </div>
      </section>

      {/* Directory Content */}
      <section className="directory-content">
        <div className="container">

          {/* Section Heading */}
          <div className="directory-heading">
            <div>
              <span className="section-label">
                <LayoutGrid size={14} />
                EXPLORE COLLECTION
              </span>

              <h2>
                Discover your next <span>tool.</span>
              </h2>

              <p>
                Browse the collection and find the right platform for your work.
              </p>
            </div>

            <div className="directory-total">
              <strong>
                {filteredTools.length.toString().padStart(2, '0')}
              </strong>
              <span>TOOLS FOUND</span>
            </div>
          </div>

          {/* Category Filters */}
          <div className="directory-categories">
            {categoryFilters.map((category) => (
              <button
                type="button"
                key={category.id}
                className={
                  activeCategory === category.id ? 'active' : ''
                }
                onClick={() => setActiveCategory(category.id)}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Filters and Sorting */}
          <div className="directory-toolbar">

            <div className="directory-filter-label">
              <SlidersHorizontal size={17} />
              <span>FILTER & SORT</span>
            </div>

            <div className="directory-controls">

              <select
                value={pricingFilter}
                onChange={(e) => setPricingFilter(e.target.value)}
                aria-label="Filter by pricing"
              >
                <option value="all">All Pricing</option>
                <option value="free">Has Free Plan</option>
                <option value="paid">Has Paid Plan</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort tools"
              >
                <option value="az">Name: A to Z</option>
                <option value="za">Name: Z to A</option>
                <option value="category">Category</option>
              </select>

            </div>
          </div>

          {/* Tools Grid */}
          {filteredTools.length > 0 ? (

            <div className="directory-grid">

              {filteredTools.map((tool, index) => {
                const Icon = tool.icon;

                return (
                  <motion.article
                    className="directory-card"
                    key={tool.slug}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: Math.min(index * 0.04, 0.3)
                    }}
                    whileHover={{ y: -5 }}
                  >

                    <Link
                      to={`/tools/${tool.slug}`}
                      className="directory-card-main"
                      aria-label={`View ${tool.name} details`}
                    >

                      <div className="directory-card-top">

                        <div className={`directory-icon ${tool.color}`}>
                          <Icon size={25} strokeWidth={1.7} />
                        </div>

                        <span className="directory-tool-category">
                          {tool.category}
                        </span>

                      </div>

                      <div className="directory-card-info">

                        <h3>
                          {tool.name}
                          <ArrowUpRight size={16} />
                        </h3>

                        <p>{tool.description}</p>

                      </div>

                    </Link>

                    {/* External Website Link */}
                    <div className="directory-card-bottom">

                      <span className={`directory-pricing ${
                        tool.pricing === 'Paid' ? 'paid' : 'free'
                      }`}>
                        {tool.pricing}
                      </span>

                      <a
                        href={tool.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="directory-visit"
                        aria-label={`Visit ${tool.name} website`}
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

            <div className="directory-empty">

              <div className="directory-empty-icon">
                <Search size={28} />
              </div>

              <h3>No tools found.</h3>

              <p>
                We couldn't find any tools matching your search or filters.
                Try changing your search terms.
              </p>

              <button
                type="button"
                onClick={clearFilters}
              >
                Clear all filters
                <X size={16} />
              </button>

            </div>

          )}

          {/* Results Footer */}
          {filteredTools.length > 0 && (
            <div className="directory-results-footer">
              Showing {filteredTools.length} of {tools.length} tools
            </div>
          )}

        </div>
      </section>

    </main>
  );
}

export default Explore;