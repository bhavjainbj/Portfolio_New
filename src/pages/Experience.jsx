import React, { useState } from "react";
import { profile } from "../data/profile";

export default function Experience() {
  const [active, setActive] = useState(0);
  const exp = profile.experience;
  const current = exp[active];

  return (
    <section className="section">
      <style>{`
        /* ── Fix: push content below the fixed navbar ── */
        .section { padding-top: 100px; }

        .exp-layout{display:grid;grid-template-columns:240px 1fr;gap:0;border:1px solid var(--border);border-radius:12px;overflow:hidden;background:var(--surface)}
        .exp-tabs{border-right:1px solid var(--border);display:flex;flex-direction:column}
        .exp-tab{padding:20px 24px;border:none;background:none;text-align:left;cursor:none;transition:all 0.2s;border-bottom:1px solid var(--border);position:relative}
        .exp-tab:last-child{border-bottom:none}
        .exp-tab.active{background:rgba(0,255,179,0.04)}
        .exp-tab.active::before{content:'';position:absolute;left:0;top:0;bottom:0;width:2px;background:var(--neon)}
        .exp-tab-co{font-family:var(--font-display);font-weight:700;font-size:0.95rem;color:var(--text);transition:color 0.2s}
        .exp-tab.active .exp-tab-co{color:var(--neon)}
        .exp-tab-period{font-family:var(--font-mono);font-size:10px;color:var(--text-muted);letter-spacing:0.05em;margin-top:4px}
        .exp-content{padding:40px 48px}
        .exp-role{font-family:var(--font-display);font-size:1.6rem;font-weight:800;margin-bottom:4px}
        .exp-meta{font-family:var(--font-mono);font-size:12px;color:var(--text-muted);letter-spacing:0.04em;margin-bottom:20px;display:flex;gap:16px}
        .exp-desc{color:var(--text-dim);line-height:1.75;margin-bottom:28px;font-size:0.95rem}
        .exp-achievements{list-style:none;display:flex;flex-direction:column;gap:12px;margin-bottom:28px}
        .exp-achievements li{display:flex;gap:12px;align-items:flex-start;font-size:0.9rem;color:var(--text-dim)}
        .exp-achievements li::before{content:'▸';color:var(--neon);flex-shrink:0;margin-top:1px}
        .exp-tech{display:flex;flex-wrap:wrap;gap:8px}

        @media(max-width:768px){
          .section { padding-top: 90px; }
          .exp-layout{grid-template-columns:1fr}
          .exp-tabs{flex-direction:row;overflow-x:auto;border-right:none;border-bottom:1px solid var(--border)}
          .exp-tab{min-width:140px;border-bottom:none;border-right:1px solid var(--border)}
          .exp-tab.active::before{left:0;right:0;top:auto;bottom:0;width:auto;height:2px}
          .exp-content{padding:28px 24px}
        }
      `}</style>
      <div className="container">
        <div className="section-label reveal reveal-1">Career</div>
        <h2 className="section-title reveal reveal-2">
          Where I've <span className="glow">Worked</span>
        </h2>
        <p className="section-subtitle reveal reveal-3">
          Building products that scale at some of the world's best engineering
          teams.
        </p>

        <div className="exp-layout reveal reveal-4">
          <div className="exp-tabs">
            {exp.map((e, i) => (
              <button
                key={e.id}
                className={`exp-tab ${active === i ? "active" : ""}`}
                onClick={() => setActive(i)}
              >
                <div className="exp-tab-co">{e.company}</div>
                <div className="exp-tab-period">{e.period}</div>
              </button>
            ))}
          </div>

          <div className="exp-content" key={active}>
            <div style={{ animation: "pageEnter 0.4s ease forwards" }}>
              <div className="exp-role">
                {current.role} <span style={{ color: "var(--neon)" }}>@</span>{" "}
                {current.company}
              </div>
              <div className="exp-meta">
                <span>{current.period}</span>
                <span>·</span>
                <span>{current.location}</span>
              </div>
              <p className="exp-desc">{current.description}</p>
              <ul className="exp-achievements">
                {current.achievements.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>
              <div className="exp-tech">
                {current.tech.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: "64px",
            padding: "40px",
            background: "var(--surface)",
            border: "1px solid var(--border)",
            borderRadius: "12px",
          }}
          className="reveal reveal-5"
        >
          <div className="section-label">Education</div>
          <div
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.4rem",
              fontWeight: "700",
              margin: "12px 0 6px",
            }}
          >
            {profile.education.degree}
          </div>
          <div
            style={{
              color: "var(--neon)",
              fontFamily: "var(--font-mono)",
              fontSize: "14px",
            }}
          >
            {profile.education.school} · {profile.education.year}
          </div>
          <div
            style={{
              color: "var(--text-muted)",
              fontFamily: "var(--font-mono)",
              fontSize: "12px",
              marginTop: "8px",
            }}
          >
            {profile.education.honors}
          </div>
        </div>
      </div>
    </section>
  );
}
