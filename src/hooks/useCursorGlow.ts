import { useEffect, useRef } from 'react';
import { useCMS } from '@/context/CMSContext';

export function useCursorGlow() {
  const { data } = useCMS();
  const glowRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number>(0);
  const posRef = useRef({ x: -200, y: -200 });

  useEffect(() => {
    if (!data.animations.cursorGlow) return;

    const glow = document.createElement('div');
    glow.style.cssText = `
      position: fixed;
      width: 200px;
      height: 200px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(45,212,74,0.08) 0%, transparent 70%);
      pointer-events: none;
      z-index: 9999;
      transform: translate(-50%, -50%);
      will-change: transform;
      transition: opacity 0.3s ease;
    `;
    document.body.appendChild(glow);
    glowRef.current = glow;

    const handleMouseMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
    };

    const updatePosition = () => {
      const { x, y } = posRef.current;
      glow.style.left = `${x}px`;
      glow.style.top = `${y}px`;
      glow.style.opacity = '1';
      rafRef.current = requestAnimationFrame(updatePosition);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    rafRef.current = requestAnimationFrame(updatePosition);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafRef.current);
      glow.remove();
    };
  }, [data.animations.cursorGlow]);
}
