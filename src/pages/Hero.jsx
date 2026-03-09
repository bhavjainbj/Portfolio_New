import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { profile } from '../data/profile';

function ParticleCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animId;
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);
    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      size: Math.random() * 1.5 + 0.5,
      alpha: Math.random() * 0.4 + 0.1,
    }));
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0,255,179,${p.alpha})`;
        ctx.fill();
      });
      particles.forEach((a, i) => {
        particles.slice(i + 1).forEach(b => {
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 120) {
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(0,255,179,${0.05 * (1 - dist/120)})`;
            ctx.lineWidth = 0.5; ctx.stroke();
          }
        });
      });
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => { window.removeEventListener('resize', resize); cancelAnimationFrame(animId); };
  }, []);
  return <canvas ref={canvasRef} style={{ position:'fixed',inset:0,pointerEvents:'none',zIndex:0,opacity:0.6 }} />;
}

function TypewriterText({ texts }) {
  const elRef = useRef(null);
  useEffect(() => {
    let i = 0, j = 0, deleting = false, timeout;
    const current = () => texts[i % texts.length];
    const type = () => {
      const el = elRef.current; if (!el) return;
      if (!deleting) {
        el.textContent = current().slice(0, ++j);
        if (j === current().length) { deleting = true; timeout = setTimeout(type, 2000); return; }
      } else {
        el.textContent = current().slice(0, --j);
        if (j === 0) { deleting = false; i++; }
      }
      timeout = setTimeout(type, deleting ? 40 : 80);
    };
    timeout = setTimeout(type, 800);
    return () => clearTimeout(timeout);
  }, []);
  return <span ref={elRef} style={{ color:'var(--neon)',fontFamily:'var(--font-mono)',fontSize:'clamp(1rem,2vw,1.2rem)',borderRight:'2px solid var(--neon)',paddingRight:'3px',animation:'blink 0.8s step-end infinite' }} />;
}

