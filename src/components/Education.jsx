import React from 'react';
import { GraduationCap, Calendar, MapPin, BookOpen } from 'lucide-react';
import { education } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="section education-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag">
            <GraduationCap size={14} />
            Academic Background
          </span>
          <h2 className="section-title">Education & Foundation</h2>
          <p className="section-description">
            Academic timeline, core Computer Science foundation, and relevant technical coursework.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="timeline-container">
          {education.map((item) => (
            <div key={item.id} className="timeline-item">
              <div className="timeline-marker">
                <div className="timeline-dot">
                  <GraduationCap size={18} />
                </div>
                <div className="timeline-line" />
              </div>

              <div className="timeline-card glass-card">
                <div className="timeline-header">
                  <div>
                    <h3 className="degree-title">{item.degree}</h3>
                    <h4 className="institution-name">{item.institution}</h4>
                  </div>
                  <div className="timeline-meta-badge">
                    <Calendar size={14} />
                    <span>{item.period}</span>
                  </div>
                </div>

                <div className="timeline-location">
                  <MapPin size={14} />
                  <span>{item.location}</span>
                  <span className="status-pill">{item.status}</span>
                </div>

                <p className="timeline-desc">{item.description}</p>

                {/* Coursework Tags */}
                {item.coursework && item.coursework.length > 0 && (
                  <div className="coursework-section">
                    <div className="coursework-header">
                      <BookOpen size={15} />
                      <span>Key Relevant Coursework:</span>
                    </div>
                    <div className="coursework-tags">
                      {item.coursework.map((course, cIdx) => (
                        <span key={cIdx} className="badge">
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .education-section {
          background-color: transparent;
        }

        .timeline-container {
          max-width: 820px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .timeline-item {
          display: flex;
          gap: 1.5rem;
          position: relative;
        }

        @media (max-width: 640px) {
          .timeline-item {
            gap: 1rem;
          }
        }

        .timeline-marker {
          display: flex;
          flex-direction: column;
          align-items: center;
          flex-shrink: 0;
        }

        .timeline-dot {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: var(--bg-badge);
          color: var(--accent-primary);
          border: 2px solid var(--accent-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 0 15px var(--accent-glow);
          z-index: 2;
        }

        .timeline-line {
          width: 2px;
          flex-grow: 1;
          background: linear-gradient(to bottom, var(--accent-primary), var(--border-color));
          margin-top: 0.5rem;
          margin-bottom: 0.5rem;
        }

        .timeline-card {
          flex-grow: 1;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .timeline-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        .degree-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .institution-name {
          font-size: 1.05rem;
          font-weight: 600;
          color: var(--accent-primary);
          margin-top: 0.2rem;
        }

        .timeline-meta-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.8rem;
          font-family: var(--font-mono);
          padding: 0.3rem 0.75rem;
          border-radius: var(--radius-full);
          background: var(--bg-tertiary);
          color: var(--text-secondary);
          border: 1px solid var(--border-color);
        }

        .timeline-location {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.75rem;
          font-size: 0.875rem;
          color: var(--text-muted);
        }

        .status-pill {
          font-size: 0.75rem;
          font-family: var(--font-mono);
          color: #10b981;
          background: rgba(16, 185, 129, 0.1);
          padding: 0.15rem 0.55rem;
          border-radius: var(--radius-full);
          border: 1px solid rgba(16, 185, 129, 0.25);
        }

        .timeline-desc {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .coursework-section {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
          padding-top: 0.5rem;
          border-top: 1px solid var(--border-color);
        }

        .coursework-header {
          display: flex;
          align-items: center;
          gap: 0.45rem;
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .coursework-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem;
        }
      `}</style>
    </section>
  );
}
