import React from 'react';

interface SectionHeadingProps {
  badge?: string;
  title: string;
  description?: string;
  centered?: boolean;
  theme?: 'light' | 'dark';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  badge,
  title,
  description,
  centered = true,
  theme = 'light',
  className = '',
}) => {
  const isDark = theme === 'dark';

  return (
    <div className={`mb-12 md:mb-16 reveal-on-scroll ${centered ? 'text-center mx-auto' : 'text-left'} max-w-3xl ${className}`}>
      {badge && (
        <div
          className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase mb-4 ${
            isDark
              ? 'bg-emerald-primary/20 text-gold-light border border-gold/30'
              : 'bg-forest-100 text-forest-800 border border-forest-200'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-gold" />
          {badge}
        </div>
      )}
      <h2
        className={`font-serif text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight ${
          isDark ? 'text-ivory' : 'text-forest-900'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base md:text-lg leading-relaxed ${
            isDark ? 'text-ivory/80' : 'text-charcoal-muted'
          }`}
        >
          {description}
        </p>
      )}
      <div className={`mt-5 flex items-center gap-2 ${centered ? 'justify-center' : 'justify-start'}`}>
        <span className="h-[2px] w-12 bg-gold rounded-full" />
        <span className="h-[2px] w-3 bg-emerald-primary rounded-full" />
      </div>
    </div>
  );
};
