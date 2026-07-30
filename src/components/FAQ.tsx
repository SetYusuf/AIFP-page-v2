import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import StampReveal from './StampReveal';

const faqs = [
  {
    question: 'Does it really work without internet?',
    answer:
      'Yes. Core identification and Q&A features work fully offline after initial setup. The AI models are stored locally on your device, so you can use them anywhere — no signal, no data, no problem.',
  },
  {
    question: 'What languages does it support?',
    answer:
      'We support dozens of languages and are adding more. Voice input works in the most common languages spoken in rural communities. Our goal is to make the app accessible in your first language, not someone else\'s.',
  },
  {
    question: 'How accurate is the plant/disease identification?',
    answer:
      'Our AI models are trained on millions of verified samples and achieve high accuracy on common species and diseases. However, for critical decisions about crop treatment, always consult a local expert or agricultural extension officer.',
  },
  {
    question: 'Is it free?',
    answer:
      'A free tier will be available with core features including plant identification, crop disease detection, and offline Q&A. Premium features may be offered at a later date. Our mission is to make this accessible to everyone.',
  },
  {
    question: 'What about medical advice?',
    answer:
      'AI Vision Assistant can help identify plants and provide general reference information, but it is not a substitute for professional medical advice. Always consult a qualified healthcare provider for medical concerns, especially in emergency situations.',
  },
  {
    question: 'What phones does it work on?',
    answer:
      'We\'re designing for Android first, targeting the most common devices in rural communities worldwide. An iOS version is planned. We prioritize low-end devices and optimize for limited storage and battery life.',
  },
];

function FAQItem({
  faq,
  index,
  isOpen,
  onToggle,
}: {
  faq: (typeof faqs)[0];
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="border-b border-husk">
      <button
        onClick={onToggle}
        className="w-full flex items-start gap-4 py-5 text-left group"
      >
        {/* Marker */}
        <motion.span
          className="flex-shrink-0 mt-1 font-mono text-[10px] font-medium text-sprout-deep tracking-wider border border-husk px-1.5 py-0.5 rounded-[2px]"
          style={{ transform: `rotate(${index % 2 === 0 ? -0.8 : 0.8}deg)` }}
          animate={
            prefersReducedMotion
              ? {}
              : isOpen
              ? { scale: 1, rotate: 0 }
              : { scale: 1, rotate: index % 2 === 0 ? -0.8 : 0.8 }
          }
          transition={{ type: 'spring', stiffness: 400, damping: 25, mass: 0.8 }}
        >
          {isOpen ? '[ OPEN ]' : `[ ${String(index + 1).padStart(2, '0')} ]`}
        </motion.span>

        {/* Question */}
        <span className="flex-1 font-body font-semibold text-base sm:text-lg text-sprout group-hover:text-sprout-deep transition-colors">
          {faq.question}
        </span>

        {/* Chevron */}
        <motion.span
          className="flex-shrink-0 mt-1 text-sprout"
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25, mass: 0.8 }}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </motion.span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="pb-5 pl-16 sm:pl-20 pr-8">
              <p className="text-sprout-deep text-sm sm:text-base leading-relaxed font-body">
                {faq.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 sm:py-28 bg-milk">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <StampReveal className="text-center mb-12">
          <span
            className="inline-block font-mono text-xs font-medium text-sprout-deep tracking-wider border border-husk px-2 py-1 rounded-[2px] mb-4"
            style={{ transform: 'rotate(-0.5deg)' }}
          >
            [ FAQ ]
          </span>
          <h2 className="font-display font-900 text-3xl sm:text-4xl md:text-5xl tracking-tight text-sprout">
            Frequently Asked Questions
          </h2>
        </StampReveal>

        {/* FAQ items */}
        <div className="border-t border-husk">
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              faq={faq}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
