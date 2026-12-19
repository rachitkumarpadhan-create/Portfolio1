import { useMemo, useRef, type CSSProperties } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';

interface AnimatedCharProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function AnimatedChar({ char, progress, range }: AnimatedCharProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span aria-hidden="true" className="opacity-20 select-none">
        {char}
      </span>
      <motion.span
        style={{ opacity }}
        className="absolute inset-0"
      >
        {char}
      </motion.span>
    </span>
  );
}

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: CSSProperties;
}

export function AnimatedText({ text, className = '', style }: AnimatedTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const { words, totalChars } = useMemo(() => {
    const splitWords = text.split(' ');
    let cursor = 0;
    const mapped = splitWords.map((word, wordIdx) => {
      const chars = Array.from(word).map((char) => {
        const index = cursor;
        cursor += 1;
        return { char, index };
      });
      if (wordIdx < splitWords.length - 1) {
        cursor += 1;
      }
      return { word, chars };
    });
    return { words: mapped, totalChars: Math.max(cursor, 1) };
  }, [text]);

  return (
    <p ref={containerRef} className={className} style={style} aria-label={text}>
      {words.map((wordObj, wordIdx) => (
        <span key={`${wordObj.word}-${wordIdx}`} className="inline-block whitespace-nowrap">
          {wordObj.chars.map(({ char, index }) => {
            const start = index / totalChars;
            const end = Math.min((index + 1) / totalChars, 1);
            return (
              <AnimatedChar
                key={`${index}-${char}`}
                char={char}
                progress={scrollYProgress}
                range={[start, end]}
              />
            );
          })}
          {wordIdx < words.length - 1 ? <span>&nbsp;</span> : null}
        </span>
      ))}
    </p>
  );
}
