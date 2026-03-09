import { useState } from 'react';
import SectionReveal from '../components/SectionReveal';
import emailjs from '@emailjs/browser';

// ─── YOUR EMAILJS CREDENTIALS ─────────────────────────────────────────────────
// 1. Go to https://www.emailjs.com and sign up (free)
// 2. Add an Email Service (Gmail) → copy the Service ID
// 3. Create an Email Template → copy the Template ID
// 4. Go to Account → API Keys → copy your Public Key
const EMAILJS_SERVICE_ID  = 'service_dyjgu09';   // e.g. 'service_abc123'
const EMAILJS_TEMPLATE_ID = 'template_2aafooj';  // e.g. 'template_xyz789'
const EMAILJS_PUBLIC_KEY  = 'SgZm7ZP3G6Ez3VXp7';   // e.g. 'aBcDeFgHiJkLmNoP'
// ──────────────────────────────────────────────────────────────────────────────

// Your EmailJS template should contain these variables:
//   From Name:    {{from_name}}
//   From Email:   {{from_email}}
//   Subject:      {{subject}}
//   Message:      {{message}}
//   Reply To:     {{from_email}}

const socials = [
  {
    label: 'GitHub', handle: '@bhavjainbj',
    href: 'https://github.com/bhavjainbj/bhavjainbj',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn', handle: 'Bhavya Jain',
    href: 'https://www.linkedin.com/in/bhavjain08/',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: 'Email', handle: 'heyitsbhav@gmail.com',
    href: 'mailto:heyitsbhav@gmail.com',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M2 7l10 7 10-7" />
      </svg>
    ),
  },
];

