import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import GlitchText from "../components/GlitchText";

const roles = [
  "Software Engineer",
  "Problem Solver",
  "Open Source Contributor",
];

export default function Home() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [years] = useState(new Date().getFullYear() - 2023);

  useEffect(() => {
    const role = roles[roleIdx];
    const timeout = setTimeout(
      () => {
        if (!deleting && charIdx < role.length) {
          setCharIdx((c) => c + 1);
        } else if (!deleting && charIdx === role.length) {
          setTimeout(() => setDeleting(true), 1800);
        } else if (deleting && charIdx > 0) {
          setCharIdx((c) => c - 1);
        } else if (deleting && charIdx === 0) {
          setDeleting(false);
          setRoleIdx((i) => (i + 1) % roles.length);
        }
      },
      deleting ? 40 : 80,
    );
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, roleIdx]);

  return (
    <>
      <style>{`
        .home { min-height: 100vh; display: flex; align-items: center; justify-content: center; position: relative; z-index: 1; padding: 100px 40px 60px; }
        .home-inner { max-width: 900px; width: 100%; }
        .home-tag { font-family: 'DM Mono', monospace; font-size: 0.8rem; color: #00f5d4; letter-spacing: 3px; text-transform: uppercase; margin-bottom: 24px; display: flex; align-items: center; gap: 12px; }
        .home-tag::before { content: ''; display: inline-block; width: 40px; height: 1px; background: #00f5d4; }
        .home-name { font-family: 'Syne', sans-serif; font-size: clamp(3rem, 8vw, 7rem); font-weight: 800; line-height: 0.95; letter-spacing: -2px; margin-bottom: 16px; }
        .home-name span { display: block; }
        .name-first { color: #e8e8f0; }
        .name-last { background: linear-gradient(135deg, #00f5d4 0%, #7b2fff 50%, #ff2d78 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; background-size: 200% auto; animation: shimmer 4s linear infinite; }
        .typewriter-row { display: flex; align-items: center; gap: 12px; margin-bottom: 32px; font-family: 'DM Mono', monospace; font-size: clamp(1rem, 2.5vw, 1.3rem); color: #6b6b80; }
        .typewriter-text { color: #e8e8f0; }
        .cursor-blink { display: inline-block; width: 2px; height: 1.2em; background: #00f5d4; animation: blink 1s infinite; vertical-align: middle; }
        .home-bio { font-size: 1.05rem; color: #6b6b80; max-width: 520px; line-height: 1.8; margin-bottom: 48px; }
        .home-bio strong { color: #e8e8f0; font-weight: 500; }
        .home-ctas { display: flex; gap: 16px; flex-wrap: wrap; margin-bottom: 80px; }
        .btn-primary {
          display: inline-flex; align-items: center; gap: 10px;
          background: linear-gradient(135deg, #00f5d4, #7b2fff);
          color: #000; font-family: 'Syne', sans-serif; font-weight: 700;
          font-size: 0.85rem; letter-spacing: 1px; text-transform: uppercase;
          padding: 14px 28px; border-radius: 8px; transition: all 0.3s;
          box-shadow: 0 0 30px rgba(0,245,212,0.25);
        }
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 0 50px rgba(0,245,212,0.4); }
        .btn-secondary {
          display: inline-flex; align-items: center; gap: 10px;
          border: 1px solid rgba(255,255,255,0.15); color: #e8e8f0;
          font-family: 'Syne', sans-serif; font-weight: 600;
          font-size: 0.85rem; letter-spacing: 1px; text-transform: uppercase;
          padding: 14px 28px; border-radius: 8px; transition: all 0.3s;
        }
        .btn-secondary:hover { border-color: rgba(0,245,212,0.4); color: #00f5d4; background: rgba(0,245,212,0.05); transform: translateY(-2px); }
        .home-stats { display: flex; gap: 48px; flex-wrap: wrap; }
        .stat { }
        .stat-num { font-family: 'Syne', sans-serif; font-size: 2.4rem; font-weight: 800; background: linear-gradient(135deg, #00f5d4, #7b2fff); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; line-height: 1; }
        .stat-label { font-family: 'DM Mono', monospace; font-size: 0.72rem; color: #6b6b80; letter-spacing: 2px; text-transform: uppercase; margin-top: 4px; }
        .home-scroll { position: absolute; bottom: 40px; left: 50%; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; gap: 8px; }
        .scroll-line { width: 1px; height: 50px; background: linear-gradient(to bottom, transparent, #00f5d4); animation: float 2s ease-in-out infinite; }
        .scroll-text { font-family: 'DM Mono', monospace; font-size: 0.65rem; color: #6b6b80; letter-spacing: 3px; text-transform: uppercase; writing-mode: vertical-rl; }
        .home-social { position: fixed; left: 32px; bottom: 0; display: flex; flex-direction: column; align-items: center; gap: 16px; z-index: 10; }
        .home-social::after { content: ''; display: block; width: 1px; height: 80px; background: linear-gradient(to bottom, #6b6b80, transparent); }
        .social-link { color: #6b6b80; font-size: 1.1rem; transition: all 0.2s; text-decoration: none; }
        .social-link:hover { color: #00f5d4; transform: translateX(3px); }
        .home-deco { position: absolute; right: 40px; top: 50%; transform: translateY(-50%); z-index: 0; opacity: 0.15; pointer-events: none; }
        .deco-circle { width: 300px; height: 300px; border-radius: 50%; border: 1px solid #00f5d4; animation: pulse-glow 4s ease-in-out infinite; }
        .deco-circle-2 { width: 200px; height: 200px; border-radius: 50%; border: 1px solid #7b2fff; position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); animation: pulse-glow 4s ease-in-out infinite 1s; }
        .deco-circle-3 { width: 100px; height: 100px; border-radius: 50%; background: radial-gradient(circle, rgba(0,245,212,0.1), transparent); position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); }
        @media (max-width: 768px) { .home { padding: 120px 24px 80px; } .home-deco { display: none; } .home-social { display: none; } .home-stats { gap: 32px; } }
      `}</style>

      <section className="home page-transition">
        <div className="home-inner">
          <div className="home-tag">Available for work</div>
          <h1 className="home-name">
            <span className="name-first">Bhavya</span>
            <GlitchText text="Jain" className="name-last" tag="span" />
          </h1>
          <div className="typewriter-row">
            <span>{">"}</span>
            <span className="typewriter-text">
              {roles[roleIdx].substring(0, charIdx)}
            </span>
            <span className="cursor-blink" />
          </div>
          <p className="home-bio">
            Crafting <strong>high-performance solutions</strong> with{" "}
            <strong>{years}+ years of experience</strong>. Passionate about
            clean architecture, scalable systems, and building products that
            users <strong>love to use</strong>.
          </p>
          <div className="home-ctas">
            <Link to="/projects" className="btn-primary">
              View My Work <span>→</span>
            </Link>
            <Link to="/contact" className="btn-secondary">
              Get In Touch
            </Link>
          </div>
          <div className="home-stats">
            <div className="stat">
              <div className="stat-num">{years}+</div>
              <div className="stat-label">Years Exp.</div>
            </div>
            <div className="stat">
              <div className="stat-num">10+</div>
              <div className="stat-label">Projects</div>
            </div>
            <div className="stat">
              <div className="stat-num">5+</div>
              <div className="stat-label">Technologies</div>
            </div>
          </div>
        </div>
        <div className="home-deco">
          <div className="deco-circle">
            <div className="deco-circle-2">
              <div className="deco-circle-3" />
            </div>
          </div>
        </div>
      </section>

      <div className="home-social">
        <a
          href="https://github.com/bhavjainbj/"
          target="_blank"
          rel="noreferrer"
          className="social-link"
          title="GitHub"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
          </svg>
        </a>
        <a
          href="https://www.linkedin.com/in/bhavjain08/"
          target="_blank"
          rel="noreferrer"
          className="social-link"
          title="LinkedIn"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
          </svg>
        </a>
        <a href="mailto:heyitsbhav@gmail.com" className="social-link" title="Email">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="M2 7l10 7 10-7" />
          </svg>
        </a>
      </div>
    </>
  );
}
