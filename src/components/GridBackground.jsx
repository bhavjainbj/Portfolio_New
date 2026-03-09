import React from 'react';

const GridBackground = () => (
  <>
    {/* Grid lines */}
    <div style={{
      position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
      backgroundImage: `
        linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)
      `,
      backgroundSize: '80px 80px',
    }} />

    {/* Radial glow top left */}
    <div style={{
      position: 'fixed', top: '-20vh', left: '-10vw',
      width: '60vw', height: '60vh',
      background: 'radial-gradient(ellipse, rgba(0,255,136,0.04) 0%, transparent 70%)',
      pointerEvents: 'none', zIndex: 0,
    }} />

    {/* Radial glow bottom right */}
    <div style={{
      position: 'fixed', bottom: '-20vh', right: '-10vw',
      width: '50vw', height: '50vh',
      background: 'radial-gradient(ellipse, rgba(0,180,255,0.04) 0%, transparent 70%)',
      pointerEvents: 'none', zIndex: 0,
    }} />

    {/* Grain overlay */}
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1, pointerEvents: 'none',
      opacity: 0.025,
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
      backgroundSize: '200px 200px',
    }} />
  </>
);

export default GridBackground;
