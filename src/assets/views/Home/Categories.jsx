import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { categories } from '../../../data/categories';
import { tools } from '../../../data/tools';
import './Categories.css';

function Categories() {
  return (
    <section className="categories-section section" id="categories">
      <div className="container">

        <div className="categories-header">
          <div>
            <span className="section-label">EXPLORE THE POSSIBILITIES</span>

            <h2 className="section-title">
              Tools for every <span>kind of idea.</span>
            </h2>
          </div>

          <Link to="/categories" className="view-all">
            View all categories
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="categories-grid">
          {categories.map((category, index) => {
            const Icon = category.icon;

            const count = tools.filter(
              (tool) => tool.categoryId === category.id
            ).length;

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                whileHover={{ y: -7 }}
              >
                <Link
                  to={`/categories/${category.id}`}
                  className={`category-card ${category.color}`}
                >
                  <div className="category-top">
                    <div className="category-icon">
                      <Icon size={23} strokeWidth={1.6} />
                    </div>

                    <span className="category-number">{category.id}</span>
                  </div>

                  <div className="category-content">
                    <h3>{category.name}</h3>
                    <p>{category.description}</p>
                  </div>

                  <div className="category-bottom">
                    <span>
                      {count} {count === 1 ? 'Tool' : 'Tools'}
                    </span>

                    <ArrowUpRight size={18} />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default Categories;