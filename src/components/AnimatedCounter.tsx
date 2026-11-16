import React, { useEffect, useRef, useState } from 'react';

interface AnimatedCounterProps {
  target: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  category?: string;
  description?: string;
  typeBadge?: string;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  duration = 2000,
  prefix = '',
  suffix = '',
  label,
  category,
  description,
  typeBadge,
}) => {
  const [count, setCount] = useState<number>(0);
  const [hasAnimated, setHasAnimated] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          // Check reduced motion
          if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setCount(target);
            return;
          }

          let startTime: number | null = null;
          const animate = (currentTime: number) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);
            // Ease out cubic
            const easeOutProgress = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(easeOutProgress * target));

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setCount(target);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );

    const currentElem = containerRef.current;
    if (currentElem) observer.observe(currentElem);

    return () => {
      if (currentElem) observer.unobserve(currentElem);
    };
  }, [target, duration, hasAnimated]);

  return (
    <div
      ref={containerRef}
      className="relative p-6 md:p-8 rounded-2xl glass-card border border-gold/20 hover:border-gold/50 transition-all duration-300 hover:shadow-elevated group"
    >
      <div className="flex items-center justify-between mb-3">
        {category && (
          <span className="text-xs uppercase tracking-wider font-semibold text-emerald-primary">
            {category}
          </span>
        )}
        {typeBadge && (
          <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-forest-100 text-forest-800 border border-forest-200">
            {typeBadge}
          </span>
        )}
      </div>

      <div className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-forest-900 group-hover:text-emerald-primary transition-colors duration-300">
        <span>{prefix}</span>
        <span>{count.toLocaleString()}</span>
        <span className="text-gold font-normal">{suffix}</span>
      </div>

      <h3 className="mt-3 text-lg font-semibold text-charcoal">{label}</h3>

      {description && (
        <p className="mt-2 text-sm text-charcoal-muted leading-relaxed">
          {description}
        </p>
      )}

      {/* Decorative Corner Accent */}
      <div className="absolute top-0 right-0 w-12 h-12 overflow-hidden rounded-tr-2xl pointer-events-none">
        <div className="absolute -top-6 -right-6 w-12 h-12 bg-gold/15 rotate-45 transform group-hover:scale-125 transition-transform duration-300" />
      </div>
    </div>
  );
};
