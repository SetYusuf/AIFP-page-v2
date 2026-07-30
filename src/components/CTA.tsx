import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import StampReveal from './StampReveal';

export default function CTA() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <section id="cta" className="py-20 sm:py-28 bg-milk">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <StampReveal className="text-center">
          <span
            className="inline-block font-mono text-xs font-medium text-sprout-deep tracking-wider border border-husk px-2 py-1 rounded-[2px] mb-4"
            style={{ transform: 'rotate(-0.5deg)' }}
          >
            [ JOIN THE WAITLIST ]
          </span>
          <h2 className="font-display font-900 text-3xl sm:text-4xl md:text-5xl tracking-tight text-sprout mb-4">
            Ready to See Differently?
          </h2>
          <p className="text-sprout-deep text-base sm:text-lg leading-relaxed font-body mb-10">
            Join the waitlist for early access to AI Vision Assistant.
          </p>
        </StampReveal>

        <StampReveal delay={0.15}>
          <div className="relative">
            {/* Stitch tag at top-left corner of the form */}
            <motion.div
              className="absolute -top-3 -left-3 z-20 flex flex-col items-start"
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.85, rotate: -8 }
              }
              whileInView={{ opacity: 1, scale: 1, rotate: -1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 400, damping: 25, mass: 0.8, delay: 0.4 }}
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
                SIGN UP
              </div>
            </motion.div>

            {submitted ? (
              <motion.div
                className="bg-husk/40 border border-husk rounded-lg p-8 text-center"
                initial={prefersReducedMotion ? { opacity: 1 } : { scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25, mass: 0.8 }}
              >
                <span className="font-mono text-xs text-sprout-deep tracking-wider border border-husk px-2 py-1 rounded-[2px] inline-block mb-4"
                  style={{ transform: 'rotate(-0.5deg)' }}
                >
                  [ LOGGED ]
                </span>
                <p className="font-body text-sprout-deep text-lg font-medium">
                  You're on the list. We'll be in touch.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-milk border-2 border-husk rounded-lg px-4 py-3 font-body text-sprout-deep placeholder:text-sprout/40 focus:outline-none focus:ring-2 focus:ring-sprout-bright focus:border-sprout-bright transition-colors"
                />
                <motion.button
                  type="submit"
                  className="bg-sprout-bright text-milk font-body font-semibold text-base px-6 py-3 rounded-lg hover:bg-sprout-bright/90 active:scale-95 transition-transform"
                  whileTap={{ scale: 0.95 }}
                >
                  Get Early Access
                </motion.button>
              </form>
            )}
          </div>
        </StampReveal>
      </div>
    </section>
  );
}
