import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Compass } from 'lucide-react';

import { categories } from '../../../data/categories';
import { tools } from '../../../data/tools';

import './CategoriesPage.css';

function CategoriesPage() {
  const totalTools = tools.length;

  return (
    <main className="category-directory">

      <section className="category-directory-hero">
        <div className="container">

          <span className="section-label">
            <Compass size={15} />
            EXPLORE BY CATEGORY
          </span>

          <h1>
            Find your field.
            <span> Discover your tools.</span>
          </h1>

          <p>
            From creative work to software development,
            explore AI tools organized around what you
            want to accomplish.
          </p>

          <div className="category-hero-stats">

            <div>
              <strong>{categories.length.toString().padStart(2, '0')}</strong>
              <span>CORE CATEGORIES</span>
            </div>

            <div className="category-stat-divider" />

            <div>
              <strong>{totalTools.toString().padStart(2, '0')}</strong>
              <span>LISTED TOOLS</span>
            </div>

          </div>

        </div>
      </section>

      <section className="category-directory-content">
        <div className="container">

          <div className="category-directory-heading">

            <div>
              <span className="section-label">
                THE COLLECTION
              </span>

              <h2>
                Explore by <span>interest.</span>
              </h2>

              <p>
                Choose a category to discover tools
                suited to your goals and workflow.
              </p>
            </div>

            <Link to="/explore" className="category-browse-all">
              Browse all tools
              <ArrowUpRight size={17} />
            </Link>

          </div>

          <div className="category-directory-grid">

            {categories.map((category, index) => {
              const Icon = category.icon;

              const count = tools.filter(
                (tool) => tool.categoryId === category.id
              ).length;

              return (
                <motion.article
                  key={category.id}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.05
                  }}
                  whileHover={{ y: -5 }}
                >

                  <Link
                    to={`/categories/${category.id}`}
                    className={`category-directory-card ${category.color}`}
                  >

                    <div className="category-directory-top">

                      <div className="category-directory-icon">
                        <Icon size={25} strokeWidth={1.7} />
                      </div>

                      <span className="category-directory-number">
                        {category.id}
                      </span>

                    </div>

                    <div className="category-directory-info">

                      <h3>{category.name}</h3>

                      <p>{category.description}</p>

                      <span className="category-examples">
                        {category.examples}
                      </span>

                    </div>

                    <div className="category-directory-bottom">

                      <span>
                        {count} {count === 1 ? 'tool' : 'tools'} listed
                      </span>

                      <span className="category-explore-link">
                        Explore
                        <ArrowUpRight size={17} />
                      </span>

                    </div>

                  </Link>

                </motion.article>
              );
            })}

          </div>

          <div className="category-directory-cta">

            <div>
              <span className="section-label">
                NOT SURE WHERE TO START?
              </span>

              <h3>
                Explore the entire <span>AI directory.</span>
              </h3>

              <p>
                Browse every listed tool and discover
                something useful for your next project.
              </p>
            </div>

            <Link to="/explore">
              Explore all tools
              <ArrowUpRight size={17} />
            </Link>

          </div>

        </div>
      </section>

    </main>
  );
}

export default CategoriesPage;