import React from 'react';
import { ArrowRight, Download, Mail, Github, Linkedin, Sparkles, Terminal, Code2 } from 'lucide-react';
import { personalInfo, socialLinks } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      {/* Background Ambient Glow */}
      <div className="hero-ambient-glow" />

      <div className="container hero-container">
        <div className="hero-content">
          {/* Status Badge */}
          <div className="hero-badge animate-fade-in">
            <span className="pulse-indicator" />
            <span className="badge-text">{personalInfo.availability}</span>
          </div>

          {/* Main Title & Subtitle */}
          <h1 className="hero-title animate-fade-in">
            Hi, I'm <span className="hero-name-gradient">{personalInfo.name}</span>
          </h1>

          <p className="hero-subtitle animate-fade-in">
            {personalInfo.title}
          </p>

          <p className="hero-bio animate-fade-in">
            {personalInfo.bio}
          </p>

          {/* Action Buttons */}
          <div className="hero-cta-group animate-fade-in">
            <a href="#projects" className="btn btn-primary">
              <span>View My Projects</span>
              <ArrowRight size={18} />
            </a>

            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <Download size={18} />
              <span>Download Resume</span>
            </a>

            <a href="#contact" className="btn btn-outline">
              <Mail size={18} />
              <span>Contact Me</span>
            </a>
          </div>

          {/* Social Quick Links */}
          <div className="hero-socials animate-fade-in">
            <span className="socials-label">Connect:</span>
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-icon"
              aria-label="GitHub Profile"
              title="GitHub Profile"
            >
              <Github size={20} />
            </a>
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-icon"
              aria-label="LinkedIn Profile"
              title="LinkedIn Profile (Editable in portfolioData.js)"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={socialLinks.email}
              className="btn-icon"
              aria-label="Email Contact"
              title="Send an Email"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Developer Visual / Interactive Code Card */}
        <div className="hero-visual animate-fade-in">
          <div className="code-window glass-card">
            <div className="code-window-header">
              <div className="window-dots">
                <span className="dot dot-red" />
                <span className="dot dot-yellow" />
                <span className="dot dot-green" />
              </div>
              <div className="window-title">
                <Terminal size={14} />
                <span>developer_profile.js</span>
              </div>
              <div className="window-action">
                <span className="badge badge-accent">React + Vite</span>
              </div>
            </div>

            <div className="code-window-body">
              <pre className="code-content">
                <code>
                  <span className="code-keyword">const</span> <span className="code-var">developer</span> = &#123;{'\n'}
                  {'  '}name: <span className="code-string">"{personalInfo.name}"</span>,{'\n'}
                  {'  '}role: <span className="code-string">"CS Student & Developer"</span>,{'\n'}
                  {'  '}interests: [<span className="code-string">"Web"</span>, <span className="code-string">"AI/ML"</span>, <span className="code-string">"Algorithms"</span>],{'\n'}
                  {'  '}languages: [<span className="code-string">"Python"</span>, <span className="code-string">"Java"</span>, <span className="code-string">"JavaScript"</span>],{'\n'}
                  {'  '}mindset: <span className="code-string">"Build, Optimize & Solve"</span>,{'\n'}
                  {'  '}readyForDeploy: <span className="code-boolean">true</span>{'\n'}
                  &#125;;{'\n\n'}
                  <span className="code-comment">// Deploython 2.0 Ready</span>{'\n'}
                  <span className="code-fn">console</span>.<span className="code-method">log</span>(<span className="code-string">"Welcome to my portfolio!"</span>);
                </code>
              </pre>
            </div>

            <div className="code-window-footer">
              <div className="footer-status">
                <span className="status-dot-active" />
                <span>Portfolio Active • Deployable on Vercel</span>
              </div>
              <Code2 size={16} className="footer-icon" />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-section {
          position: relative;
          min-height: calc(100vh - var(--nav-height));
          padding-top: calc(var(--nav-height) + 3rem);
          padding-bottom: 5rem;
          display: flex;
          align-items: center;
          overflow: hidden;
        }

        .hero-ambient-glow {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 100vw;
          height: 100%;
          background: var(--hero-glow);
          pointer-events: none;
          z-index: 0;
        }

        .hero-container {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: 1fr;
          gap: 3.5rem;
          align-items: center;
        }

        @media (min-width: 1024px) {
          .hero-container {
            grid-template-columns: 1.15fr 0.85fr;
            gap: 4rem;
          }
        }

        .hero-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.6rem;
          background: var(--bg-badge);
          border: 1px solid var(--border-color);
          padding: 0.4rem 1rem;
          border-radius: var(--radius-full);
          margin-bottom: 1.5rem;
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--text-primary);
        }

        .pulse-indicator {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: #10b981;
          box-shadow: 0 0 10px #10b981;
          animation: pulseGlow 2s infinite ease-in-out;
        }

        .hero-title {
          font-size: 2.75rem;
          font-weight: 800;
          letter-spacing: -0.035em;
          line-height: 1.15;
          margin-bottom: 1rem;
          color: var(--text-primary);
        }

        @media (min-width: 768px) {
          .hero-title {
            font-size: 3.5rem;
          }
        }

        .hero-name-gradient {
          color: var(--accent-primary);
          background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hero-subtitle {
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--text-secondary);
          margin-bottom: 1.25rem;
          line-height: 1.4;
        }

        .hero-bio {
          font-size: 1.05rem;
          color: var(--text-secondary);
          line-height: 1.7;
          max-width: 580px;
          margin-bottom: 2.25rem;
        }

        .hero-cta-group {
          display: flex;
          flex-wrap: wrap;
          gap: 0.9rem;
          margin-bottom: 2.25rem;
        }

        .hero-socials {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .socials-label {
          font-size: 0.875rem;
          font-family: var(--font-mono);
          color: var(--text-muted);
          font-weight: 500;
          margin-right: 0.25rem;
        }

        /* Code Card */
        .hero-visual {
          width: 100%;
          max-width: 520px;
          margin: 0 auto;
        }

        .code-window {
          padding: 0;
          overflow: hidden;
          box-shadow: var(--shadow-lg);
        }

        .code-window-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.85rem 1.25rem;
          background: var(--bg-tertiary);
          border-bottom: 1px solid var(--border-color);
        }

        .window-dots {
          display: flex;
          gap: 6px;
        }

        .dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
        }
        .dot-red { background: #ef4444; }
        .dot-yellow { background: #f59e0b; }
        .dot-green { background: #10b981; }

        .window-title {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-family: var(--font-mono);
          font-size: 0.785rem;
          color: var(--text-secondary);
        }

        .code-window-body {
          padding: 1.5rem 1.25rem;
          background: var(--bg-card);
          overflow-x: auto;
        }

        .code-content {
          font-family: var(--font-mono);
          font-size: 0.85rem;
          line-height: 1.65;
        }

        .code-keyword { color: #f43f5e; }
        .code-var { color: #38bdf8; }
        .code-string { color: #34d399; }
        .code-boolean { color: #fbbf24; }
        .code-fn { color: #818cf8; }
        .code-method { color: #38bdf8; }
        .code-comment { color: var(--text-muted); font-style: italic; }

        .code-window-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.75rem 1.25rem;
          background: var(--bg-tertiary);
          border-top: 1px solid var(--border-color);
          font-size: 0.775rem;
          font-family: var(--font-mono);
          color: var(--text-secondary);
        }

        .footer-status {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .status-dot-active {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--accent-primary);
        }

        .footer-icon {
          color: var(--accent-primary);
        }
      `}</style>
    </section>
  );
}
