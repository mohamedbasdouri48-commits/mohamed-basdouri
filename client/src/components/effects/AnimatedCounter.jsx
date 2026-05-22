import { useEffect, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

export default function AnimatedCounter({ value, suffix = '', className }) {
  const [display, setDisplay] = useState(0);
  const num = parseInt(String(value).replace(/\D/g, ''), 10) || 0;
  const spring = useSpring(0, { stiffness: 60, damping: 20 });

  useEffect(() => {
    spring.set(num);
    const unsub = spring.on('change', (v) => setDisplay(Math.round(v)));
    return unsub;
  }, [num, spring]);

  const formatted = typeof value === 'string' && value.includes('K')
    ? `${(display / 1000).toFixed(display >= 1000 ? 0 : 1)}K`.replace('.0K', 'K')
    : display.toLocaleString();

  return (
    <motion.span className={className} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      {typeof value === 'string' && value.includes('K') ? (num >= 1000 ? `${Math.round(display / 1000)}K+` : value) : formatted}
      {suffix}
    </motion.span>
  );
}
