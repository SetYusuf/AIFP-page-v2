import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Camera, MessageSquare, Lightbulb, Wifi } from 'lucide-react';
import StampReveal from './StampReveal';

const steps = [
  {
    icon: Camera,
    label: 'Point',
    entry: 'ENTRY 01',
    description:
      'Open the app and point your camera at anything you want to understand.',
  },
  {
    icon: MessageSquare,
    label: 'Ask',
    entry: 'ENTRY 02',
    description:
      'Type or speak your question in your own language.',
  },
  {
    icon: Lightbulb,
    label: 'Learn',
    entry: 'ENTRY 03',
    description:
      'Get clear, instant answers with actionable guidance.',
  },
  {
    icon: Wifi,
    label: 'Anywhere',
    entry: 'ENTRY 04',
    description:
      'Works offline. No signal, no data, no problem.',
  },
];

function StepCard({
  step,
  index,
}: {
  step: (typeof steps)[0];
  index: number;
}) {
  const Icon = step.icon;

  return (
    <StampReveal delay={index * 0.12} className="flex flex-col items-center text-center">
      {/* Step number circle */}
      <div className="w-16 h-16 rounded-full border-2 border-sprout bg-milk flex items-center justify-center mb-4">
        <Icon className="w-7 h-7 text-sprout" />
      </div>

      {/* Entry label */}
      <span
        className="inline-block font-mono text-[10px] font-medium text-sprout-deep tracking-wider border border-husk px-2 py-0.5 rounded-[2px] mb-2"
        style={{ transform: `rotate(${index % 2 === 0 ? -0.8 : 0.8}deg)` }}
      >
        [ {step.entry} ]
      </span>

      {/* Step title */}
      <h3 className="font-display font-800 text-xl tracking-tight text-sprout mb-2">
        {step.label}
      </h3>

      {/* Description */}
      <p className="text-sprout-deep text-sm leading-relaxed font-body max-w-[220px]">
        {step.description}
      </p>
    </StampReveal>
  );
}

export default function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.8', 'end 0.4'],
  });

  const lineProgress = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="py-20 sm:py-28 bg-milk"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <StampReveal className="text-center mb-16">
          <span
            className="inline-block font-mono text-xs font-medium text-sprout-deep tracking-wider border border-husk px-2 py-1 rounded-[2px] mb-4"
            style={{ transform: 'rotate(-0.5deg)' }}
          >
            [ HOW IT WORKS ]
          </span>
          <h2 className="font-display font-900 text-3xl sm:text-4xl md:text-5xl tracking-tight text-sprout">
            Four Steps. No Signal Needed.
          </h2>
        </StampReveal>

        {/* Steps with connecting stitch line */}
        <div className="relative">
          {/* Desktop stitch line (horizontal) */}
          <div className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-[2px] z-0">
            {/* Background track */}
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(90deg, #E4EFE3 0, #E4EFE3 8px, transparent 8px, transparent 16px)',
                backgroundSize: '100% 2px',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
              }}
            />
            {/* Filled portion */}
            <motion.div
              className="absolute top-0 left-0 h-full"
              style={{
                width: prefersReducedMotion ? '100%' : lineProgress,
                backgroundImage:
                  'repeating-linear-gradient(90deg, #3FC95A 0, #3FC95A 8px, transparent 8px, transparent 16px)',
                backgroundSize: '100% 2px',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
              }}
            />
          </div>

          {/* Mobile stitch line (vertical) — simpler, just a static dashed line */}
          <div className="lg:hidden absolute left-8 top-8 bottom-8 w-[2px] z-0"
            style={{
              backgroundImage:
                'repeating-linear-gradient(180deg, #E4EFE3 0, #E4EFE3 8px, transparent 8px, transparent 16px)',
            }}
          />

          {/* Step cards */}
          <div className="relative z-10 grid lg:grid-cols-4 gap-8 lg:gap-4">
            {steps.map((step, i) => (
              <StepCard key={step.label} step={step} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
