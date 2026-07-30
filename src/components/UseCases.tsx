import { useState, useRef, useEffect, useCallback } from 'react';
import {
  motion,
  useReducedMotion,
  useMotionValue,
  animate,
} from 'framer-motion';
import {
  Sprout,
  HeartPulse,
  GraduationCap,
  Compass,
  HandHeart,
} from 'lucide-react';
import StampReveal from './StampReveal';

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */
const useCases = [
  {
    id: 'farmer',
    icon: Sprout,
    label: 'The Farmer',
    entry: 'ENTRY 01',
    title: 'Identify. Diagnose. Treat.',
    description:
      'Identify pests, diagnose crop diseases, and get treatment plans — all without leaving the field. Your almanac that never forgets.',
    detail:
      'Works offline in the field. Voice input in your dialect. No agronomist needed for first response.',
  },
  {
    id: 'health-worker',
    icon: HeartPulse,
    label: 'The Health Worker',
    entry: 'ENTRY 02',
    title: 'Identify. Reference. Refer.',
    description:
      'Quickly identify medicinal plants and reference first-aid information in remote areas. Not a substitute for professional medical advice.',
    detail:
      'Plant identification and general reference only. Always consult a healthcare provider for medical concerns.',
  },
  {
    id: 'student',
    icon: GraduationCap,
    label: 'The Student',
    entry: 'ENTRY 03',
    title: 'Observe. Question. Learn.',
    description:
      'Turn the world into a classroom. Identify plants, animals, and landmarks in real time. Every question answered.',
    detail:
      'Supports curiosity-driven learning. No internet required for core identification features.',
  },
  {
    id: 'traveler',
    icon: Compass,
    label: 'The Traveler',
    entry: 'ENTRY 04',
    title: 'Navigate. Translate. Understand.',
    description:
      'Navigate unfamiliar environments with instant visual translation and identification. Your pocket guide to anywhere.',
    detail:
      'Visual translation and identification work offline. No roaming charges, no dead zones.',
  },
  {
    id: 'elder',
    icon: HandHeart,
    label: 'The Elder',
    entry: 'ENTRY 05',
    title: 'Ask. Listen. Know.',
    description:
      'Simple voice interface and large text make technology accessible to everyone. No typing, no tiny screens.',
    detail:
      "Voice-first design. Large, clear text. Works in your language, not someone else's.",
  },
];

/* ------------------------------------------------------------------ */
/*  Jagged torn-edge clip-path for the fold when tearing              */
/* ------------------------------------------------------------------ */
const TORN_FOLD_CLIP =
  'polygon(0% 0%, 100% 0%, 100% 100%, 88% 88%, 94% 76%, 85% 64%, 92% 52%, 84% 40%, 93% 28%, 86% 16%, 91% 6%, 0% 0%)';

/* ------------------------------------------------------------------ */
/*  PeelableCard — the entire card is one sheet of paper. You grab    */
/*  the top-right corner and the whole note lifts. Let go early and   */
/*  it sticks back down; pull far enough and it peels off to show     */
/*  the next entry. Content is always visible on the paper.           */
/* ------------------------------------------------------------------ */
type CardPhase = 'stamping' | 'idle' | 'dragging' | 'tearing';

