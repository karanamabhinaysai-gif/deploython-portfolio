import React from 'react';
import { 
  Github, 
  Star, 
  GitFork, 
  ExternalLink, 
  BookOpen, 
  Users, 
  FolderGit, 
  AlertCircle,
  Loader2,
  Code
} from 'lucide-react';
import { githubConfig } from '../data/portfolioData';
import { useGithub } from '../hooks/useGithub';

export default function GithubSection() {
  const { profile, repos, loading, error } = useGithub(
    githubConfig.username,
    githubConfig.maxRepos
  );

  return (
    <section id="github" className="section github-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag">
            <Github size={14} />
            Open Source
          </span>
          <h2 className="section-title">GitHub Activity & Repositories</h2>
          <p className="section-description">
            Live integration fetching public repositories and profile activity directly from GitHub.
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="github-loading-state glass-card">
            <Loader2 size={32} className="spin-icon" />
            <p>Fetching latest repositories from GitHub API...</p>
          </div>
        )}

        {/* Error Fallback State (Graceful, never breaks site) */}
        {!loading && error && (
          <div className="github-error-banner glass-card">
            <div className="error-icon">
              <AlertCircle size={24} />
            </div>
            <div className="error-text">
              <h4>GitHub Live Sync Notice</h4>
              <p>{error}</p>
              <a
                href={githubConfig.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm btn-outline"
                style={{ marginTop: '0.75rem', width: 'fit-content' }}
              >
                <Github size={15} />
                <span>Visit GitHub Profile Directly</span>
              </a>
            </div>
          </div>
        )}

        {/* GitHub Content */}
        {!loading && !error && (
          <div className="github-content-wrapper">
            {/* Profile Overview Card */}
            {profile && (
              <div className="github-profile-card glass-card">
                <div className="profile-main-info">
                  {profile.avatar_url && (
                    <img
                      src={profile.avatar_url}
                      alt={profile.name || profile.login}
                      className="github-avatar"
                      loading="lazy"
                    />
                  )}
                  <div className="profile-text">
                    <h3 className="profile-name">{profile.name || profile.login}</h3>
                    <a
                      href={profile.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="profile-handle"
                    >
                      @{profile.login}
                    </a>
                    {profile.bio && <p className="profile-bio">{profile.bio}</p>}
                  </div>
                </div>

                <div className="profile-stats-grid">
                  <div className="p-stat">
                    <FolderGit size={18} />
                    <span className="p-stat-value">{profile.public_repos || 0}</span>
                    <span className="p-stat-label">Public Repos</span>
                  </div>
                  <div className="p-stat">
                    <Users size={18} />
                    <span className="p-stat-value">{profile.followers || 0}</span>
                    <span className="p-stat-label">Followers</span>
                  </div>
                  <div className="p-stat">
                    <Users size={18} />
                    <span className="p-stat-value">{profile.following || 0}</span>
                    <span className="p-stat-label">Following</span>
                  </div>
                </div>

                <a
                  href={profile.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm profile-cta"
                >
                  <Github size={16} />
                  <span>View GitHub Profile</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            )}

            {/* Repositories Grid */}
            <div className="repos-container">
              <h3 className="repos-heading">
                <BookOpen size={18} />
                <span>Featured Public Repositories</span>
              </h3>

              {repos && repos.length > 0 ? (
                <div className="repos-grid">
                  {repos.map((repo) => (
                    <a
                      key={repo.id}
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="repo-card glass-card"
                    >
                      <div className="repo-header">
                        <div className="repo-title-box">
                          <BookOpen size={16} className="repo-icon" />
                          <h4 className="repo-name">{repo.name}</h4>
                        </div>
                        <ExternalLink size={14} className="repo-link-icon" />
                      </div>

                      <p className="repo-description">
                        {repo.description || 'Public repository on GitHub.'}
                      </p>

                      <div className="repo-footer">
                        {repo.language && (
                          <div className="repo-language">
                            <span className="lang-dot" />
                            <span>{repo.language}</span>
                          </div>
                        )}

                        <div className="repo-metrics">
                          <span className="metric-item" title="Stars">
                            <Star size={13} />
                            {repo.stargazers_count || 0}
                          </span>
                          <span className="metric-item" title="Forks">
                            <GitFork size={13} />
                            {repo.forks_count || 0}
                          </span>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              ) : (
                <div className="empty-repos-card glass-card">
                  <BookOpen size={36} />
                  <h4>No public repositories available currently.</h4>
                  <p>Check back soon or visit the profile to see upcoming open source contributions.</p>
                  <a
                    href={githubConfig.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-sm btn-outline"
                  >
                    <Github size={15} />
                    <span>Open GitHub Profile</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <style>{`
        .github-section {
          background-color: transparent;
        }

        .github-loading-state {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          padding: 3.5rem 1.5rem;
          color: var(--text-secondary);
        }

        .spin-icon {
          animation: spin 1s linear infinite;
          color: var(--accent-primary);
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .github-error-banner {
          display: flex;
          align-items: flex-start;
          gap: 1.25rem;
          padding: 1.75rem;
          border-left: 4px solid #f59e0b;
        }

        .error-icon {
          color: #f59e0b;
          flex-shrink: 0;
        }

        .error-text h4 {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0.35rem;
        }

        .error-text p {
          font-size: 0.925rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        .github-content-wrapper {
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
        }

        /* Profile Card */
        .github-profile-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1.5rem;
          padding: 1.75rem 2rem;
        }

        .profile-main-info {
          display: flex;
          align-items: center;
          gap: 1.25rem;
        }

        .github-avatar {
          width: 70px;
          height: 70px;
          border-radius: 50%;
          border: 2px solid var(--accent-primary);
          box-shadow: 0 0 12px var(--accent-glow);
        }

        .profile-text {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
        }

        .profile-name {
          font-size: 1.3rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .profile-handle {
          font-size: 0.9rem;
          color: var(--accent-primary);
          font-family: var(--font-mono);
        }

        .profile-bio {
          font-size: 0.875rem;
          color: var(--text-secondary);
          max-width: 400px;
        }

        .profile-stats-grid {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .p-stat {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.2rem;
          color: var(--text-secondary);
        }

        .p-stat-value {
          font-size: 1.2rem;
          font-weight: 700;
          font-family: var(--font-mono);
          color: var(--text-primary);
        }

        .p-stat-label {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        /* Repos */
        .repos-container {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .repos-heading {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--text-primary);
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .repos-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 1.5rem;
        }

        @media (max-width: 480px) {
          .repos-grid {
            grid-template-columns: 1fr;
          }
        }

        .repo-card {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 1.4rem;
          gap: 1rem;
          transition: all var(--transition-normal);
        }

        .repo-card:hover {
          border-color: var(--border-hover);
          transform: translateY(-3px);
        }

        .repo-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 0.75rem;
        }

        .repo-title-box {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .repo-icon {
          color: var(--accent-primary);
          flex-shrink: 0;
        }

        .repo-name {
          font-size: 1.05rem;
          font-weight: 600;
          color: var(--text-primary);
          word-break: break-all;
        }

        .repo-link-icon {
          color: var(--text-muted);
          transition: color var(--transition-fast);
          flex-shrink: 0;
        }

        .repo-card:hover .repo-link-icon {
          color: var(--accent-primary);
        }

        .repo-description {
          font-size: 0.875rem;
          color: var(--text-secondary);
          line-height: 1.5;
          flex-grow: 1;
        }

        .repo-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 0.75rem;
          border-top: 1px solid var(--border-color);
          font-size: 0.775rem;
          font-family: var(--font-mono);
          color: var(--text-muted);
        }

        .repo-language {
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }

        .lang-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--accent-primary);
        }

        .repo-metrics {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .metric-item {
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }

        .empty-repos-card {
          text-align: center;
          padding: 3rem 1.5rem;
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
