import { useState } from 'react';
import SectionReveal from '../components/SectionReveal';

const projects = [
  {
    title: 'NexusFlow',
    desc: 'A real-time collaborative project management platform with AI-powered task prioritization, WebSocket sync, and Kanban boards. Powers 500+ teams.',
    tags: ['React', 'Node.js', 'Socket.io', 'OpenAI', 'PostgreSQL'],
    category: 'Full Stack',
    color: '#00f5d4',
    gradient: 'linear-gradient(135deg, rgba(0,245,212,0.1), rgba(123,47,255,0.05))',
    metrics: ['500+ Teams', '99.9% Uptime', '< 50ms Latency'],
    github: '#',
    live: '#',
    featured: true,
  },
  {
    title: 'CipherVault',
    desc: 'End-to-end encrypted file storage and sharing solution with zero-knowledge architecture. Military-grade AES-256 encryption with client-side key management.',
    tags: ['TypeScript', 'React', 'Web Crypto API', 'AWS S3', 'Redis'],
    category: 'Security',
    color: '#7b2fff',
    gradient: 'linear-gradient(135deg, rgba(123,47,255,0.1), rgba(255,45,120,0.05))',
    metrics: ['10k+ Files', 'AES-256', 'Zero-Knowledge'],
    github: '#',
    live: '#',
    featured: true,
  },
  {
    title: 'PulseMetrics',
    desc: 'Developer analytics dashboard that tracks code quality, deployment frequency, and team velocity. Integrates with GitHub, Jira, and Slack.',
    tags: ['Next.js', 'Python', 'FastAPI', 'ClickHouse', 'D3.js'],
    category: 'Analytics',
    color: '#ff2d78',
    gradient: 'linear-gradient(135deg, rgba(255,45,120,0.1), rgba(245,166,35,0.05))',
    metrics: ['50+ Integrations', 'Real-time', '1M+ Events/day'],
    github: '#',
    live: '#',
    featured: true,
  },
  {
    title: 'SwiftCart',
    desc: 'Headless e-commerce engine with dynamic pricing, inventory management, and multi-currency support. Built for scale.',
    tags: ['React', 'GraphQL', 'Stripe', 'Elasticsearch'],
    category: 'E-commerce',
    color: '#f5a623',
    gradient: 'linear-gradient(135deg, rgba(245,166,35,0.1), transparent)',
    metrics: ['$2M+ Transactions', '40+ Countries'],
    github: '#',
    live: '#',
    featured: false,
  },
  {
    title: 'DevBridge CLI',
    desc: 'Open-source CLI tool for scaffolding microservices with best practices baked in. 1.2k GitHub stars.',
    tags: ['Node.js', 'CLI', 'Docker', 'Open Source'],
    category: 'DevTools',
    color: '#00d4ff',
    gradient: 'linear-gradient(135deg, rgba(0,212,255,0.1), transparent)',
    metrics: ['1.2k ⭐ Stars', '200+ Forks', '30+ Contributors'],
    github: '#',
    live: null,
    featured: false,
  },
  {
    title: 'MLens Studio',
    desc: 'Visual ML pipeline builder with drag-and-drop interface for data scientists. No-code training and deployment.',
    tags: ['Python', 'React', 'TensorFlow', 'FastAPI'],
    category: 'ML/AI',
    color: '#7b2fff',
    gradient: 'linear-gradient(135deg, rgba(123,47,255,0.1), transparent)',
    metrics: ['Visual Builder', 'Auto-Deploy', '10+ Models'],
    github: '#',
    live: '#',
    featured: false,
  },
];

const FILTERS = ['All', 'Full Stack', 'Security', 'Analytics', 'DevTools', 'ML/AI', 'E-commerce'];