function PeelableCard({
  children,
  onTear,
}: {
  children: React.ReactNode;
  onTear: () => void;
}) {
  const prefersReducedMotion = useReducedMotion();

  const [phase, setPhase] = useState<CardPhase>('stamping');
  const [clipTorn, setClipTorn] = useState(false);
  const [showHint, setShowHint] = useState(false);

  /* Motion values for the whole card */
  const cardX = useMotionValue(0);
  const cardY = useMotionValue(0);
  const cardRotate = useMotionValue(0);
  const cardScale = useMotionValue(1);
  const cardOpacity = useMotionValue(1);

  const startRef = useRef({ x: 0, y: 0 });
  const draggingRef = useRef(false);
  const mountedRef = useRef(true);
  const phaseRef = useRef<CardPhase>('stamping');
  phaseRef.current = phase;

  /* ── Stamp-in on mount ─────────────────────────────────────────── */
  useEffect(() => {
    if (prefersReducedMotion) {
      cardX.set(0);
      cardY.set(0);
      cardRotate.set(0);
      cardScale.set(1);
      cardOpacity.set(1);
      setPhase('idle');
      setShowHint(true);
      return;
    }

    /* Start slightly offset so the stamp feels like it lands */
    cardX.set(6);
    cardY.set(10);
    cardRotate.set(2);
    cardScale.set(0.92);
    cardOpacity.set(0);

    const controls = [
      animate(cardX, 0, { type: 'spring', stiffness: 400, damping: 25, mass: 0.8 }),
      animate(cardY, 0, { type: 'spring', stiffness: 400, damping: 25, mass: 0.8 }),
      animate(cardRotate, 0, { type: 'spring', stiffness: 400, damping: 25, mass: 0.8 }),
      animate(cardScale, 1, { type: 'spring', stiffness: 400, damping: 25, mass: 0.8 }),
      animate(cardOpacity, 1, { type: 'spring', stiffness: 400, damping: 25, mass: 0.8 }),
    ];

    /* After landing: wiggle the corner, then show the hint */
    const timer = setTimeout(() => {
      if (!mountedRef.current) return;
      setPhase('idle');

      /* Wiggle — the corner lifts slightly */
      animate(cardRotate, -1.5, {
        type: 'spring',
        stiffness: 180,
        damping: 10,
        onComplete: () => {
          if (mountedRef.current) {
            animate(cardRotate, 0, {
              type: 'spring',
              stiffness: 300,
              damping: 20,
            });
          }
        },
      });

      /* Second wiggle + hint */
      const hintTimer = setTimeout(() => {
        if (!mountedRef.current) return;
        setShowHint(true);
        animate(cardRotate, -2, {
          type: 'spring',
          stiffness: 160,
          damping: 8,
          onComplete: () => {
            if (mountedRef.current) {
              animate(cardRotate, 0, {
                type: 'spring',
                stiffness: 300,
                damping: 20,
              });
            }
          },
        });
      }, 1600);

      return () => clearTimeout(hintTimer);
    }, 700);

    return () => {
      controls.forEach((c) => c.stop());
      clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    return () => {
      mountedRef.current = false;
    };
  }, []);

  /* ── Pointer handlers ──────────────────────────────────────────── */
  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      if (phaseRef.current !== 'idle') return;
      e.preventDefault();
      startRef.current = { x: e.clientX, y: e.clientY };
      draggingRef.current = true;
      setPhase('dragging');
      setShowHint(false);
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    },
    [],
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!draggingRef.current) return;
      const dx = e.clientX - startRef.current.x;
      const dy = e.clientY - startRef.current.y;
      cardX.set(dx);
      cardY.set(dy);
      /* The card tilts in the drag direction — like picking up a note */
      cardRotate.set(dx * 0.04);
      /* Slight scale-up as it lifts off the surface */
      const dist = Math.sqrt(dx * dx + dy * dy);
      cardScale.set(1 + Math.min(dist * 0.0008, 0.05));
    },
    [cardX, cardY, cardRotate, cardScale],
  );

  const springBack = useCallback(() => {
    setPhase('idle');
    /* Stick-back-down landing — slightly overshoot for a satisfying thud */
    animate(cardX, 0, { type: 'spring', stiffness: 400, damping: 22 });
    animate(cardY, 0, { type: 'spring', stiffness: 400, damping: 22 });
    animate(cardRotate, 0, { type: 'spring', stiffness: 400, damping: 22 });
    animate(cardScale, 1, { type: 'spring', stiffness: 400, damping: 22 });
  }, [cardX, cardY, cardRotate, cardScale]);

  const tearAway = useCallback(() => {
    setPhase('tearing');
    setClipTorn(true);
    draggingRef.current = false;

    /* Notify parent immediately so the next entry can start preparing */
    onTear();

    if (prefersReducedMotion) return;

    const cx = cardX.get();
    const cy = cardY.get();
    const cr = cardRotate.get();

    /* Fly-off: the note whips up and to the right, spinning */
    animate(cardX, cx + 400, { duration: 0.45, ease: [0.4, 0, 1, 1] });
    animate(cardY, cy - 250, { duration: 0.45, ease: [0.4, 0, 1, 1] });
    animate(cardRotate, cr - 50, { duration: 0.45, ease: [0.4, 0, 1, 1] });
    animate(cardScale, 0.4, { duration: 0.45, ease: [0.4, 0, 1, 1] });
    animate(cardOpacity, 0, { duration: 0.35, ease: 'easeIn' });
  }, [cardX, cardY, cardRotate, cardScale, cardOpacity, prefersReducedMotion, onTear]);

  const handlePointerUp = useCallback(() => {
    if (!draggingRef.current) return;
    const dx = cardX.get();
    const dy = cardY.get();
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance > 70) {
      tearAway();
    } else {
      draggingRef.current = false;
      springBack();
    }
  }, [cardX, cardY, tearAway, springBack]);

  const handlePointerCancel = useCallback(() => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    springBack();
  }, [springBack]);

  /* ── Keyboard accessibility ────────────────────────────────────── */
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (phaseRef.current !== 'idle') return;
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        tearAway();
      }
    },
    [tearAway],
  );

  /* ── Render ────────────────────────────────────────────────────── */
  const isDragging = phase === 'dragging';
  const isIdle = phase === 'idle';

  return (
    <motion.div
      className="relative bg-milk border-2 border-husk rounded-sm cursor-grab active:cursor-grabbing select-none touch-none"
      style={{
        x: cardX,
        y: cardY,
        rotate: cardRotate,
        scale: cardScale,
        opacity: cardOpacity,
        filter: isDragging
          ? 'drop-shadow(0 12px 24px rgba(0,0,0,0.18))'
          : 'drop-shadow(0 1px 2px rgba(0,0,0,0.04))',
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-label="Drag to peel this note and see the next entry"
    >
      {/* ── Corner fold indicator (top-right) ── */}
      <div className="absolute top-0 right-0 z-10 pointer-events-none">
        <div
          className="w-12 h-12 sm:w-14 sm:h-14"
          style={{
            clipPath: clipTorn ? TORN_FOLD_CLIP : 'polygon(0% 0%, 100% 0%, 100% 100%)',
            WebkitClipPath: clipTorn ? TORN_FOLD_CLIP : 'polygon(0% 0%, 100% 0%, 100% 100%)',
            background: 'linear-gradient(135deg, #D8E8D6 0%, #E4EFE3 60%, #D0E0CE 100%)',
          }}
        >
          {/* Subtle lines on the fold for paper texture */}
          <div
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage:
                'repeating-linear-gradient(180deg, #2E9E44 0, #2E9E44 1px, transparent 1px, transparent 5px)',
            }}
          />
        </div>

        {/* Pulsing grab dot at the corner point */}
        {isIdle && !prefersReducedMotion && (
          <motion.div
            className="absolute bottom-0 left-0 -translate-x-1.5 translate-y-1.5"
            animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.4, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="w-3 h-3 rounded-full bg-sprout-bright border-2 border-milk" />
          </motion.div>
        )}
      </div>

      {/* ── "Peel" hint ── */}
      {showHint && phase !== 'tearing' && (
        <motion.div
          className="absolute top-[52px] sm:top-[60px] right-2 z-10 pointer-events-none"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <span className="font-mono text-[10px] text-sprout-bright tracking-wider whitespace-nowrap">
            drag to peel →
          </span>
        </motion.div>
      )}

      {/* ── Card content (always visible, no blur) ── */}
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  UseCases section                                                   */
/* ------------------------------------------------------------------ */
export default function UseCases() {
  const [activeTab, setActiveTab] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const autoAdvanceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeCase = useCases[activeTab];
  const ActiveIcon = activeCase.icon;

  /* ── Timer cleanup ─────────────────────────────────────────────── */
  const clearTimers = useCallback(() => {
    if (autoAdvanceRef.current) {
      clearTimeout(autoAdvanceRef.current);
      autoAdvanceRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  /* ── Handle peel — advance to next entry ───────────────────────── */
  const handleTear = useCallback(() => {
    clearTimers();

    /* Swap to the next entry after the card has flown off */
    setTimeout(() => {
      setActiveTab((prev) => (prev + 1) % useCases.length);
    }, prefersReducedMotion ? 0 : 500);

    /* Auto-advance after reading time */
    autoAdvanceRef.current = setTimeout(() => {
      setActiveTab((prev) => (prev + 1) % useCases.length);
    }, 6000);
  }, [clearTimers, prefersReducedMotion]);

  /* ── Handle tab click ─────────────────────────────────────────── */
  const handleTabClick = useCallback(
    (index: number) => {
      clearTimers();
      setActiveTab(index);
    },
    [clearTimers],
  );

  return (
    <section id="use-cases" className="py-20 sm:py-28 bg-milk">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <StampReveal className="text-center mb-16">
          <span
            className="inline-block font-mono text-xs font-medium text-sprout-deep tracking-wider border border-husk px-2 py-1 rounded-[2px] mb-4"
            style={{ transform: 'rotate(-0.5deg)' }}
          >
            [ WHO IT'S FOR ]
          </span>
          <h2 className="font-display font-900 text-3xl sm:text-4xl md:text-5xl tracking-tight text-sprout">
            Every Field, Every Person
          </h2>
        </StampReveal>

        {/* Tab buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {useCases.map((uc, i) => {
            const Icon = uc.icon;
            const isActive = i === activeTab;
            return (
              <button
                key={uc.id}
                onClick={() => handleTabClick(i)}
                className={`relative flex items-center gap-2 font-body text-sm font-medium px-4 py-2 rounded-md border transition-colors ${
                  isActive
                    ? 'bg-sprout-bright text-milk border-sprout-bright'
                    : 'bg-milk text-sprout-deep border-husk hover:border-sprout/30'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{uc.label}</span>
              </button>
            );
          })}
        </div>

        {/* Notebook card — the whole note peels */}
        <div className="max-w-2xl mx-auto">
          <StampReveal>
            <PeelableCard key={activeTab} onTear={handleTear}>
              {/* Static LOGGED tag — top-left */}
              <div className="absolute top-3 left-3 z-10 flex flex-col items-start pointer-events-none">
                <div
                  className="w-7 h-[2px] mb-0.5"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(90deg, #3FC95A 0, #3FC95A 3px, transparent 3px, transparent 6px)',
                  }}
                />
                <div
                  className="bg-sprout-bright text-milk text-[9px] font-mono font-medium px-1.5 py-0.5 rounded-[2px]"
                  style={{ transform: 'rotate(-1deg)' }}
                >
                  LOGGED
                </div>
              </div>

              {/* Content area — always visible, no blur */}
              <div className="p-8 sm:p-10 pt-14">
                {/* Entry caption */}
                <span
                  className="inline-block font-mono text-[10px] font-medium text-sprout-deep tracking-wider border border-husk px-2 py-0.5 rounded-[2px] mb-4"
                  style={{ transform: 'rotate(-0.8deg)' }}
                >
                  [ {activeCase.entry} —{' '}
                  {activeCase.label.toUpperCase()} ]
                </span>

                {/* Headline */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-lg bg-husk/50 flex items-center justify-center">
                    <ActiveIcon className="w-6 h-6 text-sprout" />
                  </div>
                  <h3 className="font-display font-800 text-xl sm:text-2xl tracking-tight text-sprout">
                    {activeCase.title}
                  </h3>
                </div>

                {/* Body text */}
                <p className="text-sprout-deep text-base leading-relaxed font-body mb-4">
                  {activeCase.description}
                </p>

                {/* Footnote / detail line */}
                <div className="border-t border-husk pt-4">
                  <p className="text-sprout-deep/70 text-sm leading-relaxed font-body">
                    {activeCase.detail}
                  </p>
                </div>
              </div>

              {/* Mono caption underneath */}
              <div className="border-t border-husk px-8 py-3">
                <span
                  className="font-mono text-[10px] text-sprout-deep/60 tracking-wider"
                  style={{
                    transform: 'rotate(0.5deg)',
                    display: 'inline-block',
                  }}
                >
                  {activeCase.entry} — {activeCase.label.toUpperCase()}
                </span>
              </div>
            </PeelableCard>
          </StampReveal>
        </div>
      </div>
    </section>
  );
}
