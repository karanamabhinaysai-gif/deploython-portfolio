import React, { useState, useMemo } from 'react';
import { 
  FolderGit2, 
  Github, 
  ExternalLink, 
  Info, 
  Sparkles, 
  Code,
  Layers
} from 'lucide-react';
import { projects, projectCategories } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter(
      (project) => project.category.toLowerCase() === activeCategory.toLowerCase()
    );
  }, [activeCategory]);

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag">
            <FolderGit2 size={14} />
            Featured Work
          </span>
          <h2 className="section-title">Projects & Explorations</h2>
          <p className="section-description">
            A showcase of web applications, AI/ML experiments, and software systems. Easily customizable via portfolio data.
          </p>
        </div>

        {/* Category Filters */}
        <div className="category-filter-bar">
          {projectCategories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article key={project.id} className="project-card glass-card">
              {/* Card Top Banner / Visual */}
              <div className="project-card-header">
                <div className="project-card-badge-row">
                  <span className="badge badge-accent">{project.category}</span>
                  {project.featured && (
                    <span className="badge featured-badge">
                      <Sparkles size={12} />
                      Featured
                    </span>
                  )}
                </div>
                <div className="project-visual-monogram">
                  <Code size={32} />
                </div>
              </div>

              {/* Card Body */}
              <div className="project-card-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-summary">{project.summary}</p>

                {/* Tech Stack Badges */}
                <div className="project-tech-list">
                  {project.technologies.map((tech, tIdx) => (
                    <span key={tIdx} className="badge">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="project-card-footer">
                <div className="project-action-links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm btn-secondary"
                    title="View Source on GitHub"
                  >
                    <Github size={15} />
                    <span>Code</span>
                  </a>

                  {project.demo && project.demo !== '#' && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-primary"
                      title="Live Demo"
                    >
                      <ExternalLink size={15} />
                      <span>Demo</span>
                    </a>
                  )}
                </div>

                <button
                  className="btn btn-sm btn-outline view-details-btn"
                  onClick={() => setSelectedProject(project)}
                  title="View full project details"
                >
                  <Info size={15} />
                  <span>Details</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Empty State if filter has no projects */}
        {filteredProjects.length === 0 && (
          <div className="empty-projects glass-card">
            <Layers size={36} />
            <p>No projects found under category "{activeCategory}".</p>
            <button className="btn btn-sm btn-outline" onClick={() => setActiveCategory('All')}>
              View All Projects
            </button>
          </div>
        )}
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      <style>{`
        .projects-section {
          background-color: transparent;
        }

        .category-filter-bar {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 3rem;
        }

        .filter-btn {
          padding: 0.5rem 1.15rem;
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text-secondary);
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-full);
          transition: all var(--transition-fast);
        }

        .filter-btn:hover {
          color: var(--text-primary);
          border-color: var(--border-hover);
          background: var(--bg-card-hover);
        }

        .filter-btn.active {
          color: #ffffff;
          background: var(--accent-primary);
          border-color: var(--accent-primary);
          box-shadow: 0 2px 10px var(--accent-glow);
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
          gap: 2rem;
        }

        @media (max-width: 480px) {
          .projects-grid {
            grid-template-columns: 1fr;
          }
        }

        .project-card {
          display: flex;
          flex-direction: column;
          padding: 0;
          overflow: hidden;
          height: 100%;
        }

        .project-card-header {
          position: relative;
          padding: 1.5rem 1.5rem 2rem 1.5rem;
          background: linear-gradient(135deg, var(--bg-tertiary), var(--bg-secondary));
          border-bottom: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 130px;
        }

        .project-card-badge-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          z-index: 1;
        }

        .featured-badge {
          background: rgba(245, 158, 11, 0.15);
          color: #f59e0b;
          border-color: rgba(245, 158, 11, 0.3);
        }

        .project-visual-monogram {
          position: absolute;
          right: 1.5rem;
          bottom: 1rem;
          color: var(--accent-primary);
          opacity: 0.25;
          transition: transform var(--transition-normal);
        }

        .project-card:hover .project-visual-monogram {
          transform: scale(1.15) rotate(-5deg);
          opacity: 0.45;
        }

        .project-card-body {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
          gap: 1rem;
        }

        .project-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1.35;
        }

        .project-summary {
          font-size: 0.925rem;
          color: var(--text-secondary);
          line-height: 1.6;
          flex-grow: 1;
        }

        .project-tech-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem;
          padding-top: 0.25rem;
        }

        .project-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.25rem 1.5rem;
          background: var(--bg-tertiary);
          border-top: 1px solid var(--border-color);
        }

        .project-action-links {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .view-details-btn {
          margin-left: auto;
        }

        .empty-projects {
          text-align: center;
          padding: 3.5rem 1.5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          color: var(--text-secondary);
        }
      `}</style>
    </section>
  );
}
