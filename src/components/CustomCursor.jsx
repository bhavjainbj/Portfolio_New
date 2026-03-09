import React, { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const pos = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const raf = useRef(null);

  useEffect(() => {
    // Don't run on touch devices — no mouse to track
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const onMove = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      }
    };
    const loop = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.12;
      ring.current.y += (pos.current.y - ring.current.y) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.current.x}px, ${ring.current.y}px) translate(-50%, -50%)`;
      }
      raf.current = requestAnimationFrame(loop);
    };
    const onEnter = () => setHovered(true);
    const onLeave = () => setHovered(false);
    document.addEventListener('mousemove', onMove);
    raf.current = requestAnimationFrame(loop);
    const observer = new MutationObserver(() => {
      document.querySelectorAll('a, button, [data-cursor]').forEach(el => {
        el.addEventListener('mouseenter', onEnter);
        el.addEventListener('mouseleave', onLeave);
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      document.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf.current);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <style>{`
        .cursor-dot {
          position: fixed; top: 0; left: 0;
          width: 6px; height: 6px;
          background: #00ffb3; border-radius: 50%;
          pointer-events: none; z-index: 99999;
          will-change: transform;
          box-shadow: 0 0 10px #00ffb3, 0 0 20px rgba(0,255,179,0.5);
          transition: width 0.2s, height 0.2s;
        }
        .cursor-ring {
          position: fixed; top: 0; left: 0;
          width: 36px; height: 36px;
          border: 1.5px solid rgba(0,255,179,0.5); border-radius: 50%;
          pointer-events: none; z-index: 99998;
          will-change: transform;
          transition: width 0.25s, height 0.25s, border-color 0.25s;
        }
        .cursor-dot.hovered { width: 10px; height: 10px; background: #00c8ff; box-shadow: 0 0 14px #00c8ff; }
        .cursor-ring.hovered { width: 56px; height: 56px; border-color: rgba(0,200,255,0.4); }
        @media (max-width: 768px) {
          .cursor-dot, .cursor-ring { display: none; }
          body, * { cursor: auto !important; }
        }
      `}</style>
      <style>{`
        @media (min-width: 769px) { body, * { cursor: none; } }
        @media (max-width: 768px) { body, * { cursor: auto !important; } }
      `}</style>
      <div ref={dotRef} className={`cursor-dot ${hovered ? 'hovered' : ''}`} />
      <div ref={ringRef} className={`cursor-ring ${hovered ? 'hovered' : ''}`} />
    </>
  );
}