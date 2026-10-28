import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../utils/helpers.js';

// Counts from 0 up to `value` once, so stats feel like they are being tallied.
export default function CountUp({ value = 0, duration = 700 }) {
  const [n, setN] = useState(prefersReducedMotion() ? value : 0);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setN(value);
      return undefined;
    }
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      setN(Math.round(value * (1 - (1 - p) ** 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value, duration]);

  return <>{n}</>;
}
