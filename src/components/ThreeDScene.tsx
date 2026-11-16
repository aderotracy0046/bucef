import React, { useEffect, useRef, useState } from 'react';

interface ThreeDSceneProps {
  className?: string;
  interactive?: boolean;
}

export const ThreeDScene: React.FC<ThreeDSceneProps> = ({
  className = '',
  interactive = true,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState({ x: -15, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const animRef = useRef<number>(0);
  const autoRotY = useRef(0);
  const prefersReducedMotion = typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

  // Auto rotation
  useEffect(() => {
    if (prefersReducedMotion) return;
    let last = performance.now();
    const animate = (now: number) => {
      const delta = (now - last) / 1000;
      last = now;
      if (!isHovered) {
        autoRotY.current += delta * 30;
        setRotation((r) => ({ x: r.x, y: autoRotY.current }));
      }
      animRef.current = requestAnimationFrame(animate);
    };
    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, [isHovered, prefersReducedMotion]);

  // Mouse tilt
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * -40;
    const y = ((e.clientX - rect.left) / rect.width - 0.5) * 60;
    autoRotY.current = y;
    setRotation({ x, y });
  };

  return (
    <div
      ref={containerRef}
      className={`relative flex items-center justify-center cursor-grab select-none ${className}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ perspective: '800px' }}
    >
      <div
        style={{
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          transformStyle: 'preserve-3d',
          transition: isHovered ? 'transform 0.05s ease-out' : 'none',
          width: '240px',
          height: '240px',
          position: 'relative',
        }}
      >
        {/* Core Icosahedron-like shape using CSS */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Central sphere */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              width: '130px',
              height: '130px',
              borderRadius: '50%',
              background: 'radial-gradient(circle at 35% 35%, #248a65, #123D32)',
              boxShadow: '0 0 40px rgba(25,122,88,0.5), inset 0 0 20px rgba(0,0,0,0.3)',
            }}
          />

          {/* Wireframe Outer Ring */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%) rotateX(70deg)',
              width: '210px',
              height: '210px',
              borderRadius: '50%',
              border: '1.5px dashed rgba(198,161,91,0.5)',
              animation: prefersReducedMotion ? 'none' : 'spin-slow 8s linear infinite',
            }}
          />
          {/* Second orbit ring */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%) rotateX(30deg) rotateY(45deg)',
              width: '185px',
              height: '185px',
              borderRadius: '50%',
              border: '2px solid rgba(198,161,91,0.6)',
              boxShadow: '0 0 10px rgba(198,161,91,0.2)',
              animation: prefersReducedMotion ? 'none' : 'spin-reverse 6s linear infinite',
            }}
          />
          {/* Gold orbit dot on ring */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '15px',
              transform: 'translateX(-50%)',
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, #dfc285, #C6A15B)',
              boxShadow: '0 0 10px rgba(198,161,91,0.8)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              right: '10px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, #dfc285, #C6A15B)',
              boxShadow: '0 0 8px rgba(198,161,91,0.8)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: '10px',
              bottom: '30px',
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, #dfc285, #C6A15B)',
              boxShadow: '0 0 7px rgba(198,161,91,0.8)',
            }}
          />

          {/* Logo inner glow */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              width: '60px',
              height: '60px',
              opacity: 0.7,
            }}
          >
            <img src="./logo-icon.svg" alt="" aria-hidden="true" style={{ width: '100%', height: '100%' }} />
          </div>
        </div>
      </div>

      {/* Floating Particles (purely CSS) */}
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            width: `${4 + (i % 3) * 2}px`,
            height: `${4 + (i % 3) * 2}px`,
            background: i % 2 === 0 ? '#C6A15B' : '#197A58',
            opacity: 0.6 + (i % 3) * 0.1,
            left: `${10 + i * 10}%`,
            top: `${15 + (i * 7) % 70}%`,
            boxShadow: i % 2 === 0 ? '0 0 6px rgba(198,161,91,0.6)' : '0 0 6px rgba(25,122,88,0.5)',
            animation: prefersReducedMotion ? 'none' : `float-particle ${3 + i * 0.4}s ease-in-out ${i * 0.3}s infinite alternate`,
          }}
        />
      ))}

      {/* Interaction hint */}
      {interactive && (
        <div
          className={`absolute bottom-0 text-xs font-medium tracking-wider text-gold-light/80 px-3 py-1 rounded-full bg-forest-950/60 backdrop-blur-sm border border-gold/20 transition-opacity duration-300 pointer-events-none ${
            isHovered ? 'opacity-100' : 'opacity-40'
          }`}
        >
          Hover to interact
        </div>
      )}

      {/* Inline keyframes */}
      <style>{`
        @keyframes spin-slow {
          from { transform: translate(-50%, -50%) rotateX(70deg) rotateZ(0deg); }
          to { transform: translate(-50%, -50%) rotateX(70deg) rotateZ(360deg); }
        }
        @keyframes spin-reverse {
          from { transform: translate(-50%, -50%) rotateX(30deg) rotateY(45deg) rotateZ(0deg); }
          to { transform: translate(-50%, -50%) rotateX(30deg) rotateY(45deg) rotateZ(-360deg); }
        }
        @keyframes float-particle {
          from { transform: translateY(0px) scale(1); }
          to { transform: translateY(-12px) scale(1.2); }
        }
      `}</style>
    </div>
  );
};
