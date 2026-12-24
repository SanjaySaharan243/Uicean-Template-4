import { useState } from 'react';
import { Check, ChevronDown, Lock, WifiOff, RotateCcw } from 'lucide-react';
import { FAQ_ITEMS } from '../data/content';

interface PricingAndObjectionsProps {
  onSelectPlan: (planName: string, billing: 'monthly' | 'annual', priceLabel: string) => void;
}

const GUARANTEES = [
  {
    icon: RotateCcw,
    title: 'Cancel in one tap',
    body: 'Receive a quiet reminder 48 hours before your 7-day trial ends. No fees or retention mazes.',
  },
  {
    icon: Lock,
    title: 'Private by architecture',
    body: 'Check-ins stay encrypted to your account. We never sell, rent, or advertise against your moods.',
  },
  {
    icon: WifiOff,
    title: 'Built for offline stillness',
    body: 'Core soundscapes, breathwork rhythms, and frequency layers travel cleanly with zero Wi-Fi.',
  },
];

export function PricingAndObjections({ onSelectPlan }: PricingAndObjectionsProps) {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('annual');
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  const personalPrice = billing === 'annual' ? '$8' : '$13';
  const personalSub = billing === 'annual' ? '$96 billed yearly · Save 38%' : 'Billed monthly · Cancel anytime';

  const familyPrice = billing === 'annual' ? '$14' : '$21';
  const familySub = billing === 'annual' ? '$168 billed yearly · Up to 5 members' : 'Billed monthly · Up to 5 members';

  return (
    <>
      {/* Pricing Section */}
      <section id="pricing" className="bg-[#F7F6F3] py-20 sm:py-28 border-t border-black/[0.05]">
        <div className="mx-auto max-w-[1040px] px-5 sm:px-8">
          <div className="flex flex-col items-center text-center">
            <p className="text-[13px] font-medium text-[#8A867F]">Simple membership</p>
            <h2 className="mt-3 text-[clamp(1.9rem,3.4vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[#121210]">
              Begin with seven days of{' '}
              <span className="font-serif italic font-normal text-[1.12em]">quiet.</span>
            </h2>
            <p className="mt-3 max-w-md text-[15.5px] text-[#5C5954]">
              Every tier includes full adaptive check-ins, binaural audio beds, offline listening, and weekly reflection notes.
            </p>

            {/* Billing segmented toggle */}
            <div className="mt-8 inline-flex items-center gap-1 rounded-xl bg-white p-1 border border-black/[0.07]">
              <button
                type="button"
                onClick={() => setBilling('monthly')}
                className={`rounded-lg px-4 py-2 text-[13px] font-medium transition-all cursor-pointer whitespace-nowrap ${
                  billing === 'monthly'
                    ? 'bg-[#141412] text-white'
                    : 'text-[#5C5954] hover:text-[#121210]'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBilling('annual')}
                className={`rounded-lg px-4 py-2 text-[13px] font-medium transition-all cursor-pointer whitespace-nowrap ${
                  billing === 'annual'
                    ? 'bg-[#141412] text-white'
                    : 'text-[#5C5954] hover:text-[#121210]'
                }`}
              >
                Annual · Save 38%
              </button>
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {/* Personal Tier */}
            <div className="flex flex-col justify-between rounded-[26px] bg-[#141412] p-8 sm:p-10 text-white">
              <div>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-[22px] font-semibold tracking-[-0.02em]">Personal</h3>
                  <span className="text-[12px] text-[#F4B452]">Most popular</span>
                </div>
                <p className="mt-2 text-[14px] text-white/65">
                  For daily calm, deeper sleep, and focused afternoons.
                </p>

                <div className="mt-8 flex items-baseline gap-2">
                  <span className="font-mono text-[46px] font-medium tracking-[-0.04em] tabular-nums leading-none">
                    {personalPrice}
                  </span>
                  <span className="text-[14px] text-white/60">/ month</span>
                </div>
                <p className="mt-2 text-[13px] text-white/55">{personalSub}</p>

                <ul className="mt-8 space-y-3.5 border-t border-white/10 pt-7 text-[14.5px] text-white/85">
                  {[
                    'Unlimited real-time emotional check-ins',
                    'Full binaural, rain, and harmonic audio mixer',
                    'Adaptive breathwork from 3 to 60 minutes',
                    'Offline downloads for travel and flights',
                    'Weekly baseline clarity summaries',
                  ].map((feat) => (
                    <li key={feat} className="flex items-start gap-3">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#D4974D]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectPlan('Personal', billing, `${personalPrice}/mo`)}
                className="mt-9 w-full rounded-xl bg-white px-6 py-3.5 text-[14.5px] font-semibold text-[#121210] transition-all duration-150 hover:bg-[#F5F3EE] active:scale-[0.99] cursor-pointer"
              >
                Start 7-day free trial
              </button>
            </div>

            {/* Household Tier */}
            <div className="flex flex-col justify-between rounded-[26px] bg-white p-8 sm:p-10 text-[#121210] border border-black/[0.08]">
              <div>
                <h3 className="text-[22px] font-semibold tracking-[-0.02em]">Household</h3>
                <p className="mt-2 text-[14px] text-[#5C5954]">
                  Share private Stillwave spaces with up to five people at home.
                </p>

                <div className="mt-8 flex items-baseline gap-2">
                  <span className="font-mono text-[46px] font-medium tracking-[-0.04em] tabular-nums leading-none">
                    {familyPrice}
                  </span>
                  <span className="text-[14px] text-[#8A867F]">/ month</span>
                </div>
                <p className="mt-2 text-[13px] text-[#8A867F]">{familySub}</p>

                <ul className="mt-8 space-y-3.5 border-t border-black/[0.08] pt-7 text-[14.5px] text-[#2A2926]">
                  {[
                    'Everything included in Personal',
                    'Five completely private member profiles',
                    'Evening wind-down stories for younger listeners',
                    'Cross-device sync across iOS, Android, and Web',
                    'Priority support from our calm care team',
                  ].map((feat) => (
                    <li key={feat} className="flex items-start gap-3">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#121210]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectPlan('Household', billing, `${familyPrice}/mo`)}
                className="mt-9 w-full rounded-xl bg-[#141412] px-6 py-3.5 text-[14.5px] font-semibold text-white transition-all duration-150 hover:bg-[#2A2A26] active:scale-[0.99] cursor-pointer"
              >
                Start household trial
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Objection Handling Section — Trust Pillars + FAQ Accordion */}
      <section id="faq" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-[1040px] px-5 sm:px-8">
          {/* 3 Proactive Guarantees */}
          <div className="grid gap-6 md:grid-cols-3 pb-16 sm:pb-20 border-b border-black/[0.07]">
            {GUARANTEES.map((g) => {
              const Icon = g.icon;
              return (
                <div key={g.title} className="flex flex-col">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7F6F3] text-[#121210]">
                    <Icon className="h-4.5 w-4.5 stroke-[1.8]" />
                  </div>
                  <h3 className="mt-5 text-[17px] font-semibold tracking-[-0.015em] text-[#121210]">
                    {g.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.6] text-[#5C5954]">{g.body}</p>
                </div>
              );
            })}
          </div>

          {/* FAQ Accordion */}
          <div className="mt-16 sm:mt-20 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-[13px] font-medium text-[#8A867F]">Common questions</p>
              <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.35rem)] font-medium leading-[1.14] tracking-[-0.03em] text-[#121210]">
                Honest answers before you{' '}
                <span className="font-serif italic font-normal text-[1.1em]">begin.</span>
              </h2>
              <p className="mt-3 text-[14.5px] leading-[1.6] text-[#5C5954]">
                No hidden lock-ins, no confusing science claims—just clarity on how Stillwave fits into a busy day.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-black/[0.08] border-y border-black/[0.08]">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer group"
                    >
                      <span className="text-[16px] font-medium text-[#121210] transition-colors group-hover:text-[#5C5954]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-4.5 w-4.5 shrink-0 text-[#8A867F] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#121210]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-6 pr-8 text-[15px] leading-[1.65] text-[#5C5954]">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
