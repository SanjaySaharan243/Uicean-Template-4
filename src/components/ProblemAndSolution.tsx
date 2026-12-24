import { useState } from 'react';
import { ArrowRight, Check, Headphones, Waves } from 'lucide-react';
import { MOOD_PRESETS, MoodPreset, PROBLEM_POINTS } from '../data/content';

interface ProblemAndSolutionProps {
  selectedPreset: MoodPreset;
  onSelectPreset: (preset: MoodPreset) => void;
  onLaunchInPhone: (preset: MoodPreset) => void;
}

export function ProblemAndSolution({
  selectedPreset,
  onSelectPreset,
  onLaunchInPhone,
}: ProblemAndSolutionProps) {
  const [acknowledged, setAcknowledged] = useState<string[]>([PROBLEM_POINTS[0].id]);

  const toggleAck = (id: string) => {
    setAcknowledged((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <>
      {/* Problem / Agitation Section */}
      <section id="problem" className="bg-white py-20 sm:py-24 border-t border-black/[0.06]">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#8A867F]">The quiet problem</p>
            <h2 className="mt-3 text-[clamp(1.85rem,3.4vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[#121210]">
              Why most meditation apps stop working after week{' '}
              <span className="font-serif italic font-normal text-[1.1em]">two</span>
            </h2>
            <p className="mt-4 text-[16px] leading-[1.65] text-[#5C5954]">
              Traditional libraries treat your mind like it feels the same every single day. Tap any friction point below that sounds familiar.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {PROBLEM_POINTS.map((item) => {
              const isSelected = acknowledged.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleAck(item.id)}
                  className={`group text-left rounded-[22px] p-7 transition-all duration-200 cursor-pointer flex flex-col justify-between min-h-[270px] border ${
                    isSelected
                      ? 'bg-[#F7F6F3] border-[#121210]/25'
                      : 'bg-white border-black/[0.08] hover:border-black/20 hover:bg-[#FAF9F7]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[12px] tabular-nums text-[#8A867F]">
                        {item.number}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 text-[12px] font-medium transition-colors ${
                          isSelected ? 'text-[#121210]' : 'text-[#8A867F] group-hover:text-[#5C5954]'
                        }`}
                      >
                        {isSelected ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Feels familiar</span>
                          </>
                        ) : (
                          <span>Mark this</span>
                        )}
                      </span>
                    </div>

                    <h3 className="mt-6 text-[20px] font-semibold leading-[1.28] tracking-[-0.02em] text-[#121210]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.6] text-[#5C5954]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-7 pt-4 border-t border-black/[0.06]">
                    {isSelected ? (
                      <p className="text-[13px] leading-[1.5] text-[#121210] font-medium">
                        {item.insight}
                      </p>
                    ) : (
                      <p className="text-[13px] text-[#8A867F]">{item.detail}</p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Solution Section — Positions adaptive listening + live interactive check-in */}
      <section id="solution" className="bg-[#F7F6F3] py-20 sm:py-28">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            {/* Left Copy Column */}
            <div className="lg:col-span-5">
              <p className="text-[13px] font-medium text-[#8A867F]">The Stillwave approach</p>
              <h2 className="mt-3 text-[clamp(1.9rem,3.4vw,2.8rem)] font-medium leading-[1.1] tracking-[-0.03em] text-[#121210]">
                Listening comes before{' '}
                <span className="font-serif italic font-normal text-[1.12em]">guiding.</span>
              </h2>
              <p className="mt-5 text-[16px] leading-[1.68] text-[#5C5954]">
                Instead of handing you an endless catalog of recorded voices, Stillwave starts with how you feel right now—then composes a quiet breathing rhythm and acoustic bed matched to that exact moment.
              </p>

              <div className="mt-8 space-y-4 border-t border-black/[0.08] pt-6">
                <div className="grid grid-cols-[88px_1fr] gap-4 text-[14px]">
                  <span className="font-medium text-[#8A867F]">Old apps</span>
                  <span className="text-[#5C5954]">
                    Browse 800 folders, repeat static audio, lose streaks on busy mornings.
                  </span>
                </div>
                <div className="grid grid-cols-[88px_1fr] gap-4 text-[14px]">
                  <span className="font-semibold text-[#121210]">Stillwave</span>
                  <span className="text-[#121210]">
                    10-second emotional check-in, live tailored soundscape, gentle long-term clarity.
                  </span>
                </div>
              </div>
            </div>

            {/* Right Interactive Mood Check-in Card */}
            <div className="lg:col-span-7">
              <div className="rounded-[26px] bg-white p-6 sm:p-9 shadow-[0_12px_40px_rgba(18,18,16,0.05)] border border-black/[0.06]">
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-black/[0.07]">
                  <div>
                    <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-[#121210]">
                      Try a 10-second check-in
                    </h3>
                    <p className="mt-1 text-[14px] text-[#5C5954]">
                      Choose what best describes your mind right now.
                    </p>
                  </div>
                  <span className="text-[12px] font-mono text-[#8A867F]">Interactive preview</span>
                </div>

                {/* Segmented mood selector buttons */}
                <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {MOOD_PRESETS.map((preset) => {
                    const active = selectedPreset.id === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => onSelectPreset(preset)}
                        className={`rounded-xl px-4 py-3 text-left transition-all duration-150 cursor-pointer border ${
                          active
                            ? 'bg-[#141412] text-white border-[#141412]'
                            : 'bg-[#F7F6F3] text-[#121210] border-transparent hover:border-black/15'
                        }`}
                      >
                        <span className="block text-[14px] font-medium whitespace-nowrap">
                          {preset.label}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <p className="mt-4 text-[14px] text-[#5C5954]">{selectedPreset.description}</p>

                {/* Live generated session blueprint */}
                <div className="mt-6 rounded-[20px] bg-[#141412] p-6 sm:p-7 text-white">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-[12px] text-white/55">Recommended session</p>
                      <h4 className="mt-1.5 text-[21px] font-medium tracking-[-0.02em] text-white">
                        {selectedPreset.trackTitle}
                      </h4>
                    </div>
                    <span className="font-mono text-[13px] tabular-nums text-[#F4B452]">
                      {selectedPreset.recommendedMinutes} min
                    </span>
                  </div>

                  <p className="mt-4 text-[14px] leading-[1.6] text-white/75">
                    {selectedPreset.breathGuidance}
                  </p>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2 border-t border-white/10 pt-5 text-[13px]">
                    <div className="flex items-center gap-2.5 text-white/80">
                      <Waves className="h-4 w-4 text-[#D4974D] shrink-0" />
                      <span>Cadence: {selectedPreset.breathingPattern} seconds</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-white/80">
                      <Headphones className="h-4 w-4 text-[#D4974D] shrink-0" />
                      <span>Layer: {selectedPreset.frequencyLabel}</span>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-[12px] text-white/50">
                      Loads directly into the live Meditation Mode timer below
                    </span>
                    <button
                      type="button"
                      onClick={() => onLaunchInPhone(selectedPreset)}
                      className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-[13px] font-semibold text-[#121210] transition-all duration-150 hover:bg-[#F5F3EE] active:scale-[0.98] whitespace-nowrap cursor-pointer"
                    >
                      <span>Load in timer</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