export default function Contact() {
  const [form, setForm]       = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent]       = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name:  form.name,
          from_email: form.email,
          subject:    form.subject || '(No subject)',
          message:    form.message,
          to_email:   'heyitsbhav@gmail.com',  // used if your template has {{to_email}}
        },
        EMAILJS_PUBLIC_KEY
      );
      setSent(true);
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      console.error('EmailJS error:', err);
      setError('Something went wrong. Please try emailing me directly at heyitsbhav@gmail.com');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        .contact-page { min-height: 100vh; padding: 140px 40px 80px; max-width: 1100px; margin: 0 auto; position: relative; z-index: 1; }
        .page-header { margin-bottom: 72px; }
        .page-tag { font-family: 'DM Mono', monospace; font-size: 0.75rem; color: #00f5d4; letter-spacing: 3px; text-transform: uppercase; margin-bottom: 16px; display: flex; align-items: center; gap: 12px; }
        .page-tag::before { content: ''; display: inline-block; width: 40px; height: 1px; background: #00f5d4; }
        .page-title { font-family: 'Syne', sans-serif; font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 800; letter-spacing: -1px; }
        .page-title em { font-style: normal; background: linear-gradient(135deg, #00f5d4, #7b2fff); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .contact-layout { display: grid; grid-template-columns: 1fr 1.3fr; gap: 64px; align-items: start; }
        .contact-intro { font-size: 1rem; color: #6b6b80; line-height: 1.8; margin-bottom: 40px; }
        .contact-intro strong { color: #e8e8f0; font-weight: 500; }
        .availability { background: rgba(0,245,212,0.06); border: 1px solid rgba(0,245,212,0.2); border-radius: 12px; padding: 20px 24px; margin-bottom: 40px; display: flex; align-items: center; gap: 12px; }
        .avail-dot { width: 10px; height: 10px; border-radius: 50%; background: #00f5d4; animation: pulse-glow 2s ease-in-out infinite; flex-shrink: 0; }
        .avail-text { font-family: 'DM Mono', monospace; font-size: 0.78rem; color: #00f5d4; letter-spacing: 0.5px; }
        .social-list { display: flex; flex-direction: column; gap: 12px; }
        .social-item { display: flex; align-items: center; gap: 16px; padding: 16px 20px; background: rgba(14,14,26,0.8); border: 1px solid rgba(255,255,255,0.07); border-radius: 12px; transition: all 0.25s; text-decoration: none; }
        .social-item:hover { border-color: rgba(0,245,212,0.3); background: rgba(0,245,212,0.04); transform: translateX(4px); }
        .social-icon { width: 40px; height: 40px; border-radius: 10px; background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08); display: flex; align-items: center; justify-content: center; color: #9090a0; flex-shrink: 0; transition: all 0.25s; }
        .social-item:hover .social-icon { border-color: rgba(0,245,212,0.3); color: #00f5d4; background: rgba(0,245,212,0.08); }
        .social-label { font-family: 'DM Mono', monospace; font-size: 0.65rem; color: #6b6b80; letter-spacing: 1px; text-transform: uppercase; }
        .social-handle { font-family: 'Outfit', sans-serif; font-size: 0.9rem; color: #e8e8f0; }
        .contact-form-wrap { background: rgba(14,14,26,0.9); border: 1px solid rgba(255,255,255,0.07); border-radius: 24px; padding: 40px; }
        .form-group { margin-bottom: 20px; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        .form-label { font-family: 'DM Mono', monospace; font-size: 0.7rem; color: #6b6b80; letter-spacing: 1.5px; text-transform: uppercase; display: block; margin-bottom: 8px; }
        .form-input, .form-textarea { width: 100%; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 10px; padding: 13px 16px; color: #e8e8f0; font-family: 'Outfit', sans-serif; font-size: 0.9rem; transition: all 0.25s; outline: none; box-sizing: border-box; }
        .form-input::placeholder, .form-textarea::placeholder { color: rgba(255,255,255,0.2); }
        .form-input:focus, .form-textarea:focus { border-color: rgba(0,245,212,0.4); background: rgba(0,245,212,0.03); box-shadow: 0 0 0 3px rgba(0,245,212,0.06); }
        .form-textarea { resize: vertical; min-height: 130px; }
        .submit-btn { width: 100%; padding: 14px; border-radius: 10px; background: linear-gradient(135deg, #00f5d4, #7b2fff); color: #000; font-family: 'Syne', sans-serif; font-weight: 700; font-size: 0.9rem; letter-spacing: 1px; text-transform: uppercase; cursor: pointer; transition: all 0.3s; border: none; box-shadow: 0 0 30px rgba(0,245,212,0.2); display: flex; align-items: center; justify-content: center; gap: 10px; }
        .submit-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 0 50px rgba(0,245,212,0.4); }
        .submit-btn:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
        .error-banner { background: rgba(255,80,80,0.08); border: 1px solid rgba(255,80,80,0.25); border-radius: 10px; padding: 14px 16px; margin-bottom: 20px; font-family: 'DM Mono', monospace; font-size: 0.78rem; color: #ff6b6b; line-height: 1.6; }
        .success-state { text-align: center; padding: 40px 20px; }
        .success-icon { font-size: 3rem; margin-bottom: 16px; }
        .success-title { font-family: 'Syne', sans-serif; font-size: 1.4rem; font-weight: 700; color: #00f5d4; margin-bottom: 8px; }
        .success-text { font-size: 0.9rem; color: #6b6b80; }
        .spinner { width: 16px; height: 16px; border: 2px solid rgba(0,0,0,0.3); border-top-color: #000; border-radius: 50%; animation: spin 0.7s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes pulse-glow { 0%,100% { box-shadow: 0 0 0 0 rgba(0,245,212,0.4); } 50% { box-shadow: 0 0 0 6px rgba(0,245,212,0); } }
        @media (max-width: 900px) { .contact-layout { grid-template-columns: 1fr; } }
        @media (max-width: 768px) { .contact-page { padding: 120px 24px 60px; } .form-row { grid-template-columns: 1fr; } }
      `}</style>

      <div className="contact-page page-transition">
        <SectionReveal>
          <div className="page-header">
            <div className="page-tag">Say Hello</div>
            <h1 className="page-title">Get In <em>Touch</em></h1>
          </div>
        </SectionReveal>

        <div className="contact-layout">
          <SectionReveal delay={0.1}>
            <div className="contact-info">
              <p className="contact-intro">
                I'm always open to discussing <strong>new projects</strong>, creative ideas, or
                opportunities to be part of an <strong>ambitious team</strong>. Whether you have a
                question or just want to say hi — my inbox is always open!
              </p>
              <div className="availability">
                <div className="avail-dot" />
                <span className="avail-text">Available for new opportunities · Open to relocation</span>
              </div>
              <div className="social-list">
                {socials.map(s => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="social-item">
                    <div className="social-icon">{s.icon}</div>
                    <div>
                      <div className="social-label">{s.label}</div>
                      <div className="social-handle">{s.handle}</div>
                    </div>
                    <span style={{ marginLeft: 'auto', color: '#6b6b80', fontSize: '0.8rem' }}>→</span>
                  </a>
                ))}
              </div>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.2}>
            <div className="contact-form-wrap">
              {sent ? (
                <div className="success-state">
                  <div className="success-icon">🚀</div>
                  <div className="success-title">Message Sent!</div>
                  <div className="success-text">Thanks for reaching out. I'll get back to you within 24 hours.</div>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  {error && <div className="error-banner">⚠ {error}</div>}
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">Name</label>
                      <input className="form-input" placeholder="John Doe" required
                        value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Email</label>
                      <input className="form-input" type="email" placeholder="john@example.com" required
                        value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Subject</label>
                    <input className="form-input" placeholder="Job Opportunity / Collaboration / Hello"
                      value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Message</label>
                    <textarea className="form-textarea" placeholder="Tell me about your project or what you have in mind..." required
                      value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
                  </div>
                  <button type="submit" className="submit-btn" disabled={loading}>
                    {loading ? <><div className="spinner" /> Sending...</> : <>Send Message →</>}
                  </button>
                </form>
              )}
            </div>
          </SectionReveal>
        </div>
      </div>
    </>
  );
}