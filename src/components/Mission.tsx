import LoggedLines from './LoggedLines';
import StampReveal from './StampReveal';

const missionLines = [
  'We believe knowledge shouldn\'t depend on where you live or how fast your internet is.',
  'AI Vision Assistant is built for the people who need it most — those far from cities, far from experts, far from the resources others take for granted.',
  'This is technology in service of the people who feed the world.',
];

export default function Mission() {
  return (
    <section className="py-20 sm:py-28 bg-milk">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <StampReveal className="text-center mb-12">
          <span
            className="inline-block font-mono text-xs font-medium text-sprout-deep tracking-wider border border-husk px-2 py-1 rounded-[2px] mb-4"
            style={{ transform: 'rotate(-0.5deg)' }}
          >
            [ WHY IT MATTERS ]
          </span>
          <h2 className="font-display font-900 text-3xl sm:text-4xl md:text-5xl tracking-tight text-sprout">
            In Service of Those Who Feed the World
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
              MISSION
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
            lines={missionLines}
            className="space-y-5 sm:pl-8"
            lineClassName="text-sprout-deep text-lg sm:text-xl leading-relaxed font-body"
            stagger={0.2}
          />

          {/* Pull-quote — styled like a hand-stamped almanac entry */}
          <div className="mt-8 pt-6 border-t border-husk sm:ml-8">
            <StampReveal delay={0.6}>
              <blockquote className="text-center">
                <p
                  className="font-display font-900 text-2xl sm:text-3xl md:text-4xl tracking-tight text-sprout leading-tight"
                  style={{ transform: 'rotate(-0.5deg)' }}
                >
                  "By people, for people."
                </p>
                <div className="mt-3 flex items-center justify-center gap-2">
                  <div
                    className="w-6 h-[2px]"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(90deg, #3FC95A 0, #3FC95A 3px, transparent 3px, transparent 6px)',
                    }}
                  />
                  <span
                    className="font-mono text-[10px] font-medium text-sprout-deep tracking-wider border border-husk px-2 py-0.5 rounded-[2px]"
                    style={{ transform: 'rotate(0.8deg)' }}
                  >
                    [ OUR PLEDGE ]
                  </span>
                  <div
                    className="w-6 h-[2px]"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(90deg, #3FC95A 0, #3FC95A 3px, transparent 3px, transparent 6px)',
                    }}
                  />
                </div>
              </blockquote>
            </StampReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
