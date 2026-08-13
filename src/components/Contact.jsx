import React, { useState } from 'react';
import { 
  Mail, 
  Send, 
  Github, 
  Linkedin, 
  MapPin, 
  CheckCircle2, 
  AlertCircle, 
  Loader2,
  ExternalLink,
  MessageSquare
} from 'lucide-react';
import { personalInfo, socialLinks, contactConfig } from '../data/portfolioData';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [statusMessage, setStatusMessage] = useState('');

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name.';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address.';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please enter a message.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setStatus('submitting');

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT;

    if (endpoint && endpoint !== 'https://api.web3forms.com/submit' && endpoint !== '') {
      // If user provided a real endpoint in .env
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify(formData)
        });

        if (response.ok) {
          setStatus('success');
          setStatusMessage('Thank you! Your message has been sent successfully.');
          setFormData({ name: '', email: '', message: '' });
        } else {
          throw new Error('Failed to send message via form endpoint.');
        }
      } catch (err) {
        setStatus('error');
        setStatusMessage(
          'Could not reach endpoint. Opening your email client to send directly...'
        );
        fallbackMailto();
      }
    } else {
      // Static fallback: Trigger mailto and show confirmation
      setTimeout(() => {
        setStatus('success');
        setStatusMessage(
          'Form validated! Opening your email client to send directly to ' + personalInfo.email
        );
        fallbackMailto();
      }, 500);
    }
  };

  const fallbackMailto = () => {
    const subject = encodeURIComponent(
      contactConfig.fallbackMailtoSubject || `Message from ${formData.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.open(`mailto:${personalInfo.email}?subject=${subject}&body=${body}`, '_blank');
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag">
            <Mail size={14} />
            Get In Touch
          </span>
          <h2 className="section-title">Let's Connect & Collaborate</h2>
          <p className="section-description">
            Feel free to reach out for opportunities, hackathon collaborations, or tech discussions.
          </p>
        </div>

        <div className="contact-grid">
          {/* Left Column: Direct Links & Info */}
          <div className="contact-info-col">
            <div className="contact-info-card glass-card">
              <h3 className="info-card-title">Contact Information</h3>
              <p className="info-card-desc">
                I am actively open to discussing software development, new projects, and internship opportunities.
              </p>

              <div className="contact-details-list">
                {/* Email Item */}
                <a href={`mailto:${personalInfo.email}`} className="contact-detail-item">
                  <div className="detail-icon">
                    <Mail size={18} />
                  </div>
                  <div className="detail-text">
                    <span className="detail-label">Email</span>
                    <span className="detail-value">{personalInfo.email}</span>
                  </div>
                </a>

                {/* GitHub Item */}
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-detail-item"
                >
                  <div className="detail-icon">
                    <Github size={18} />
                  </div>
                  <div className="detail-text">
                    <span className="detail-label">GitHub Profile</span>
                    <span className="detail-value">github.com/karanamabhinaysai-gif</span>
                  </div>
                </a>

                {/* LinkedIn Item */}
                <a
                  href={socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-detail-item"
                >
                  <div className="detail-icon">
                    <Linkedin size={18} />
                  </div>
                  <div className="detail-text">
                    <span className="detail-label">LinkedIn</span>
                    <span className="detail-value">[Edit in portfolioData.js]</span>
                  </div>
                </a>

                {/* Location Item */}
                <div className="contact-detail-item static-detail">
                  <div className="detail-icon">
                    <MapPin size={18} />
                  </div>
                  <div className="detail-text">
                    <span className="detail-label">Location</span>
                    <span className="detail-value">{personalInfo.location}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="contact-form-col">
            <form className="contact-form glass-card" onSubmit={handleSubmit} noValidate>
              <h3 className="form-title">Send a Message</h3>

              {/* Status Alert Banner */}
              {status === 'success' && (
                <div className="form-alert alert-success">
                  <CheckCircle2 size={18} />
                  <span>{statusMessage}</span>
                </div>
              )}

              {status === 'error' && (
                <div className="form-alert alert-error">
                  <AlertCircle size={18} />
                  <span>{statusMessage}</span>
                </div>
              )}

              {/* Name Field */}
              <div className="form-group">
                <label htmlFor="name" className="form-label">
                  Your Name <span className="req-star">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Alex Smith"
                  className={`form-input ${errors.name ? 'input-error' : ''}`}
                  disabled={status === 'submitting'}
                />
                {errors.name && <span className="error-text">{errors.name}</span>}
              </div>

              {/* Email Field */}
              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  Your Email <span className="req-star">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="e.g. alex@example.com"
                  className={`form-input ${errors.email ? 'input-error' : ''}`}
                  disabled={status === 'submitting'}
                />
                {errors.email && <span className="error-text">{errors.email}</span>}
              </div>

              {/* Message Field */}
              <div className="form-group">
                <label htmlFor="message" className="form-label">
                  Your Message <span className="req-star">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message or inquiry here..."
                  className={`form-textarea ${errors.message ? 'input-error' : ''}`}
                  disabled={status === 'submitting'}
                />
                {errors.message && <span className="error-text">{errors.message}</span>}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="btn btn-primary submit-btn"
                disabled={status === 'submitting'}
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 size={18} className="spin-icon" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              <span className="form-subtext">
                Direct mailto fallback is active. Configurable with Formspree/Web3Forms in .env
              </span>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        .contact-section {
          background-color: transparent;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
          align-items: start;
        }

        @media (min-width: 1024px) {
          .contact-grid {
            grid-template-columns: 0.95fr 1.05fr;
            gap: 2.5rem;
          }
        }

        .contact-info-card {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .info-card-title {
          font-size: 1.35rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .info-card-desc {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .contact-details-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .contact-detail-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.9rem 1.1rem;
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          transition: all var(--transition-fast);
        }

        .contact-detail-item:not(.static-detail):hover {
          border-color: var(--border-hover);
          background: var(--bg-card-hover);
          transform: translateX(4px);
        }

        .detail-icon {
          width: 40px;
          height: 40px;
          border-radius: var(--radius-md);
          background: var(--bg-badge);
          color: var(--accent-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .detail-text {
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
        }

        .detail-label {
          font-size: 0.75rem;
          font-family: var(--font-mono);
          color: var(--text-muted);
          text-transform: uppercase;
        }

        .detail-value {
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        /* Form */
        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .form-title {
          font-size: 1.35rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .form-alert {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.85rem 1rem;
          border-radius: var(--radius-md);
          font-size: 0.875rem;
        }

        .alert-success {
          background: rgba(16, 185, 129, 0.15);
          color: #10b981;
          border: 1px solid rgba(16, 185, 129, 0.3);
        }

        .alert-error {
          background: rgba(239, 68, 68, 0.15);
          color: #ef4444;
          border: 1px solid rgba(239, 68, 68, 0.3);
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .form-label {
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .req-star {
          color: #ef4444;
        }

        .form-input, .form-textarea {
          width: 100%;
          padding: 0.75rem 1rem;
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          color: var(--text-primary);
          font-size: 0.95rem;
          outline: none;
          transition: all var(--transition-fast);
        }

        .form-input:focus, .form-textarea:focus {
          border-color: var(--accent-primary);
          background: var(--bg-card);
          box-shadow: 0 0 0 3px var(--accent-subtle);
        }

        .input-error {
          border-color: #ef4444 !important;
        }

        .error-text {
          font-size: 0.775rem;
          color: #ef4444;
          font-weight: 500;
        }

        .submit-btn {
          width: 100%;
          padding: 0.85rem;
        }

        .form-subtext {
          font-size: 0.75rem;
          font-family: var(--font-mono);
          color: var(--text-muted);
          text-align: center;
        }
      `}</style>
    </section>
  );
}
