import type { CSSProperties, ElementType, ReactNode } from 'react';
import { motion } from 'framer-motion';

type MotionTag = 'div' | 'section' | 'header' | 'nav' | 'article' | 'span' | 'p' | 'h1' | 'h2' | 'h3';

const motionElementCache = new Map<MotionTag, ElementType>();

function getMotionComponent(tag: MotionTag): ElementType {
  let comp = motionElementCache.get(tag);
  if (!comp) {
    comp = motion.create(tag);
    motionElementCache.set(tag, comp);
  }
  return comp;
}

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  as?: MotionTag;
  className?: string;
  style?: CSSProperties;
}

export function FadeIn({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  as = 'div',
  className,
  style,
}: FadeInProps) {
  const Component = getMotionComponent(as);

  return (
    <Component
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
      style={style}
    >
      {children}
    </Component>
  );
}
