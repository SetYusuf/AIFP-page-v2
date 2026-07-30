import { useState } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'framer-motion';
import {
  Leaf,
  Bug,
  CloudSun,
  Mic,
  WifiOff,
  Languages,
} from 'lucide-react';
import StampReveal from './StampReveal';

const features = [
  {
    icon: Leaf,
    title: 'Plant Identification',
    description:
      'Point your camera at any plant and get instant identification and care information.',
  },
  {
    icon: Bug,
    title: 'Crop Disease Detection',
    description:
      'Spot early signs of disease and get treatment recommendations before it spreads.',
  },
  {
    icon: CloudSun,
    title: 'Soil & Weather Insights',
    description:
      'Understand your local conditions with AI-powered analysis and forecasts.',
  },
  {
    icon: Mic,
    title: 'Voice-First Interface',
    description:
      'Ask questions by voice in your own language — no typing needed.',
  },
  {
    icon: WifiOff,
    title: 'Offline Mode',
    description:
      'Works entirely without internet. Download once, use anywhere.',
  },
  {
    icon: Languages,
    title: 'Multilingual Support',
    description:
      'Speak your language. AI Vision Assistant understands dozens of languages and dialects.',
  },
];

/* Dog-ear fold overlay */
function DogEar({ size = 28 }: { size?: number }) {
  return (
    <div
      className="absolute top-0 right-0 z-10 pointer-events-none"
      style={{ width: size, height: size }}
    >
      <div
        className="w-full h-full"
        style={{
          background: `linear-gradient(225deg, #FAF8F1 50%, #E4EFE3 50%)`,
        }}
      />
    </div>
  );
}

/* Stitch-tag that appears on hover */
function HoverStitchTag() {
  return (
    <motion.div
      className="absolute bottom-3 left-3 z-20 flex flex-col items-start"
      initial={{ opacity: 0, scale: 0.85, rotate: -8 }}
      animate={{ opacity: 1, scale: 1, rotate: -1 }}
      exit={{ opacity: 0, scale: 0.85, rotate: -8 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25, mass: 0.8 }}
    >
      {/* Twine stitch */}
      <div
        className="w-7 h-[2px] mb-0.5"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, #3FC95A 0, #3FC95A 3px, transparent 3px, transparent 6px)',
        }}
      />
      {/* Tag */}
      <div
        className="bg-sprout-bright text-milk text-[9px] font-mono font-medium px-1.5 py-0.5 rounded-[2px]"
        style={{ transform: 'rotate(-1deg)' }}
      >
        LOGGED
      </div>
    </motion.div>
  );
}

/* Feature card */
function FeatureCard({
  feature,
  index,
}: {
  feature: (typeof features)[0];
  index: number;
}) {
  const [hovered, setHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const Icon = feature.icon;

  return (
    <StampReveal delay={index * 0.08} className="h-full">
      <motion.div
        className="relative bg-milk border border-husk p-6 sm:p-8 h-full overflow-hidden"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        animate={
          prefersReducedMotion
            ? {}
            : hovered
            ? { y: -3 }
            : { y: 0 }
        }
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      >
        {/* Dog-ear fold (always visible) */}
        <DogEar />

        {/* Hover stitch tag (bottom-left, opposite to fold) */}
        <AnimatePresence>
          {hovered && <HoverStitchTag />}
        </AnimatePresence>

        {/* Icon */}
        <div className="w-12 h-12 rounded-lg bg-husk/50 flex items-center justify-center mb-4">
          <Icon className="w-6 h-6 text-sprout" />
        </div>

        {/* Title */}
        <h3 className="font-display font-800 text-lg sm:text-xl tracking-tight text-sprout mb-2">
          {feature.title}
        </h3>

        {/* Description */}
        <p className="text-sprout-deep text-sm sm:text-base leading-relaxed font-body">
          {feature.description}
        </p>
      </motion.div>
    </StampReveal>
  );
}

export default function Features() {
  return (
    <section id="features" className="py-20 sm:py-28 bg-milk">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <StampReveal className="text-center mb-16">
          <span className="inline-block font-mono text-xs font-medium text-sprout-deep tracking-wider border border-husk px-2 py-1 rounded-[2px] mb-4"
            style={{ transform: 'rotate(-0.5deg)' }}
          >
            [ WHAT IT DOES ]
          </span>
          <h2 className="font-display font-900 text-3xl sm:text-4xl md:text-5xl tracking-tight text-sprout">
            Built for the Field
          </h2>
        </StampReveal>

        {/* Feature grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
