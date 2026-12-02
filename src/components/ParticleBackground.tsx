import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const ParticleBackground = () => {
  const particlesRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      particlesRef.current.forEach((particle) => {
        if (!particle) return;
        gsap.set(particle, {
          width: Math.random() * 3 + 1,
          height: Math.random() * 3 + 1,
          opacity: Math.random(),
          left: Math.random() * window.innerWidth,
          top: Math.random() * (window.innerHeight + 1),
        });

        gsap.to(particle, {
          y: window.innerHeight,
          duration: Math.random() * 10 + 10,
          opacity: 0,
          repeat: -1,
          ease: 'none',
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      {[...Array(100)].map((_, i) => (
        <div
          key={i}
          ref={(el) => {
            if (el) particlesRef.current[i] = el;
          }}
          className="absolute rounded-full bg-white"
        />
      ))}
    </div>
  );
};

export default ParticleBackground;
