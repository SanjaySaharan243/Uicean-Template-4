import { FormEvent, useEffect, useState } from 'react';
import { Check, Pause, Play, X } from 'lucide-react';
import { MoodPreset } from '../data/content';
import { ambientAudio } from '../utils/ambientAudio';

interface DemoModalProps {
  open: boolean;
  onClose: () => void;
  preset: MoodPreset;
  onStartTrial: () => void;
}

export function DemoModal({ open, onClose, preset, onStartTrial }: DemoModalProps) {
  const [playing, setPlaying] = useState(false);
  const [phase, setPhase] = useState<'Inhale' | 'Hold' | 'Exhale'>('Inhale');

  useEffect(() => {
    if (!open) {
      if (playing) {
        ambientAudio.stop();
        setPlaying(false);
      }
      return;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose, playing]);

  useEffect(() => {
    if (!open || !playing) return;
    let step = 0;
    const cycle = () => {
      step = (step + 1) % 3;
      setPhase(step === 0 ? 'Inhale' : step === 1 ? 'Hold' : 'Exhale');
    };
    const timer = window.setInterval(cycle, 2700);
    return () => window.clearInterval(timer);
  }, [open, playing]);

  if (!open) return null;

  const togglePlay = () => {
    if (playing) {
      ambientAudio.stop();
      setPlaying(false);
    } else {
      ambientAudio.start(preset.mix, preset.binauralBaseHz, preset.binauralBeatHz);
      setPhase('Inhale');
      setPlaying(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-[28px] bg-[#141412] p-7 sm:p-9 text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[12px] text-white/55">Guided audio preview</p>
            <h2 id="demo-modal-title" className="mt-1 text-[24px] font-medium tracking-[-0.025em]">
              Take one quiet minute
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close demo preview"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/75 transition-colors hover:bg-white/20 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Breathing Visualizer Circle */}
        <div className="my-10 flex flex-col items-center justify-center">
          <div className="relative flex h-44 w-44 items-center justify-center">
            <div
              className={`absolute inset-0 rounded-full border border-[#D4974D]/35 bg-[#D4974D]/10 ${
                playing ? 'animate-breathe' : ''
              }`}
            />
            <div
              className={`absolute inset-5 rounded-full border border-white/20 bg-white/[0.06] ${
                playing ? 'animate-breathe' : ''
              }`}
            />
            <div className="relative z-10 text-center">
              <p className="font-serif italic text-[26px] text-white leading-none">
                {playing ? phase : 'Ready'}
              </p>
              <p className="mt-1.5 font-mono text-[11px] text-white/55">
                {preset.frequencyLabel}
              </p>
            </div>
          </div>

          <p className="mt-5 max-w-xs text-center text-[13.5px] leading-[1.55] text-white/65">
            {preset.breathGuidance}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3">
          <button
            type="button"
            onClick={togglePlay}
            className="flex w-full sm:flex-1 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-[14px] font-semibold text-[#121210] transition-colors hover:bg-[#F5F3EE] cursor-pointer"
          >
            {playing ? (
              <>
                <Pause className="h-4 w-4" />
                <span>Pause preview</span>
              </>
            ) : (
              <>
                <Play className="h-4 w-4" />
                <span>Play live demo</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              ambientAudio.stop();
              setPlaying(false);
              onClose();
              onStartTrial();
            }}
            className="w-full sm:w-auto rounded-xl border border-white/20 px-5 py-3 text-[14px] font-medium text-white transition-colors hover:bg-white/10 whitespace-nowrap cursor-pointer"
          >
            Start 7-day trial
          </button>
        </div>
      </div>
    </div>
  );
}

interface TrialModalProps {
  open: boolean;
  onClose: () => void;
  planName: string;
  billing: 'monthly' | 'annual';
  priceLabel: string;
}

const GOALS = ['Deeper sleep', 'Steadier focus', 'Less daily stress', 'Quiet mornings'];

export function TrialModal({ open, onClose, planName, billing, priceLabel }: TrialModalProps) {
  const [email, setEmail] = useState('');
  const [goal, setGoal] = useState(GOALS[0]);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (open) {
      setSubmitted(false);
      setError('');
    }
  }, [open]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address to continue.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="trial-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-[28px] bg-white p-7 sm:p-9 text-[#121210] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[12px] text-[#8A867F]">
              {planName} · {billing === 'annual' ? 'Annual' : 'Monthly'} ({priceLabel})
            </p>
            <h2 id="trial-modal-title" className="mt-1 text-[23px] font-semibold tracking-[-0.025em]">
              {submitted ? 'Your quiet space is ready' : 'Start your 7-day free trial'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close trial dialog"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F7F6F3] text-[#5C5954] transition-colors hover:text-[#121210] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-7">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F7F6F3] text-[#121210]">
              <Check className="h-5 w-5" />
            </div>
            <p className="mt-5 text-[15px] leading-[1.6] text-[#5C5954]">
              We reserved your 7-day <strong className="font-semibold text-[#121210]">{planName}</strong> preview tuned for <strong className="font-semibold text-[#121210]">{goal.toLowerCase()}</strong>. No charge occurs during this frontend preview.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-7 w-full rounded-xl bg-[#141412] px-6 py-3.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#2A2A26] cursor-pointer"
            >
              Return to Stillwave
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
            <div>
              <label className="block text-[13px] font-medium text-[#121210]">
                What brings you here most?
              </label>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {GOALS.map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGoal(g)}
                    className={`rounded-xl px-3 py-2.5 text-[13px] font-medium transition-all cursor-pointer border ${
                      goal === g
                        ? 'bg-[#141412] text-white border-[#141412]'
                        : 'bg-[#F7F6F3] text-[#121210] border-transparent hover:border-black/15'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="trial-email" className="block text-[13px] font-medium text-[#121210]">
                Email address
              </label>
              <input
                id="trial-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError('');
                }}
                placeholder="you@domain.com"
                className="mt-2 w-full rounded-xl border border-black/15 px-4 py-3 text-[14px] text-[#121210] placeholder:text-[#A39E96] focus:border-[#121210] focus:outline-none"
              />
              {error && <p className="mt-1.5 text-[12px] text-[#BE4B3A]">{error}</p>}
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#141412] px-6 py-3.5 text-[14.5px] font-semibold text-white transition-all hover:bg-[#2A2A26] active:scale-[0.99] cursor-pointer"
            >
              Begin free 7-day trial
            </button>
            <p className="text-center text-[12px] text-[#8A867F]">
              Cancel in one tap anytime · Reminder sent 48 hours before renewal
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
