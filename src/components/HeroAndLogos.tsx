import { useState } from 'react';
import { ArrowDown, Star } from 'lucide-react';
import { IMAGES, PRESS_LOGOS } from '../data/content';

interface HeroAndLogosProps {
  onStartTrial: () => void;
}

const AVATAR_MONOS = [
  { initials: 'HL', bg: 'bg-[#5A5248] text-[#F5EFE6]' },
  { initials: 'DO', bg: 'bg-[#3C4642] text-[#EDF3F0]' },
  { initials: 'MZ', bg: 'bg-[#5C4942] text-[#F5EDE8]' },
  { initials: 'TK', bg: 'bg-[#3E4147] text-[#EEF0F4]' },
  { initials: 'CB', bg: 'bg-[#635948] text-[#F6F1E7]' },
];

export function HeroAndLogos({ onStartTrial }: HeroAndLogosProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="home" className="bg-white pt-2 pb-10 sm:pt-3 sm:pb-14">
      <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
        {/* Dominant focal hero card mirroring the serene warm-noir aesthetic */}
        <div className="relative overflow-hidden rounded-[24px] sm:rounded-[30px] bg-[#141411] min-h-[540px] sm:min-h-[620px] lg:min-h-[670px] flex flex-col items-center justify-center px-6 py-16 text-center">
          {/* Background moody photography with subtle fallback */}
          {!imgError ? (
            <img
              src={IMAGES.heroHand}
              alt="Human hand reaching softly into a warm beam of morning light against a dark textured wall"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="absolute inset-0 h-full w-full object-cover object-[28%_42%] scale-[1.02]"
            />
          ) : (
            <div className="absolute inset-0 bg-gradient-to-br from-[#2B2318] via-[#171714] to-[#0E0E0C]" />
          )}

          {/* Measured dark contrast scrim for crisp WCAG AA legibility */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/42 to-black/72" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/25 via-black/45 to-black/62" />
          <div className="grain-overlay pointer-events-none absolute inset-0" />

          {/* Centered Hero Content */}
          <div className="relative z-10 flex max-w-3xl flex-col items-center">
            {/* Social Proof Row */}
            <div className="mb-8 flex flex-wrap items-center justify-center gap-3.5">
              <div className="flex -space-x-2.5" aria-hidden="true">
                {AVATAR_MONOS.map((avatar) => (
                  <span
                    key={avatar.initials}
                    className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#1A1A16] text-[10px] font-semibold tracking-tight ${avatar.bg}`}
                  >
                    {avatar.initials}
                  </span>
                ))}
              </div>
              <div className="flex flex-col items-start leading-tight text-left">
                <div className="flex items-center gap-1.5">
                  <span className="text-[13px] font-semibold tabular-nums text-[#F4B452]">
                    4.8
                  </span>
                  <div className="flex items-center gap-0.5 text-[#F4B452]" aria-label="4.8 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                </div>
                <span className="mt-0.5 text-[12px] text-white/70">
                  Trusted by 24,000+ listeners
                </span>
              </div>
            </div>

            {/* Display Headline */}
            <h1 className="text-[clamp(2.35rem,5.2vw,4.35rem)] font-medium leading-[1.06] tracking-[-0.03em] text-white">
              Your mind is{' '}
              <span className="font-serif italic font-normal text-[1.12em] tracking-[-0.01em]">
                unique.
              </span>
              <br />
              A meditation app that listens.
            </h1>

            {/* Subtitle */}
            <p className="mt-6 max-w-md text-[15px] sm:text-[17px] leading-[1.6] text-white/72">
              Stillwave adapts every breath cue, frequency, and silence around how you feel—so you get exactly what you need, when you need it.
            </p>

            {/* Primary CTA */}
            <div className="mt-9 flex flex-col items-center gap-4">
              <button
                type="button"
                onClick={onStartTrial}
                className="inline-flex items-center justify-center rounded-2xl bg-white px-8 py-4 text-[15px] font-semibold text-[#121210] shadow-[0_8px_30px_rgba(0,0,0,0.3)] transition-all duration-150 hover:bg-[#F5F3EE] active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Start 7-day free trial
              </button>
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-white/65 transition-colors hover:text-white"
              >
                <span>Try the interactive timer</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Companies / Press Social Proof Strip */}
        <div className="pt-12 pb-2 sm:pt-14">
          <p className="text-center text-[12px] tracking-[0.02em] text-[#8A867F] mb-7">
            Featured across design, wellness, and technology journals
          </p>
          <div className="grid grid-cols-2 gap-y-6 gap-x-6 sm:grid-cols-3 lg:grid-cols-6 items-center justify-items-center px-2">
            {PRESS_LOGOS.map((logo) => (
              <span
                key={logo.name}
                className={`select-none text-[#A39E96] transition-colors duration-200 hover:text-[#121210] ${logo.style}`}
              >
                {logo.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
