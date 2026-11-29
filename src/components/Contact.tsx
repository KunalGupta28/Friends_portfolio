import { Check, Copy, Download, ExternalLink, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { LinkedInIcon } from './Icons';
import { portfolioData } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

export function Contact() {
  const { ref, isVisible } = useReveal<HTMLElement>();
  const { profile } = portfolioData;

  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('Opportunity / Portfolio Inquiry');
  const [message, setMessage] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleComposeSubmit = (e: FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(`${subject} — from ${name || 'Portfolio Visitor'}`);
    const mailBody = encodeURIComponent(
      `Name: ${name}\nEmail: ${senderEmail}\n\n${message}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${mailSubject}&body=${mailBody}`;
    setSubmittedNotice(true);
  };

  return (
    <section
      id="contact"
      ref={ref}
      className={`section reveal ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">
            <span className="eyebrow-num">06</span>
            <span>Contact</span>
          </span>
          <h2 className="section-title">Get in Touch</h2>
          <p className="section-subtitle">
            Connect via email, LinkedIn, phone, or download a copy of my CV.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-cards">
            <div className="contact-item glass">
              <div className="contact-item-left">
                <span className="contact-icon neu-raised-sm" aria-hidden="true">
                  <Mail size={18} />
                </span>
                <div>
                  <div className="contact-label">Email</div>
                  <a href={`mailto:${profile.email}`} className="contact-value">
                    {profile.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>

            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="contact-item glass"
            >
              <div className="contact-item-left">
                <span className="contact-icon neu-raised-sm" aria-hidden="true">
                  <LinkedInIcon size={18} />
                </span>
                <div>
                  <div className="contact-label">LinkedIn</div>
                  <div className="contact-value">{profile.linkedinDisplay}</div>
                </div>
              </div>
              <ExternalLink size={16} color="var(--text-muted)" />
            </a>

            <a href={`tel:${profile.mobile}`} className="contact-item glass">
              <div className="contact-item-left">
                <span className="contact-icon neu-raised-sm" aria-hidden="true">
                  <Phone size={18} />
                </span>
                <div>
                  <div className="contact-label">Mobile</div>
                  <div className="contact-value">{profile.mobile}</div>
                </div>
              </div>
              <span className="pill-tag neu-raised-sm">{profile.location}</span>
            </a>

            <div className="contact-item glass">
              <div className="contact-item-left">
                <span className="contact-icon neu-raised-sm" aria-hidden="true">
                  <MapPin size={18} />
                </span>
                <div>
                  <div className="contact-label">Curriculum Vitae (PDF)</div>
                  <div className="contact-value">Avneet Kaur Bhogal — Resume</div>
                </div>
              </div>
              <a
                href={profile.cvDownloadUrl}
                download={profile.cvFileName}
                className="btn btn-primary btn-sm"
              >
                <Download size={14} />
                Download CV
              </a>
            </div>
          </div>

          <form className="contact-panel glass" onSubmit={handleComposeSubmit}>
            <div>
              <h3 className="contact-panel-title">Send a Note</h3>
              <p className="project-desc" style={{ marginTop: '0.25rem' }}>
                Opens a pre-filled draft in your default email app addressed to {profile.email}.
              </p>
            </div>

            <div className="form-grid">
              <div className="field-group">
                <label htmlFor="contact-name" className="field-label">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  className="field-input neu-inset"
                  placeholder="Your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label htmlFor="contact-email" className="field-label">
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  className="field-input neu-inset"
                  placeholder="name@company.com"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="field-group">
              <label htmlFor="contact-subject" className="field-label">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                className="field-input neu-inset"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>

            <div className="field-group">
              <label htmlFor="contact-message" className="field-label">
                Message
              </label>
              <textarea
                id="contact-message"
                required
                className="field-textarea neu-inset"
                placeholder="Share role details, internship inquiry, or collaboration context..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
              <button type="submit" className="btn btn-primary">
                <Send size={15} />
                Compose Email
              </button>
              {submittedNotice && (
                <span style={{ fontSize: 'var(--text-xs)', color: 'var(--accent-primary)', fontWeight: 600 }}>
                  Email draft opened in your mail client.
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
