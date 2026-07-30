import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Eye, MessageCircle } from 'lucide-react';

const stampTransition = {
  type: 'spring' as const,
  stiffness: 400,
  damping: 25,
  mass: 0.8,
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

const stampItem = {
  hidden: { scale: 0.92, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: stampTransition,
  },
};

/* Stitch-tag that animates onto a corner */
function StitchTag({ delay = 0 }: { delay?: number }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className="absolute top-3 left-3 z-20 flex flex-col items-start"
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.85, rotate: -8 }}
      animate={{ opacity: 1, scale: 1, rotate: -1 }}
      transition={{ ...stampTransition, delay: delay + 1.2 }}
    >
      {/* Twine stitch line */}
      <div
        className="w-8 h-[2px] mb-0.5"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, #3FC95A 0, #3FC95A 4px, transparent 4px, transparent 8px)',
        }}
      />
      {/* Tag */}
      <div
        className="bg-sprout-bright text-milk text-[10px] font-mono font-medium px-2 py-0.5 rounded-[2px]"
        style={{ transform: 'rotate(-1deg)' }}
      >
        LOGGED
      </div>
    </motion.div>
  );
}

/* Phone mockup */
function PhoneMockup() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className="relative mx-auto w-[220px] sm:w-[260px] md:w-[280px]"
      variants={stampItem}
    >
      {/* Phone body */}
      <div className="relative bg-milk border-2 border-husk rounded-[28px] p-2 shadow-lg shadow-husk/50">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-4 bg-husk rounded-b-xl z-10" />

        {/* Screen */}
        <div className="relative bg-milk rounded-[20px] overflow-hidden">
          {/* Camera viewfinder area */}
          <div className="relative h-40 sm:h-48 bg-husk/30 flex items-center justify-center">
            <div className="w-20 h-20 border-2 border-sprout/40 rounded-lg flex items-center justify-center">
              <Eye className="w-8 h-8 text-sprout/50" />
            </div>
            {/* Corner brackets */}
            <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-sprout-bright" />
            <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-sprout-bright" />
            <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-sprout-bright" />
            <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-sprout-bright" />

            {/* Stitch tag on the phone */}
            <StitchTag delay={0.6} />
          </div>

          {/* AI response area */}
          <div className="p-3 space-y-2">
            <div className="flex items-start gap-2">
              <div className="w-5 h-5 rounded-full bg-sprout-bright flex items-center justify-center flex-shrink-0 mt-0.5">
                <MessageCircle className="w-3 h-3 text-milk" />
              </div>
              <div className="bg-husk/40 rounded-lg rounded-tl-none p-2 text-[10px] sm:text-xs text-sprout-deep font-body leading-relaxed">
                That's Rice Blast — a fungal disease. Remove affected leaves and apply a copper-based fungicide.
              </div>
            </div>
            <div className="text-[9px] text-sprout/50 font-mono text-right pr-1">
              [ OFFLINE · VERIFIED ]
            </div>
          </div>
        </div>
      </div>

      {/* Sprout-bright marker dot */}
      <motion.div
        className="absolute -top-2 -right-2 w-4 h-4 bg-sprout-bright rounded-full border-2 border-milk"
        initial={prefersReducedMotion ? { scale: 1 } : { scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ ...stampTransition, delay: 1.5 }}
      />
    </motion.div>
  );
}

/* Trust row tag */
function TrustTag({ text }: { text: string }) {
  return (
    <span
      className="inline-block font-mono text-[10px] sm:text-xs font-medium text-sprout-deep tracking-wider border border-husk px-2 py-1 rounded-[2px]"
      style={{ transform: 'rotate(-0.8deg)' }}
    >
      {text}
    </span>
  );
}

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();

  // Parallax: background moves slower
  const bgY = useTransform(scrollY, [0, 800], [0, 200]);
  // Text fades out on scroll
  const textOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const textY = useTransform(scrollY, [0, 400], [0, -40]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background with parallax — warm gradient suggesting a rural landscape */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: prefersReducedMotion ? 0 : bgY }}
      >
        {/* Background image — Khmer farmer in green rice field with water and mountains */}
        <img
          src="/images/hero.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          aria-hidden="true"
        />
        {/* Warm gradient overlay to blend image into the milk background */}
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(180deg, 
              rgba(228, 239, 227, 0.3) 0%, 
              rgba(250, 248, 241, 0.75) 40%, 
              rgba(250, 248, 241, 0.92) 65%, 
              rgba(250, 248, 241, 1) 100%
            )`,
          }}
        />
      </motion.div>

      {/* Content */}
      <motion.div
        className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 sm:pt-36 sm:pb-28"
        style={{ opacity: prefersReducedMotion ? 1 : textOpacity, y: prefersReducedMotion ? 0 : textY }}
      >
        <motion.div
          className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center"
          variants={prefersReducedMotion ? undefined : staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {/* Left: Text */}
          <div className="space-y-8">
            {/* Headline */}
            <motion.h1
              className="font-display font-900 text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight text-sprout leading-[1.05]"
              variants={stampItem}
            >
              See Your World.{' '}
              <span className="text-sprout-deep">Understand It.</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              className="text-base sm:text-lg md:text-xl text-sprout-deep max-w-xl leading-relaxed font-body"
              variants={stampItem}
            >
              AI Vision Assistant helps farmers and remote communities identify
              plants, detect crop diseases, and get instant answers — even
              without internet.
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="flex flex-wrap gap-4"
              variants={stampItem}
            >
              <a
                href="#cta"
                className="inline-flex items-center justify-center bg-sprout-bright text-milk font-body font-semibold text-sm sm:text-base px-6 py-3 rounded-md hover:bg-sprout-bright/90 active:scale-95 transition-transform"
              >
                Get Early Access
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center border-2 border-sprout text-sprout font-body font-semibold text-sm sm:text-base px-6 py-3 rounded-md hover:bg-husk/40 active:scale-95 transition-colors"
              >
                See How It Works
              </a>
            </motion.div>

            {/* Trust row */}
            <motion.div
              className="flex flex-wrap gap-3 pt-2"
              variants={stampItem}
            >
              <TrustTag text="[ WORKS OFFLINE ]" />
              <TrustTag text="[ MULTILINGUAL ]" />
              <TrustTag text="[ VOICE & TEXT ]" />
            </motion.div>
          </div>

          {/* Right: Phone mockup */}
          <div className="flex justify-center lg:justify-end">
            <PhoneMockup />
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        <motion.div
          className="w-5 h-8 border-2 border-sprout/40 rounded-full flex justify-center"
          animate={prefersReducedMotion ? {} : { y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <motion.div
            className="w-1 h-2 bg-sprout/40 rounded-full mt-1.5"
            animate={prefersReducedMotion ? {} : { opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
