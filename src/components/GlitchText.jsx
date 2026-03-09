import { useState, useEffect, useRef } from 'react';

const CHARS = '!<>-_\\/[]{}—=+*^?#@$%&ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

export default function GlitchText({
  text,
  className = '',
  style = {},
  tag: Tag = 'span',
  scramble = true,
  speed = 30,
  revealSpeed = 0.5,
}) {
  const [displayed, setDisplayed] = useState(text);
  const intervalRef = useRef(null);
  const iterRef = useRef(0);
  const isHoveredRef = useRef(false);

  // Keep displayed in sync if text prop changes externally (and not mid-animation)
  useEffect(() => {
    if (!isHoveredRef.current) {
      setDisplayed(text);
    }
  }, [text]);

  const startScramble = () => {
    if (!scramble) return;
    isHoveredRef.current = true;
    iterRef.current = 0;

    // Clear any leftover interval
    clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      // Safety: if hover was cancelled mid-animation, stop and reset
      if (!isHoveredRef.current) {
        clearInterval(intervalRef.current);
        setDisplayed(text);
        return;
      }

      setDisplayed(
        text
          .split('')
          .map((char, i) => {
            if (char === ' ') return ' ';
            if (i < iterRef.current) return text[i]; // already revealed
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join('')
      );

      iterRef.current += revealSpeed;

      if (iterRef.current >= text.length) {
        clearInterval(intervalRef.current);
        setDisplayed(text); // ensure final text is exact
      }
    }, speed);
  };

  const stopScramble = () => {
    isHoveredRef.current = false;
    clearInterval(intervalRef.current);
    setDisplayed(text); // immediately restore original text on mouse leave
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <Tag
      className={className}
      style={{
        cursor: scramble ? 'default' : undefined,
        display: 'inline-block',
        ...style,
      }}
      onMouseEnter={startScramble}
      onMouseLeave={stopScramble}
    >
      {displayed}
    </Tag>
  );
}