export default function Projects() {
  const [filter, setFilter] = useState('All');

  const filtered = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <>
      <style>{`
        .projects-page { min-height: 100vh; padding: 140px 40px 80px; max-width: 1100px; margin: 0 auto; position: relative; z-index: 1; }
        .page-header { margin-bottom: 48px; }
        .page-tag { font-family: 'DM Mono', monospace; font-size: 0.75rem; color: #00f5d4; letter-spacing: 3px; text-transform: uppercase; margin-bottom: 16px; display: flex; align-items: center; gap: 12px; }
        .page-tag::before { content: ''; display: inline-block; width: 40px; height: 1px; background: #00f5d4; }
        .page-title { font-family: 'Syne', sans-serif; font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 800; letter-spacing: -1px; line-height: 1.05; }
        .page-title em { font-style: normal; background: linear-gradient(135deg, #00f5d4, #7b2fff); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .filter-bar { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 48px; }
        .filter-btn { font-family: 'DM Mono', monospace; font-size: 0.72rem; padding: 7px 16px; border-radius: 20px; border: 1px solid rgba(255,255,255,0.1); color: #6b6b80; transition: all 0.2s; letter-spacing: 0.5px; cursor: none; }
        .filter-btn:hover { border-color: rgba(0,245,212,0.3); color: #00f5d4; }
        .filter-btn.active { border-color: #00f5d4; color: #00f5d4; background: rgba(0,245,212,0.08); }
        .projects-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 24px; }
        .project-card { background: rgba(14,14,26,0.9); border: 1px solid rgba(255,255,255,0.07); border-radius: 20px; padding: 28px; transition: all 0.35s; position: relative; overflow: hidden; display: flex; flex-direction: column; }
        .project-card::before { content: ''; position: absolute; inset: 0; opacity: 0; transition: opacity 0.35s; border-radius: 20px; }
        .project-card:hover { transform: translateY(-6px); border-color: rgba(0,245,212,0.2); }
        .project-card:hover::before { opacity: 1; }
        .project-card.featured { grid-column: span 1; }
        .project-header { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 16px; }
        .project-cat { font-family: 'DM Mono', monospace; font-size: 0.65rem; padding: 4px 10px; border-radius: 20px; border: 1px solid; letter-spacing: 1px; text-transform: uppercase; }
        .project-links { display: flex; gap: 8px; }
        .project-link { width: 32px; height: 32px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: center; color: #6b6b80; transition: all 0.2s; font-size: 0.85rem; }
        .project-link:hover { border-color: rgba(0,245,212,0.4); color: #00f5d4; background: rgba(0,245,212,0.05); }
        .project-title { font-family: 'Syne', sans-serif; font-size: 1.3rem; font-weight: 700; color: #e8e8f0; margin-bottom: 10px; }
        .project-desc { font-size: 0.875rem; color: #6b6b80; line-height: 1.7; margin-bottom: 20px; flex: 1; }
        .project-metrics { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 20px; }
        .metric-chip { font-family: 'DM Mono', monospace; font-size: 0.65rem; color: #9090a0; background: rgba(255,255,255,0.04); padding: 4px 10px; border-radius: 6px; letter-spacing: 0.5px; }
        .project-tags { display: flex; flex-wrap: wrap; gap: 6px; }
        .project-tag { font-family: 'DM Mono', monospace; font-size: 0.65rem; color: #6b6b80; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); padding: 3px 10px; border-radius: 4px; letter-spacing: 0.3px; }
        @media (max-width: 768px) { .projects-page { padding: 120px 24px 60px; } }
      `}</style>

      <div className="projects-page page-transition">
        <SectionReveal>
          <div className="page-header">
            <div className="page-tag">Portfolio</div>
            <h1 className="page-title">Selected <em>Projects</em></h1>
          </div>
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <div className="filter-bar">
            {FILTERS.map(f => (
              <button key={f} className={`filter-btn ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>
        </SectionReveal>

        <div className="projects-grid">
          {filtered.map((p, i) => (
            <SectionReveal key={p.title} delay={i * 0.07}>
              <div className="project-card" style={{ background: p.gradient }}>
                <div className="project-header">
                  <span className="project-cat" style={{ borderColor: `${p.color}44`, color: p.color }}>{p.category}</span>
                  <div className="project-links">
                    <a href={p.github} className="project-link" title="GitHub" target="_blank" rel="noreferrer">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
                    </a>
                    {p.live && (
                      <a href={p.live} className="project-link" title="Live Demo" target="_blank" rel="noreferrer">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15,3 21,3 21,9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                      </a>
                    )}
                  </div>
                </div>
                <div className="project-title">{p.title}</div>
                <div className="project-desc">{p.desc}</div>
                <div className="project-metrics">
                  {p.metrics.map(m => <span key={m} className="metric-chip">{m}</span>)}
                </div>
                <div className="project-tags">
                  {p.tags.map(t => <span key={t} className="project-tag">{t}</span>)}
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </>
  );
}
