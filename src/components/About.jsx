import React from 'react';
import { Sparkles, Code2, Globe, Cpu, Lightbulb, CheckCircle2, UserCheck } from 'lucide-react';
import { aboutMe, personalInfo } from '../data/portfolioData';

const INTEREST_ICONS = {
  'Software Development': Code2,
  'Web Development': Globe,
  'Artificial Intelligence': Sparkles,
  'Machine Learning': Cpu,
  'Problem Solving': Lightbulb
};

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag">
            <UserCheck size={14} />
            About Me
          </span>
          <h2 className="section-title">Passion for Technology & Growth</h2>
          <p className="section-description">
            A glimpse into my background, core interests, and development philosophy.
          </p>
        </div>

        <div className="about-grid">
          {/* Left Column: Narrative Bio */}
          <div className="about-bio-card glass-card">
            <h3 className="bio-headline">{aboutMe.headline}</h3>

            <div className="bio-paragraphs">
              {aboutMe.paragraphs.map((p, idx) => (
                <p key={idx} className="bio-text">{p}</p>
              ))}
            </div>

            <div className="about-stats-row">
              {aboutMe.quickStats.map((stat, idx) => (
                <div key={idx} className="stat-card">
                  <span className="stat-value">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>

            <div className="about-location-tag">
              <span className="location-dot" />
              <span>Location: {personalInfo.location}</span>
            </div>
          </div>

          {/* Right Column: Key Focus Areas & Interests */}
          <div className="about-interests-container">
            <h3 className="interests-title">Core Areas of Interest</h3>
            <div className="interests-list">
              {aboutMe.interests.map((interest, idx) => {
                const IconComponent = INTEREST_ICONS[interest.title] || Code2;
                return (
                  <div key={idx} className="interest-card glass-card">
                    <div className="interest-icon-box">
                      <IconComponent size={22} />
                    </div>
                    <div className="interest-content">
                      <h4 className="interest-name">{interest.title}</h4>
                      <p className="interest-desc">{interest.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .about-section {
          background-color: transparent;
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
          align-items: start;
        }

        @media (min-width: 1024px) {
          .about-grid {
            grid-template-columns: 1.1fr 0.9fr;
            gap: 2.5rem;
          }
        }

        .about-bio-card {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .bio-headline {
          font-size: 1.35rem;
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1.35;
        }

        .bio-paragraphs {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .bio-text {
          font-size: 1rem;
          color: var(--text-secondary);
          line-height: 1.7;
        }

        .about-stats-row {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
          gap: 1rem;
          padding-top: 0.5rem;
        }

        .stat-card {
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          padding: 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .stat-value {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--accent-primary);
          font-family: var(--font-mono);
        }

        .stat-label {
          font-size: 0.8rem;
          color: var(--text-muted);
          font-weight: 500;
        }

        .about-location-tag {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.85rem;
          font-family: var(--font-mono);
          color: var(--text-muted);
          padding-top: 0.5rem;
          border-top: 1px solid var(--border-color);
        }

        .location-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--accent-primary);
        }

        /* Right column */
        .about-interests-container {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .interests-title {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0.25rem;
        }

        .interests-list {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .interest-card {
          display: flex;
          align-items: flex-start;
          gap: 1.25rem;
          padding: 1.2rem 1.4rem;
        }

        .interest-icon-box {
          width: 44px;
          height: 44px;
          border-radius: var(--radius-md);
          background: var(--bg-badge);
          color: var(--accent-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          border: 1px solid var(--border-color);
        }

        .interest-content {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .interest-name {
          font-size: 1.05rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .interest-desc {
          font-size: 0.875rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }
      `}</style>
    </section>
  );
}