export default function Hero() {
  const navigate = useNavigate();
  return (
    <section className="section" style={{ display:'flex',alignItems:'center',minHeight:'100vh' }}>
      <style>{`
        @keyframes blink{0%,100%{border-color:var(--neon)}50%{border-color:transparent}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
        @keyframes scanline{0%{top:-5%}100%{top:110%}}
        .hero-scanline{position:absolute;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,rgba(0,255,179,0.15),transparent);animation:scanline 7s linear infinite;pointer-events:none}
        .hero-badge{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;background:rgba(0,255,179,0.06);border:1px solid rgba(0,255,179,0.2);border-radius:100px;font-family:var(--font-mono);font-size:11px;color:var(--neon);letter-spacing:0.08em;margin-bottom:28px}
        .badge-dot{width:6px;height:6px;border-radius:50%;background:var(--neon);box-shadow:0 0 8px var(--neon);animation:blink 1.5s ease-in-out infinite}
        .hero-name{font-family:var(--font-display);font-size:clamp(3.5rem,9vw,7.5rem);font-weight:800;line-height:0.95;letter-spacing:-0.04em;margin-bottom:8px}
        .hero-name .outline{-webkit-text-stroke:1.5px var(--neon);color:transparent;text-shadow:0 0 60px rgba(0,255,179,0.15)}
        .hero-desc{font-size:1.05rem;color:var(--text-dim);max-width:520px;line-height:1.75;margin:24px 0 40px}
        .hero-actions{display:flex;gap:16px;flex-wrap:wrap;margin-bottom:64px}
        .hero-stats{display:flex;gap:40px;flex-wrap:wrap;padding-top:40px;border-top:1px solid var(--border)}
        .stat-val{font-family:var(--font-display);font-size:2rem;font-weight:800;color:var(--neon)}
        .stat-lbl{font-size:11px;color:var(--text-muted);font-family:var(--font-mono);letter-spacing:0.06em;margin-top:2px}
        .hero-scroll{position:absolute;bottom:40px;left:50%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:8px;font-family:var(--font-mono);font-size:10px;color:var(--text-muted);letter-spacing:0.15em;text-transform:uppercase;animation:float 2.5s ease-in-out infinite}
        .scroll-line{width:1px;height:40px;background:linear-gradient(to bottom,var(--neon),transparent)}
        .hero-orb{width:300px;height:300px;border-radius:50%;background:radial-gradient(circle at 35% 35%,rgba(0,255,179,0.12),rgba(0,200,255,0.04) 50%,transparent 70%);border:1px solid rgba(0,255,179,0.1);position:relative;animation:float 4s ease-in-out infinite}
        .hero-orb::before,.hero-orb::after{content:'';position:absolute;border-radius:50%;border:1px solid rgba(0,255,179,0.06)}
        .hero-orb::before{inset:-28px}.hero-orb::after{inset:-56px}
        .orb-inner{position:absolute;inset:40px;border-radius:50%;background:radial-gradient(circle,rgba(0,200,255,0.08),transparent);border:1px dashed rgba(0,200,255,0.1);animation:float 3s ease-in-out infinite reverse}
        .hero-grid{display:grid;grid-template-columns:1.1fr 0.9fr;gap:80px;align-items:center}
        @media(max-width:900px){.hero-grid{grid-template-columns:1fr}.hero-right{display:none}}
      `}</style>
      <ParticleCanvas />
      <div className="grid-bg" />
      <div className="container" style={{ width:'100%',position:'relative',zIndex:1 }}>
        <div className="hero-scanline" />
        <div className="hero-grid">
          <div>
            <div className="hero-badge reveal reveal-1"><span className="badge-dot" />Available for new opportunities</div>
            <div className="hero-name reveal reveal-2">
              <div>{profile.name.split(' ')[0]}</div>
              <div className="outline">{profile.name.split(' ')[1]}</div>
            </div>
            <div style={{ marginTop:'16px' }} className="reveal reveal-3">
              <TypewriterText texts={['Senior Software Engineer','Systems Architect','Open Source Builder','Full-Stack Developer']} />
            </div>
            <p className="hero-desc reveal reveal-4">{profile.bio}</p>
            <div className="hero-actions reveal reveal-5">
              <button className="btn btn-primary" onClick={() => navigate('/projects')}>View Projects →</button>
              <button className="btn btn-ghost" onClick={() => navigate('/contact')}>Get In Touch</button>
              <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-ghost">GitHub ↗</a>
            </div>
            <div className="hero-stats reveal reveal-6">
              {[{val:'6+',lbl:'Years Experience'},{val:'50+',lbl:'Projects Shipped'},{val:'3',lbl:'FAANG Companies'},{val:'7k+',lbl:'GitHub Stars'}].map(s=>(
                <div key={s.lbl}><div className="stat-val">{s.val}</div><div className="stat-lbl">{s.lbl}</div></div>
              ))}
            </div>
          </div>
          <div className="hero-right reveal reveal-3" style={{ display:'flex',alignItems:'center',justifyContent:'center' }}>
            <div className="hero-orb">
              <div className="orb-inner" />
              <div style={{ position:'absolute',inset:0,display:'flex',alignItems:'center',justifyContent:'center',flexDirection:'column',gap:'6px' }}>
                <div style={{ fontFamily:'var(--font-mono)',fontSize:'28px',fontWeight:'700',color:'var(--neon)',textShadow:'0 0 30px var(--neon)' }}>
                  {profile.name.split(' ').map(w=>w[0]).join('')}
                </div>
                <div style={{ fontFamily:'var(--font-mono)',fontSize:'9px',color:'var(--text-muted)',letterSpacing:'0.2em' }}>SOFTWARE ENGINEER</div>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-scroll"><span>Scroll</span><div className="scroll-line" /></div>
      </div>
    </section>
  );
}
