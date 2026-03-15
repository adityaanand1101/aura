import React, { useEffect, useRef, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

interface CountUpProps {
  targetValue: number;

  prefix?: string;
  suffix?: string;
}

const CountUp: React.FC<CountUpProps> = ({ targetValue, prefix = '', suffix = '' }) => {
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      {
        root: null,
        rootMargin: '0px',
        threshold: 0.5, // Trigger when 50% of the component is in view
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  const count = useSpring(0, { mass: 1, stiffness: 100, damping: 20 });
  const displayCount = useTransform(count, latest => {
    if (!inView) return 0; // Don't animate until in view
    return Math.round(latest);
  });

  useEffect(() => {
    if (inView) {
      count.set(targetValue);
    }
  }, [inView, targetValue, count]);

  return (
    <span ref={ref}>
      {prefix}
      <motion.span>{displayCount}</motion.span>
      {suffix}
    </span>
  );
};

export default CountUp;
