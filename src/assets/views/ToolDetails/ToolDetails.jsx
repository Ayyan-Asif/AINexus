import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  Layers,
  Tag,
  Compass
} from 'lucide-react';

import { tools } from '../../../data/tools';

import './ToolDetails.css';

function ToolDetails() {
  const { slug } = useParams();

  const tool = tools.find((item) => item.slug === slug);

  if (!tool) {
    return (
      <section className="tool-not-found">
        <div className="container">
          <h1>Tool not found.</h1>
          <p>This AI tool doesn't exist in our directory.</p>
          <Link to="/explore">Back to Explore</Link>
        </div>
      </section>
    );
  }

  const Icon = tool.icon;

  const relatedTools = tools
    .filter(
      (item) =>
        item.categoryId === tool.categoryId &&
        item.slug !== tool.slug
    )
    .slice(0, 3);

  return (
    <main className="tool-details-page">

      {/* Breadcrumb */}
      <section className="tool-details-hero">
        <div className="container">

          <Link to="/explore" className="tool-back-link">
            <ArrowLeft size={16} />
            Back to Explore
          </Link>

          <div className="tool-details-main">

            <div className={`tool-details-icon ${tool.color}`}>
              <Icon size={38} strokeWidth={1.6} />
            </div>

            <div className="tool-details-heading">
              <span className="section-label">
                <Compass size={14} />
                AI TOOL DIRECTORY
              </span>

              <h1>{tool.name}</h1>

              <p>{tool.description}</p>

              <div className="tool-details-tags">
                <span>
                  <Layers size={14} />
                  {tool.category}
                </span>

                <span>
                  <Tag size={14} />
                  {tool.pricing}
                </span>
              </div>

              <a
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                className="tool-details-cta"
              >
                Visit Official Website
                <ExternalLink size={17} />
              </a>

            </div>

          </div>
        </div>
      </section>

      {/* Information Section */}
      <section className="tool-details-content">
        <div className="container">

          <div className="tool-overview">
            <span className="section-label">OVERVIEW</span>

            <h2>
              About <span>{tool.name}.</span>
            </h2>

            <p>{tool.description}</p>

            <div className="tool-overview-note">
              <strong>Pricing information</strong>
              <p>
                {tool.pricing} pricing model. Visit the official
                website for current plans, prices and limitations.
              </p>
            </div>

          </div>

          {/* Related Tools */}
          {relatedTools.length > 0 && (
            <div className="related-tools">

              <div className="related-tools-heading">
                <div>
                  <span className="section-label">
                    MORE TO EXPLORE
                  </span>

                  <h2>
                    Related <span>tools.</span>
                  </h2>
                </div>

                <Link to="/explore">
                  View directory <ArrowUpRight size={16} />
                </Link>
              </div>

              <div className="related-tools-grid">

                {relatedTools.map((relatedTool) => {
                  const RelatedIcon = relatedTool.icon;

                  return (
                    <Link
                      to={`/tools/${relatedTool.slug}`}
                      key={relatedTool.slug}
                      className="related-tool-card"
                    >
                      <div className={`related-tool-icon ${relatedTool.color}`}>
                        <RelatedIcon size={23} />
                      </div>

                      <div>
                        <h3>{relatedTool.name}</h3>
                        <p>{relatedTool.category}</p>
                      </div>

                      <ArrowUpRight size={17} />
                    </Link>
                  );
                })}

              </div>
            </div>
          )}

        </div>
      </section>

    </main>
  );
}

export default ToolDetails;