import { motion, useReducedMotion, type Variants } from 'framer-motion';

interface LoggedLinesProps {
  lines: string[];
  className?: string;
  delay?: number;
  stagger?: number;
  once?: boolean;
  as?: 'p' | 'div' | 'span';
  lineClassName?: string;
}

const containerVariants: Variants = {
  hidden: {},
  visible: (stagger: number) => ({
    transition: {
      staggerChildren: stagger,
    },
  }),
};

const lineVariants: Variants = {
  hidden: {
    y: 6,
    opacity: 0,
  },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 25,
      mass: 0.6,
    },
  },
};

export default function LoggedLines({
  lines,
  className = '',
  delay = 0,
  stagger = 0.12,
  once = true,
  as: Tag = 'div',
  lineClassName = '',
}: LoggedLinesProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <Tag className={className}>
        {lines.map((line, i) => (
          <span key={i} className={`block ${lineClassName}`}>
            {line}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <motion.div
      className={className}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: '-40px' }}
      custom={stagger}
      style={{ transitionDelay: `${delay}s` }}
    >
      {lines.map((line, i) => (
        <motion.span
          key={i}
          variants={lineVariants}
          className={`block ${lineClassName}`}
        >
          {line}
        </motion.span>
      ))}
    </motion.div>
  );
}
