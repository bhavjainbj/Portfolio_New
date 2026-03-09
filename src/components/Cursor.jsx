import { useEffect, useRef } from 'react';

export default function Cursor() {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const follower = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${e.clientX - 6}px, ${e.clientY - 6}px)`;
      }
    };
    window.addEventListener('mousemove', move);

    let raf;
    const animate = () => {
      follower.current.x += (pos.current.x - follower.current.x) * 0.12;
      follower.current.y += (pos.current.y - follower.current.y) * 0.12;
      if (followerRef.current) {
        followerRef.current.style.transform = `translate(${follower.current.x - 20}px, ${follower.current.y - 20}px)`;
      }
      raf = requestAnimationFrame(animate);
    };
    animate();

    const onEnter = () => {
      cursorRef.current?.classList.add('hovered');
      followerRef.current?.classList.add('hovered');
    };
    const onLeave = () => {
      cursorRef.current?.classList.remove('hovered');
      followerRef.current?.classList.remove('hovered');
    };

    document.querySelectorAll('a, button, [data-hover]').forEach(el => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });

    return () => {
      window.removeEventListener('mousemove', move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <style>{`
        .cursor-dot {
          position: fixed; top: 0; left: 0; width: 12px; height: 12px;
          background: #00f5d4; border-radius: 50%; pointer-events: none;
          z-index: 99999; transition: transform 0.1s ease, width 0.2s, height 0.2s, background 0.2s;
          mix-blend-mode: difference;
        }
        .cursor-ring {
          position: fixed; top: 0; left: 0; width: 40px; height: 40px;
          border: 1.5px solid rgba(0,245,212,0.5); border-radius: 50%;
          pointer-events: none; z-index: 99998;
          transition: width 0.3s, height 0.3s, border-color 0.3s;
        }
        .cursor-dot.hovered { width: 6px; height: 6px; background: #ff2d78; }
        .cursor-ring.hovered { width: 60px; height: 60px; border-color: rgba(255,45,120,0.6); }
      `}</style>
      <div className="cursor-dot" ref={cursorRef} />
      <div className="cursor-ring" ref={followerRef} />
    </>
  );
}
