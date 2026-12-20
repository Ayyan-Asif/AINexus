import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink
} from 'lucide-react';

import { categories } from '../data/categories';
import { tools } from '../data/tools';

import './CategoryDetails.css';

function CategoryDetails() {
  const { id } = useParams();

  const category = categories.find(
    (item) => item.id === id
  );

  const categoryTools = tools.filter(
    (tool) => tool.categoryId === id
  );

  if (!category) {
    return (
      <section className="category-details section">
        <div className="container">
          <h2>Category not found</h2>

          <Link to="/categories">
            Back to Categories
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="category-details">
      <div className="container">

        <Link to="/categories" className="category-back-link">
          <ArrowLeft size={16} />
          All Categories
        </Link>

        <div className="category-details-header">

          <span className="section-label">
            CATEGORY DIRECTORY
          </span>

          <h1>{category.name}</h1>

          <p>{category.description}</p>

          <div className="category-results">
            <span>{categoryTools.length}</span>

            <span>
              {categoryTools.length === 1
                ? 'TOOL AVAILABLE'
                : 'TOOLS AVAILABLE'}
            </span>
          </div>

        </div>

        {categoryTools.length > 0 ? (

          <div className="category-tools-grid">

            {categoryTools.map((tool) => {
              const Icon = tool.icon;

              return (
                <article
                  className="category-tool-card"
                  key={tool.slug}
                >

                  <div className="category-tool-top">

                    <div className={`category-tool-icon ${tool.color}`}>
                      <Icon size={25} />
                    </div>

                    <span className="category-tool-pricing">
                      {tool.pricing}
                    </span>

                  </div>

                  <div className="category-tool-info">

                    <h3>{tool.name}</h3>

                    <p>{tool.description}</p>

                  </div>

                  <div className="category-tool-bottom">

                    <Link
                      to={`/tools/${tool.slug}`}
                      className="category-tool-details"
                    >
                      View Details
                      <ArrowUpRight size={16} />
                    </Link>

                    <a
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="category-tool-visit"
                      aria-label={`Visit ${tool.name} website`}
                    >
                      <ExternalLink size={16} />
                    </a>

                  </div>

                </article>
              );
            })}

          </div>

        ) : (

          <div className="category-empty">
            <h3>More tools coming soon</h3>

            <p>
              We're expanding this category. Check back for more tools.
            </p>
          </div>

        )}

      </div>
    </section>
  );
}

export default CategoryDetails;