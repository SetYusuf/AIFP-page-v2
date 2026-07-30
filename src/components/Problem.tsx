import LoggedLines from './LoggedLines';
import StampReveal from './StampReveal';

const problemLines = [
  'Millions of people in rural areas lack access to expert knowledge when they need it most.',
  'A farmer spots an unfamiliar disease on their crops. A community health worker needs to identify a medicinal plant. A student in a remote village wants to learn about the world around them.',
  'AI Vision Assistant bridges that gap — putting expert-level vision and language AI in your pocket, no internet required.',
];

export default function Problem() {
  return (
    <section className="py-20 sm:py-28 bg-milk">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <StampReveal className="text-center mb-12">
          <span
            className="inline-block font-mono text-xs font-medium text-sprout-deep tracking-wider border border-husk px-2 py-1 rounded-[2px] mb-4"
            style={{ transform: 'rotate(-0.5deg)' }}
          >
            [ THE PROBLEM ]
          </span>
          <h2 className="font-display font-900 text-3xl sm:text-4xl md:text-5xl tracking-tight text-sprout">
            Knowledge Shouldn't Depend on Where You Live
          </h2>
        </StampReveal>

        {/* Notebook-style frame */}
        <div className="relative bg-milk border border-husk p-8 sm:p-10">
          {/* Dog-ear fold */}
          <div
            className="absolute top-0 right-0 z-10 pointer-events-none"
            style={{
              width: 32,
              height: 32,
              background: 'linear-gradient(225deg, #FAF8F1 50%, #E4EFE3 50%)',
            }}
          />

          {/* Stitch tag at top-left */}
          <div className="absolute top-3 left-3 z-20 flex flex-col items-start">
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

          {/* Dotted margin line */}
          <div className="absolute top-0 bottom-0 left-10 w-px hidden sm:block"
            style={{
              backgroundImage:
                'repeating-linear-gradient(180deg, #E4EFE3 0, #E4EFE3 4px, transparent 4px, transparent 10px)',
            }}
          />

          <LoggedLines
            lines={problemLines}
            className="space-y-5 sm:pl-8"
            lineClassName="text-sprout-deep text-base sm:text-lg leading-relaxed font-body"
            stagger={0.18}
          />
        </div>
      </div>
    </section>
  );
}
