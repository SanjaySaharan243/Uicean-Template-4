import { FormEvent, useState } from 'react';
import { ArrowRight, Check, Star } from 'lucide-react';
import { IMAGES } from '../data/content';

interface FinalCtaAndFooterProps {
  onStartTrial: () => void;
  onOpenDemo: () => void;
}

export function FinalCtaAndFooter({ onStartTrial, onOpenDemo }: FinalCtaAndFooterProps) {
  const [imgError, setImgError] = useState(false);
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!valid) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    setEmailError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <>
      {/* Final CTA Section — Bookends the Hero's warm-noir serene photography */}
      <section className="bg-white pb-16 sm:pb-24">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-8">
          <div className="relative overflow-hidden rounded-[26px] sm:rounded-[30px] bg-[#141412] px-6 py-20 sm:py-28 text-center">
            {!imgError ? (
              <img
                src={IMAGES.ctaHorizon}
                alt="Still dark water meeting a calm amber twilight horizon"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="absolute inset-0 h-full w-full object-cover object-center scale-[1.09]"
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-b from-[#17191C] via-[#1C1A16] to-[#111110]" />
            )}

            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/68" />
            <div className="grain-overlay pointer-events-none absolute inset-0" />

            <div className="relative z-10 mx-auto max-w-2xl">
              <p className="text-[13px] text-white/70">Start free today · Cancel anytime</p>
              <h2 className="mt-4 text-[clamp(2rem,4.2vw,3.35rem)] font-medium leading-[1.08] tracking-[-0.03em] text-white">
                Make room for a quieter{' '}
                <span className="font-serif italic font-normal text-[1.12em]">tomorrow.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-md text-[15.5px] leading-[1.6] text-white/72">
                Join 24,000+ people trading noisy habit streaks for calm, adaptive sessions that actually meet the day.
              </p>

              <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
                <button
                  type="button"
                  onClick={onStartTrial}
                  className="inline-flex items-center justify-center rounded-2xl bg-white px-8 py-4 text-[15px] font-semibold text-[#121210] transition-all duration-150 hover:bg-[#F5F3EE] active:scale-[0.98] whitespace-nowrap cursor-pointer"
                >
                  Start 7-day free trial
                </button>
                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="inline-flex items-center justify-center rounded-2xl border border-white/25 bg-white/5 px-7 py-4 text-[15px] font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/12 whitespace-nowrap cursor-pointer"
                >
                  Preview audio demo
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Structured Footer / Buildup */}
      <footer className="border-t border-black/[0.07] bg-white pt-16 pb-12">
        <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Brand + Newsletter */}
            <div className="lg:col-span-4">
              <a
                href="#home"
                className="text-[20px] font-semibold tracking-[-0.03em] text-[#121210]"
              >
                Stillwave
              </a>
              <p className="mt-3 max-w-xs text-[14px] leading-[1.6] text-[#5C5954]">
                Adaptive meditation and acoustic design for restless, thoughtful minds.
              </p>

              <form onSubmit={handleSubscribe} className="mt-6 max-w-sm" noValidate>
                <label htmlFor="newsletter-email" className="block text-[13px] font-medium text-[#121210]">
                  Sunday notes on rest and attention
                </label>
                {subscribed ? (
                  <div className="mt-2.5 flex items-center gap-2 rounded-xl bg-[#F7F6F3] px-4 py-3 text-[13.5px] text-[#121210]">
                    <Check className="h-4 w-4 text-[#4A615B] shrink-0" />
                    <span>You are on the list. First note arrives Sunday morning.</span>
                  </div>
                ) : (
                  <div className="mt-2.5 flex gap-2">
                    <input
                      id="newsletter-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (emailError) setEmailError('');
                      }}
                      placeholder="you@domain.com"
                      className="min-w-0 flex-1 rounded-xl border border-black/15 bg-white px-3.5 py-2.5 text-[14px] text-[#121210] placeholder:text-[#A39E96] focus:border-[#121210] focus:outline-none"
                    />
                    <button
                      type="submit"
                      aria-label="Subscribe to Sunday notes"
                      className="inline-flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-xl bg-[#141412] text-white transition-colors hover:bg-[#2A2A26] cursor-pointer"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
                {emailError && (
                  <p className="mt-2 text-[12px] text-[#BE4B3A]">{emailError}</p>
                )}
              </form>
            </div>

            {/* Links Matrix */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
              <div>
                <h3 className="text-[13px] font-semibold text-[#121210]">Product</h3>
                <ul className="mt-4 space-y-2.5 text-[13.5px] text-[#5C5954]">
                  <li><a href="#problem" className="hover:text-[#121210] transition-colors">Why Stillwave</a></li>
                  <li><a href="#solution" className="hover:text-[#121210] transition-colors">Adaptive Check-in</a></li>
                  <li><a href="#features" className="hover:text-[#121210] transition-colors">Sound Mixer</a></li>
                  <li><a href="#how-it-works" className="hover:text-[#121210] transition-colors">Meditation Mode</a></li>
                  <li><a href="#pricing" className="hover:text-[#121210] transition-colors">Pricing</a></li>
                </ul>
              </div>
              <div>
                <h3 className="text-[13px] font-semibold text-[#121210]">Resources</h3>
                <ul className="mt-4 space-y-2.5 text-[13.5px] text-[#5C5954]">
                  <li><a href="#reviews" className="hover:text-[#121210] transition-colors">Listener Stories</a></li>
                  <li><a href="#faq" className="hover:text-[#121210] transition-colors">Common Questions</a></li>
                  <li><button type="button" onClick={onOpenDemo} className="hover:text-[#121210] transition-colors cursor-pointer">Interactive Demo</button></li>
                  <li><button type="button" onClick={onStartTrial} className="hover:text-[#121210] transition-colors cursor-pointer">Free Trial</button></li>
                </ul>
              </div>
              <div>
                <h3 className="text-[13px] font-semibold text-[#121210]">Company</h3>
                <ul className="mt-4 space-y-2.5 text-[13.5px] text-[#5C5954]">
                  <li><a href="#home" className="hover:text-[#121210] transition-colors">About</a></li>
                  <li><a href="#faq" className="hover:text-[#121210] transition-colors">Privacy Charter</a></li>
                  <li><a href="#pricing" className="hover:text-[#121210] transition-colors">Households</a></li>
                  <li><a href="mailto:hello@stillwave.app" className="hover:text-[#121210] transition-colors">Contact</a></li>
                </ul>
              </div>
            </div>

            {/* Trust Summary Column */}
            <div className="lg:col-span-3 flex flex-col items-start lg:items-end justify-between">
              <div className="rounded-[18px] bg-[#F7F6F3] p-5 w-full max-w-[240px]">
                <div className="flex items-center gap-1 text-[#D4974D]" aria-label="4.8 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                  <span className="ml-1 font-mono text-[12px] font-semibold tabular-nums text-[#121210]">
                    4.8
                  </span>
                </div>
                <p className="mt-2 text-[13px] font-medium text-[#121210]">
                  6,400+ verified reviews
                </p>
                <p className="mt-0.5 text-[12px] text-[#8A867F]">
                  iOS App Store · Google Play
                </p>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-black/[0.06] pt-6 text-[12.5px] text-[#8A867F]">
            <p>© {new Date().getFullYear()} Stillwave Labs. All rights reserved.</p>
            <div className="flex items-center gap-5">
              <a href="#faq" className="hover:text-[#121210] transition-colors">Terms</a>
              <a href="#faq" className="hover:text-[#121210] transition-colors">Privacy</a>
              <a href="#home" className="hover:text-[#121210] transition-colors">Back to top</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
