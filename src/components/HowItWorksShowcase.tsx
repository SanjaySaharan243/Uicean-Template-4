import { useEffect, useState } from 'react';
import { Volume2, VolumeX, Wifi } from 'lucide-react';
import { HOW_IT_WORKS_CARDS, MOOD_PRESETS, MoodPreset } from '../data/content';
import { ambientAudio } from '../utils/ambientAudio';

interface HowItWorksShowcaseProps {
  selectedPreset: MoodPreset;
  onSelectPreset: (preset: MoodPreset) => void;
  launchSignal: number;
  onAudioStartedElsewhere?: () => void;
  audioActive: boolean;
  setAudioActive: (active: boolean) => void;
}

const DURATIONS: Array<15 | 30 | 60> = [15, 30, 60];

function formatTimer(totalSeconds: number, tenths: number): string {
  const hrs = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')},${String(tenths).padStart(2, '0')}`;
}

export function HowItWorksShowcase({
  selectedPreset,
  onSelectPreset,
  launchSignal,
  audioActive,
  setAudioActive,
}: HowItWorksShowcaseProps) {
  const [durationMin, setDurationMin] = useState<15 | 30 | 60>(selectedPreset.recommendedMinutes);
  const [elapsedSec, setElapsedSec] = useState<number>(136); // Start at 02:16 like the screenshot inspiration
  const [tenths, setTenths] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [soundOn, setSoundOn] = useState<boolean>(true);
  const [activeCardId, setActiveCardId] = useState<string>('checkin');
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const totalSec = durationMin * 60;
  const remainingSec = Math.max(0, totalSec - elapsedSec);
  const progressPct = Math.min(100, (elapsedSec / totalSec) * 100);

  // Sync preset changes launched from the Solution check-in
  useEffect(() => {
    if (launchSignal === 0) return;
    setDurationMin(selectedPreset.recommendedMinutes);
    setElapsedSec(0);
    setTenths(0);
    setIsRunning(true);
    if (soundOn) {
      ambientAudio.start(
        selectedPreset.mix,
        selectedPreset.binauralBaseHz,
        selectedPreset.binauralBeatHz
      );
      setAudioActive(true);
    }
  }, [launchSignal, selectedPreset, soundOn, setAudioActive]);

  // Smooth ticking timer when active
  useEffect(() => {
    if (!isRunning) return;
    const interval = window.setInterval(() => {
      setTenths((prev) => {
        if (prev >= 9) {
          setElapsedSec((s) => {
            if (s + 1 >= totalSec) {
              setIsRunning(false);
              ambientAudio.stop();
              setAudioActive(false);
              return totalSec;
            }
            return s + 1;
          });
          return 0;
        }
        return prev + 1;
      });
    }, 100);
    return () => window.clearInterval(interval);
  }, [isRunning, totalSec, setAudioActive]);

  // Clean up audio if user stops from elsewhere
  useEffect(() => {
    if (!audioActive && isRunning && soundOn) {
      // Allow timer to continue silently if sound mixer turned audio off
    }
  }, [audioActive, isRunning, soundOn]);

  const handleToggleRun = () => {
    if (isRunning) {
      setIsRunning(false);
      ambientAudio.stop();
      setAudioActive(false);
    } else {
      if (elapsedSec >= totalSec) {
        setElapsedSec(0);
        setTenths(0);
      }
      setIsRunning(true);
      if (soundOn) {
        ambientAudio.start(
          selectedPreset.mix,
          selectedPreset.binauralBaseHz,
          selectedPreset.binauralBeatHz
        );
        setAudioActive(true);
      }
    }
  };

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    if (!next) {
      ambientAudio.stop();
      setAudioActive(false);
    } else if (isRunning) {
      ambientAudio.start(
        selectedPreset.mix,
        selectedPreset.binauralBaseHz,
        selectedPreset.binauralBeatHz
      );
      setAudioActive(true);
    }
  };

  const handleDurationChange = (min: 15 | 30 | 60) => {
    setDurationMin(min);
    setElapsedSec(0);
    setTenths(0);
  };

  const handleCardSelect = (cardId: string, presetId: MoodPreset['id']) => {
    setActiveCardId(cardId);
    const match = MOOD_PRESETS.find((p) => p.id === presetId);
    if (match) {
      onSelectPreset(match);
      setDurationMin(match.recommendedMinutes);
      setElapsedSec(0);
      setTenths(0);
      if (isRunning && soundOn) {
        ambientAudio.updateMix(match.mix, match.binauralBaseHz, match.binauralBeatHz);
      }
    }
  };

  const leftCards = HOW_IT_WORKS_CARDS.filter((c) => c.position.endsWith('left'));
  const rightCards = HOW_IT_WORKS_CARDS.filter((c) => c.position.endsWith('right'));

  const renderCard = (card: (typeof HOW_IT_WORKS_CARDS)[number]) => {
    const isActive = activeCardId === card.id;
    const isBroken = brokenImages[card.id];
    return (
      <button
        key={card.id}
        type="button"
        onClick={() => handleCardSelect(card.id, card.presetId)}
        className={`group flex flex-col justify-between rounded-[22px] bg-white p-5 sm:p-6 text-left transition-all duration-200 cursor-pointer border ${
          isActive
            ? 'border-[#121210]/25 shadow-[0_14px_38px_rgba(18,18,16,0.08)]'
            : 'border-black/[0.06] shadow-[0_6px_24px_rgba(18,18,16,0.04)] hover:border-black/15 hover:shadow-[0_10px_30px_rgba(18,18,16,0.06)]'
        }`}
      >
        <div>
          <h3 className="text-[19px] font-semibold tracking-[-0.02em] text-[#121210]">
            {card.title}
          </h3>
          <p className="mt-2 text-[13.5px] leading-[1.58] text-[#5C5954]">
            {card.description}
          </p>
        </div>

        <div className="mt-5 overflow-hidden rounded-[14px] aspect-[16/10] bg-[#EFEDE8]">
          {!isBroken ? (
            <img
              src={card.image}
              alt={card.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setBrokenImages((prev) => ({ ...prev, [card.id]: true }))}
              className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#ECE9E2] to-[#DDD8CE] text-[13px] text-[#5C5954]">
              {card.title}
            </div>
          )}
        </div>
      </button>
    );
  };

  return (
    <section id="how-it-works" className="bg-[#FAF9F7] py-20 sm:py-28 border-t border-black/[0.05]">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        {/* Centered Header matching screenshot */}
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-medium tracking-[-0.035em] text-[#121210] leading-[1.08]">
            How it works
          </h2>
          <p className="mt-4 text-[15.5px] leading-[1.6] text-[#5C5954]">
            Tap any card around the device to preview how Stillwave adapts in real time—or press Start for a quiet live tone.
          </p>
        </div>

        {/* Centerpiece Composition: 2 Left Cards — Floating iPhone Timer — 2 Right Cards */}
        <div className="mt-14 sm:mt-16 grid gap-7 lg:grid-cols-[1fr_340px_1fr] lg:items-center lg:gap-8">
          {/* Left Column Cards */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1 order-2 lg:order-1">
            {leftCards.map(renderCard)}
          </div>

          {/* Center Interactive iPhone Frame */}
          <div className="order-1 lg:order-2 flex justify-center">
            <div className="w-full max-w-[336px] rounded-[46px] bg-[#161614] p-[11px] shadow-[0_32px_70px_-16px_rgba(18,18,16,0.28)]">
              <div className="relative overflow-hidden rounded-[36px] bg-white px-6 pb-8 pt-4 text-[#121210]">
                {/* Phone Status Bar */}
                <div className="flex items-center justify-between text-[12px] font-semibold text-[#121210] px-1">
                  <span className="tabular-nums">9:41</span>
                  <div className="h-[18px] w-[72px] rounded-full bg-[#161614]" aria-hidden="true" />
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <Wifi className="h-3.5 w-3.5 stroke-[2.2]" />
                    <div className="h-[10px] w-[19px] rounded-[3px] border border-[#121210] p-[1.5px]">
                      <div className="h-full w-full rounded-[1px] bg-[#121210]" />
                    </div>
                  </div>
                </div>

                {/* Inner Screen Header */}
                <div className="mt-9 flex items-center justify-between">
                  <h3 className="text-[22px] font-semibold tracking-[-0.025em] text-[#121210]">
                    Meditation Mode
                  </h3>
                  <button
                    type="button"
                    onClick={handleToggleSound}
                    aria-label={soundOn ? 'Mute synthesized audio' : 'Enable synthesized audio'}
                    title={soundOn ? 'Audio enabled' : 'Audio muted'}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F4F0] text-[#5C5954] transition-colors hover:text-[#121210] cursor-pointer"
                  >
                    {soundOn ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                  </button>
                </div>

                {/* Duration Segmented Controls */}
                <div className="mt-5 flex items-center gap-2">
                  {DURATIONS.map((min) => {
                    const active = durationMin === min;
                    return (
                      <button
                        key={min}
                        type="button"
                        onClick={() => handleDurationChange(min)}
                        className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium tabular-nums transition-all duration-150 cursor-pointer ${
                          active
                            ? 'bg-[#EFEDE8] text-[#121210]'
                            : 'bg-transparent text-[#9D9890] hover:text-[#5C5954]'
                        }`}
                      >
                        {min}
                        <span className="ml-0.5 text-[11px] font-normal">min</span>
                      </button>
                    );
                  })}
                </div>

                {/* Big Tabular Monospace Clock Display */}
                <div className="my-11 text-center">
                  <div
                    className="font-mono text-[46px] font-normal tracking-[-0.04em] tabular-nums text-[#121210] leading-none"
                    aria-live="off"
                  >
                    {formatTimer(isRunning ? remainingSec : elapsedSec, tenths)}
                  </div>
                  <p className="mt-3 text-[11.5px] text-[#8A867F]">
                    {isRunning
                      ? `Breathing cadence · ${selectedPreset.breathingPattern}`
                      : 'Ready when you are'}
                  </p>
                </div>

                {/* Interactive Audio Scrubber */}
                <div className="px-0.5">
                  <input
                    type="range"
                    aria-label="Session playback position"
                    min={0}
                    max={totalSec}
                    value={elapsedSec}
                    onChange={(e) => setElapsedSec(Number(e.target.value))}
                    className="stillwave-range w-full"
                    style={{
                      background: `linear-gradient(to right, #121210 0%, #121210 ${progressPct}%, rgba(18,18,16,0.12) ${progressPct}%, rgba(18,18,16,0.12) 100%)`,
                      height: '3px',
                      borderRadius: '9999px',
                    }}
                  />
                  <div className="mt-2 flex items-center justify-between font-mono text-[10.5px] tabular-nums text-[#9D9890]">
                    <span>
                      {String(Math.floor(elapsedSec / 60)).padStart(2, '0')}:
                      {String(elapsedSec % 60).padStart(2, '0')}
                    </span>
                    <span>
                      -{String(Math.floor(remainingSec / 60)).padStart(2, '0')}:
                      {String(remainingSec % 60).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="mt-2.5 text-center text-[11.5px] text-[#6E6A63] truncate">
                    {selectedPreset.trackTitle}
                  </p>
                </div>

                {/* Signature Round Action Button (Coral Stop when active, inspired directly by screenshot) */}
                <div className="mt-9 flex flex-col items-center">
                  <button
                    type="button"
                    onClick={handleToggleRun}
                    className={`flex h-[84px] w-[84px] items-center justify-center rounded-full text-[15px] font-medium transition-all duration-200 active:scale-[0.95] cursor-pointer ${
                      isRunning
                        ? 'bg-[#FCEAE6] text-[#BE4B3A] hover:bg-[#F9DCD6]'
                        : 'bg-[#141412] text-white hover:bg-[#2A2A26] shadow-[0_10px_26px_rgba(18,18,16,0.2)]'
                    }`}
                  >
                    {isRunning ? 'Stop' : 'Start'}
                  </button>
                  <p className="mt-4 text-center text-[11px] text-[#8A867F]">
                    {HOW_IT_WORKS_CARDS.find((c) => c.id === activeCardId)?.phoneCaption}
                  </p>
                </div>

                {/* Subtle home indicator */}
                <div className="mt-6 flex justify-center" aria-hidden="true">
                  <div className="h-[4px] w-[108px] rounded-full bg-black/15" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column Cards */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1 order-3">
            {rightCards.map(renderCard)}
          </div>
        </div>

        {/* Effortless 3-Step Summary Strip (per Landing Page Anatomy) */}
        <div className="mt-20 border-t border-black/[0.08] pt-12 grid gap-8 md:grid-cols-3">
          {[
            {
              step: 'Step 01',
              title: 'Check in for 10 seconds',
              desc: 'Tap how your mind feels before choosing a length. No surveys, no typing required.',
            },
            {
              step: 'Step 02',
              title: 'Listen to your tailored bed',
              desc: 'Stillwave blends breath pacing, gentle harmonics, and ambient acoustics to match.',
            },
            {
              step: 'Step 03',
              title: 'Notice steady shifts over time',
              desc: 'Quiet weekly summaries highlight calmer mornings and deeper sleep without streak pressure.',
            },
          ].map((item) => (
            <div key={item.step} className="flex flex-col">
              <span className="font-mono text-[12px] text-[#8A867F]">{item.step}</span>
              <h3 className="mt-2.5 text-[18px] font-semibold tracking-[-0.02em] text-[#121210]">
                {item.title}
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.6] text-[#5C5954]">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
