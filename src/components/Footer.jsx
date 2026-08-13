import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Heart, Code2 } from 'lucide-react';
import { personalInfo, socialLinks } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-container">
        {/* Top Tier */}
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="logo-box">AS</span>
              <span className="logo-name">{personalInfo.name}</span>
            </div>
            <p className="footer-tagline">
              Computer Science Student | Developer | AI & ML Enthusiast
            </p>
          </div>

          {/* Footer Socials */}
          <div className="footer-socials">
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-icon"
              aria-label="GitHub Profile"
              title="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-icon"
              aria-label="LinkedIn Profile"
              title="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a
              href={socialLinks.email}
              className="btn-icon"
              aria-label="Send Email"
              title="Email"
            >
              <Mail size={18} />
            </a>
            <button
              onClick={scrollToTop}
              className="btn-icon back-to-top-btn"
              aria-label="Back to top"
              title="Back to top"
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>

        {/* Bottom Tier */}
        <div className="footer-bottom">
          <p className="copyright-text">
            © {currentYear} {personalInfo.name}. All rights reserved.
          </p>

          <div className="footer-credits">
            <span>Built with React, Vite & Modern CSS</span>
            <span className="separator">•</span>
            <span className="hackathon-tag">Deploython 2.0</span>
          </div>
        </div>
      </div>

      <style>{`
        .site-footer {
          background: var(--bg-secondary);
          border-top: 1px solid var(--border-color);
          padding: 4rem 0 2.5rem 0;
          margin-top: 4rem;
        }

        .footer-container {
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
        }

        .footer-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 2rem;
          padding-bottom: 2rem;
          border-bottom: 1px solid var(--border-color);
        }

        .footer-brand {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .logo-box {
          width: 32px;
          height: 32px;
          border-radius: var(--radius-md);
          background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 800;
          font-family: var(--font-mono);
          font-size: 0.8rem;
        }

        .logo-name {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .footer-tagline {
          font-size: 0.875rem;
          color: var(--text-secondary);
        }

        .footer-socials {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .back-to-top-btn:hover {
          background: var(--accent-primary);
          color: #0f172a;
          border-color: var(--accent-primary);
        }

        .footer-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
          font-size: 0.85rem;
          color: var(--text-muted);
          font-family: var(--font-mono);
        }

        .footer-credits {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .separator {
          color: var(--border-color);
        }

        .hackathon-tag {
          color: var(--accent-primary);
          font-weight: 600;
        }
      `}</style>
    </footer>
  );
}
