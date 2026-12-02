import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    const isDesktop =
      window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!isDesktop) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }
      const target = e.target;
      if (target instanceof Element) {
        const isClickable = Boolean(
          target.closest('a, button, input, textarea, select, [role="button"], [data-cursor="pointer"]')
        );
        setInteractive(isClickable);
      }
    };

    const onLeave = () => setVisible(false);

    const loop = () => {
      ringX += (mouseX - ringX) * 0.14;
      ringY += (mouseY - ringY) * 0.14;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden lg:block" aria-hidden="true">
      <div
        ref={ringRef}
        className={`fixed left-0 top-0 rounded-full border border-[#C9A24B]/65 transition-[width,height,background-color,opacity] duration-300 ease-out will-change-transform ${
          visible ? 'opacity-100' : 'opacity-0'
        } ${interactive ? 'h-11 w-11 bg-[#C9A24B]/12' : 'h-7 w-7 bg-transparent'}`}
      />
      <div
        ref={dotRef}
        className={`fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-[#C9A24B] transition-opacity duration-200 will-change-transform ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
