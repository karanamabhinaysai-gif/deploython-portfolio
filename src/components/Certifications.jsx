import React from 'react';
import { Award, ExternalLink, Calendar, CheckCircle, PlusCircle, ShieldCheck } from 'lucide-react';
import { certifications } from '../data/portfolioData';

export default function Certifications() {
  const hasCertifications = certifications && certifications.length > 0;

  return (
    <section id="certifications" className="section cert-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag">
            <Award size={14} />
            Accreditations
          </span>
          <h2 className="section-title">Certifications & Badges</h2>
          <p className="section-description">
            Verified course certifications, specialized learning paths, and technical achievements.
          </p>
        </div>

        {hasCertifications ? (
          <div className="cert-grid">
            {certifications.map((cert) => (
              <div key={cert.id} className="cert-card glass-card">
                <div className="cert-card-header">
                  <div className="cert-icon-box">
                    <ShieldCheck size={24} />
                  </div>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-icon"
                      title="View Credential"
                    >
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>

                <div className="cert-card-body">
                  <h3 className="cert-name">{cert.name}</h3>
                  <h4 className="cert-issuer">{cert.issuer}</h4>

                  <div className="cert-meta">
                    <Calendar size={14} />
                    <span>Issued: {cert.issueDate}</span>
                  </div>

                  {cert.credentialId && (
                    <div className="cert-id-badge">
                      <span>ID: {cert.credentialId}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty / Initial State */
          <div className="empty-cert-card glass-card">
            <div className="empty-cert-icon">
              <Award size={42} />
            </div>
            <h3 className="empty-cert-title">Certifications will be added soon.</h3>
            <p className="empty-cert-desc">
              Currently undertaking relevant course certifications in Cloud, AI/ML, and Full-Stack development. Verified credentials will be showcased here upon completion.
            </p>
            <div className="empty-cert-tip">
              <PlusCircle size={16} />
              <span>To add certifications, edit the <code>certifications</code> array in <code>src/data/portfolioData.js</code>.</span>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .cert-section {
          background-color: transparent;
        }

        .cert-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 1.75rem;
        }

        .cert-card {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .cert-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .cert-icon-box {
          width: 46px;
          height: 46px;
          border-radius: var(--radius-md);
          background: var(--bg-badge);
          color: var(--accent-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--border-color);
        }

        .cert-card-body {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .cert-name {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1.35;
        }

        .cert-issuer {
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--accent-primary);
        }

        .cert-meta {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.825rem;
          color: var(--text-muted);
          font-family: var(--font-mono);
          margin-top: 0.25rem;
        }

        .cert-id-badge {
          font-size: 0.75rem;
          font-family: var(--font-mono);
          color: var(--text-muted);
          background: var(--bg-tertiary);
          padding: 0.25rem 0.5rem;
          border-radius: var(--radius-sm);
          width: fit-content;
          border: 1px solid var(--border-color);
          margin-top: 0.5rem;
        }

        /* Empty State */
        .empty-cert-card {
          max-width: 650px;
          margin: 0 auto;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.25rem;
          padding: 3.5rem 2rem;
        }

        .empty-cert-icon {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background: var(--bg-badge);
          color: var(--accent-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--border-color);
        }

        .empty-cert-title {
          font-size: 1.35rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .empty-cert-desc {
          font-size: 0.975rem;
          color: var(--text-secondary);
          line-height: 1.6;
          max-width: 520px;
        }

        .empty-cert-tip {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.85rem;
          color: var(--text-muted);
          background: var(--bg-tertiary);
          padding: 0.5rem 1rem;
          border-radius: var(--radius-md);
          border: 1px solid var(--border-color);
          flex-wrap: wrap;
          justify-content: center;
        }

        .empty-cert-tip code {
          color: var(--accent-primary);
          font-family: var(--font-mono);
        }
      `}</style>
    </section>
  );
}
