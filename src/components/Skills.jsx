import React from 'react';
import { 
  Code2, 
  Globe, 
  Database, 
  Terminal, 
  Cpu, 
  Layers,
  Sparkles,
  Check
} from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

const ICON_MAP = {
  Code2: Code2,
  Globe: Globe,
  Database: Database,
  Terminal: Terminal,
  Cpu: Cpu
};

export default function Skills() {
  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag">
            <Layers size={14} />
            Skills & Toolkit
          </span>
          <h2 className="section-title">Technical Competencies</h2>
          <p className="section-description">
            Categorized technical capabilities, languages, tools, and modern frameworks I use to build robust software.
          </p>
        </div>

        {/* Categorized Skills Grid */}
        <div className="skills-grid">
          {skillCategories.map((category) => {
            const IconComp = ICON_MAP[category.icon] || Code2;

            return (
              <div key={category.id} className="skill-category-card glass-card">
                {/* Category Header */}
                <div className="category-header">
                  <div className="category-icon-box">
                    <IconComp size={22} />
                  </div>
                  <div>
                    <h3 className="category-title">{category.name}</h3>
                    <span className="category-count">{category.skills.length} skills listed</span>
                  </div>
                </div>

                {/* Skills Item List */}
                <div className="skills-item-list">
                  {category.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="skill-item">
                      <div className="skill-item-info">
                        <div className="skill-bullet">
                          <Check size={12} />
                        </div>
                        <span className="skill-name">{skill.name}</span>
                      </div>
                      <span className="skill-level-badge">{skill.level}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .skills-section {
          background-color: transparent;
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 1.75rem;
        }

        @media (max-width: 480px) {
          .skills-grid {
            grid-template-columns: 1fr;
          }
        }

        .skill-category-card {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .category-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--border-color);
        }

        .category-icon-box {
          width: 46px;
          height: 46px;
          border-radius: var(--radius-md);
          background: var(--bg-badge);
          color: var(--accent-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--border-color);
          flex-shrink: 0;
        }

        .category-title {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .category-count {
          font-size: 0.75rem;
          font-family: var(--font-mono);
          color: var(--text-muted);
        }

        .skills-item-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .skill-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.65rem 0.85rem;
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          transition: all var(--transition-fast);
        }

        .skill-item:hover {
          border-color: var(--border-hover);
          background: var(--bg-card-hover);
          transform: translateX(4px);
        }

        .skill-item-info {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }

        .skill-bullet {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: var(--bg-badge);
          color: var(--accent-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .skill-name {
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .skill-level-badge {
          font-size: 0.725rem;
          font-family: var(--font-mono);
          color: var(--text-muted);
          background: var(--bg-primary);
          padding: 0.2rem 0.5rem;
          border-radius: var(--radius-sm);
          border: 1px solid var(--border-color);
        }
      `}</style>
    </section>
  );
}
