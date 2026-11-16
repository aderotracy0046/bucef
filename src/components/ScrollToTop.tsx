import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * ScrollToTop + global scroll-reveal wiring.
 * Runs on every route change.
 */
export const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Scroll to top on route change
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });

    // After a short delay (to let new page content render), set up scroll-reveal observers
    const timer = setTimeout(() => {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReduced) {
        document.querySelectorAll('.reveal-on-scroll').forEach((el) => el.classList.add('revealed'));
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('revealed');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
      );

      document.querySelectorAll('.reveal-on-scroll').forEach((el) => observer.observe(el));

      // Cleanup returned from timer callback is not straightforward; store ref instead
      (window as any).__bucefRevealObserver?.disconnect();
      (window as any).__bucefRevealObserver = observer;
    }, 80);

    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
};
