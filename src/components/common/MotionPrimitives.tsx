import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { useCalmMode } from '../../hooks/useCalmMode';
import { cn } from '../../utils/cn';

gsap.registerPlugin(ScrollTrigger);

export function ScrollReveal({
  children,
  className,
  delay = 0,
  y = 14,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const { isCalmMode } = useCalmMode();

  return (
    <motion.div
      initial={isCalmMode ? false : { opacity: 0.95, y: Math.min(y, 10) }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.02 }}
      transition={{ duration: isCalmMode ? 0 : 0.38, delay: isCalmMode ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedCounter({
  value,
  className,
}: {
  value: number;
  className?: string;
}) {
  const { isCalmMode } = useCalmMode();
  const [displayValue, setDisplayValue] = useState<number>(value);
  const elRef = useRef<HTMLSpanElement | null>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    if (isCalmMode || !elRef.current) {
      setDisplayValue(value);
      return;
    }

    const startValue = value <= 5 ? 1 : Math.max(1, Math.round(value * 0.55));
    const el = elRef.current;

    const runAnimation = () => {
      if (hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;
      const counter = { current: startValue };
      gsap.to(counter, {
        current: value,
        duration: 0.7,
        ease: 'power2.out',
        onUpdate: () => {
          setDisplayValue(Math.round(counter.current));
        },
        onComplete: () => {
          setDisplayValue(value);
        },
      });
    };

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 1.05) {
      runAnimation();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          runAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, isCalmMode]);

  return (
    <span ref={elRef} className={cn('tabular-nums', className)}>
      {displayValue}
    </span>
  );
}
