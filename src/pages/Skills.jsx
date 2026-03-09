import { useEffect, useRef } from 'react';
import SectionReveal from '../components/SectionReveal';

const skillGroups = [
  {
    category: 'Frontend',
    icon: '🖥️',
    color: '#00f5d4',
    skills: [
      { name: 'React / Next.js', level: 95 },
      { name: 'TypeScript', level: 90 },
    ],
  },
  {
    category: 'Backend',
    icon: '⚙️',
    color: '#7b2fff',
    skills: [
      { name: 'Node.js', level: 92 },
      { name: 'C#', level: 85 },
      { name: '.Net Framework', level: 88 },
      { name: 'ASP.NET Web API', level: 80 },
    ],
  },
  {
    category: 'AI Tools',
    icon: '🤖',
    color: '#ff2d78',
    skills: [      
      { name: 'Google ADK', level: 85 },
      { name: 'MCP', level: 65 },
      { name: 'Agentic AI', level: 80 },
    ],
  },
  {
    category: 'Other Tools and Methods',
    icon: '🛠️',
    color: '#f5a623',
    skills: [
      { name: 'Google ADK', level: 75 },
      { name: 'Git / GitHub', level: 95 },
      { name: 'Agile / Scrum', level: 90 },
      { name: 'System Design', level: 82 },
      { name: 'PowerAutomate', level: 84 },
      { name: 'Figma / Design', level: 70 },
    ],
  },
];

const techIcons = [
  'MCP', 'Agentic AI', 'React', 'TypeScript', 'Node.js', 'Redis', 'Next.js',
  'Azure', 'Git', 'PowerAutomate', 'Google ADK',
];

function SkillBar({ name, level, color, delay }) {
  const barRef = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && barRef.current) {
        setTimeout(() => {
          if (barRef.current) barRef.current.style.width = `${level}%`;
        }, delay * 1000);
        obs.disconnect();
      }
    }, { threshold: 0.1 });
    if (barRef.current) obs.observe(barRef.current.parentElement);
    return () => obs.disconnect();
  }, [level, delay]);

  return (
    <div className="skill-row">
      <div className="skill-name-row">
        <span className="skill-name">{name}</span>
        <span className="skill-level" style={{ color }}>{level}%</span>
      </div>
      <div className="skill-track">
        <div
          ref={barRef}
          className="skill-fill"
          style={{
            width: '0%',
            background: `linear-gradient(90deg, ${color}, ${color}88)`,
            boxShadow: `0 0 12px ${color}44`,
            transition: 'width 1.2s cubic-bezier(0.16,1,0.3,1)',
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <>
      <style>{`
        .skills-page { min-height: 100vh; padding: 140px 40px 80px; max-width: 1100px; margin: 0 auto; position: relative; z-index: 1; }
        .page-header { margin-bottom: 72px; }
        .page-tag { font-family: 'DM Mono', monospace; font-size: 0.75rem; color: #00f5d4; letter-spacing: 3px; text-transform: uppercase; margin-bottom: 16px; display: flex; align-items: center; gap: 12px; }
        .page-tag::before { content: ''; display: inline-block; width: 40px; height: 1px; background: #00f5d4; }
        .page-title { font-family: 'Syne', sans-serif; font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 800; letter-spacing: -1px; }
        .page-title em { font-style: normal; background: linear-gradient(135deg, #00f5d4, #7b2fff); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .skills-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(460px, 1fr)); gap: 32px; margin-bottom: 72px; }
        .skill-group { background: rgba(14,14,26,0.9); border: 1px solid rgba(255,255,255,0.07); border-radius: 20px; padding: 32px; transition: border-color 0.3s; }
        .skill-group:hover { border-color: rgba(0,245,212,0.15); }
        .group-header { display: flex; align-items: center; gap: 12px; margin-bottom: 28px; }
        .group-icon { font-size: 1.4rem; }
        .group-title { font-family: 'Syne', sans-serif; font-size: 1.1rem; font-weight: 700; color: #e8e8f0; }
        .group-line { flex: 1; height: 1px; background: rgba(255,255,255,0.07); }
        .skill-row { margin-bottom: 16px; }
        .skill-name-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; }
        .skill-name { font-family: 'Outfit', sans-serif; font-size: 0.875rem; color: #9090a0; }
        .skill-level { font-family: 'DM Mono', monospace; font-size: 0.72rem; }
        .skill-track { height: 4px; background: rgba(255,255,255,0.06); border-radius: 2px; overflow: hidden; }
        .skill-fill { height: 100%; border-radius: 2px; }
        .tech-wall { margin-top: 16px; }
        .tech-wall-title { font-family: 'Syne', sans-serif; font-size: 1.4rem; font-weight: 700; color: #e8e8f0; margin-bottom: 8px; }
        .tech-wall-sub { font-size: 0.875rem; color: #6b6b80; margin-bottom: 32px; }
        .tech-pills { display: flex; flex-wrap: wrap; gap: 12px; }
        .tech-pill { font-family: 'DM Mono', monospace; font-size: 0.78rem; background: rgba(14,14,26,0.9); border: 1px solid rgba(255,255,255,0.08); color: #9090a0; padding: 10px 20px; border-radius: 10px; letter-spacing: 0.5px; transition: all 0.25s; cursor: default; }
        .tech-pill:hover { border-color: rgba(0,245,212,0.4); color: #00f5d4; background: rgba(0,245,212,0.05); transform: translateY(-2px); }
        @media (max-width: 900px) { .skills-grid { grid-template-columns: 1fr; } }
        @media (max-width: 768px) { .skills-page { padding: 120px 24px 60px; } }
      `}</style>

      <div className="skills-page page-transition">
        <SectionReveal>
          <div className="page-header">
            <div className="page-tag">Expertise</div>
            <h1 className="page-title">Technical <em>Skills</em></h1>
          </div>
        </SectionReveal>

        <div className="skills-grid">
          {skillGroups.map((group, i) => (
            <SectionReveal key={group.category} delay={i * 0.1}>
              <div className="skill-group">
                <div className="group-header">
                  <span className="group-icon">{group.icon}</span>
                  <span className="group-title">{group.category}</span>
                  <div className="group-line" />
                </div>
                {group.skills.map((s, j) => (
                  <SkillBar key={s.name} {...s} color={group.color} delay={0.1 + j * 0.08} />
                ))}
              </div>
            </SectionReveal>
          ))}
        </div>

        <SectionReveal delay={0.3}>
          <div className="tech-wall">
            <div className="tech-wall-title">Full Tech Stack</div>
            <div className="tech-wall-sub">Technologies I work with regularly</div>
            <div className="tech-pills">
              {techIcons.map(t => <span key={t} className="tech-pill">{t}</span>)}
            </div>
          </div>
        </SectionReveal>
      </div>
    </>
  );
}
