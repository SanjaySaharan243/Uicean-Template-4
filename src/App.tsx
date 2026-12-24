import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroAndLogos } from './components/HeroAndLogos';
import { ProblemAndSolution } from './components/ProblemAndSolution';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FeaturesSection } from './components/FeaturesSection';
import { HowItWorksShowcase } from './components/HowItWorksShowcase';
import { PricingAndObjections } from './components/PricingAndObjections';
import { FinalCtaAndFooter } from './components/FinalCtaAndFooter';
import { DemoModal, TrialModal } from './components/Modals';
import { MOOD_PRESETS, MoodPreset } from './data/content';
import { ambientAudio } from './utils/ambientAudio';

export default function App() {
  const [selectedPreset, setSelectedPreset] = useState<MoodPreset>(MOOD_PRESETS[0]);
  const [launchSignal, setLaunchSignal] = useState(0);
  const [audioActive, setAudioActive] = useState(false);

  const [demoOpen, setDemoOpen] = useState(false);
  const [trialModal, setTrialModal] = useState<{
    open: boolean;
    planName: string;
    billing: 'monthly' | 'annual';
    priceLabel: string;
  }>({
    open: false,
    planName: 'Personal',
    billing: 'annual',
    priceLabel: '$8/mo',
  });

  useEffect(() => {
    return () => {
      ambientAudio.stop();
    };
  }, []);

  const handleOpenDefaultTrial = () => {
    setTrialModal({
      open: true,
      planName: 'Personal',
      billing: 'annual',
      priceLabel: '$8/mo',
    });
  };

  const handleSelectPlan = (
    planName: string,
    billing: 'monthly' | 'annual',
    priceLabel: string
  ) => {
    setTrialModal({ open: true, planName, billing, priceLabel });
  };

  const handleLaunchInPhone = (preset: MoodPreset) => {
    setSelectedPreset(preset);
    setLaunchSignal((n) => n + 1);
    const el = document.getElementById('how-it-works');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#121210]">
      <Navbar onOpenDemo={() => setDemoOpen(true)} />

      <main>
        {/* 1. Hero Section + 2. Companies / Featured In */}
        <HeroAndLogos onStartTrial={handleOpenDefaultTrial} />

        {/* 3. Problem / Agitation + 4. Solution (with interactive check-in) */}
        <ProblemAndSolution
          selectedPreset={selectedPreset}
          onSelectPreset={setSelectedPreset}
          onLaunchInPhone={handleLaunchInPhone}
        />

        {/* 5. Testimonials / Reviews */}
        <TestimonialsSection />

        {/* 6. Features / Benefits (live sound mixer + evolution trend chart) */}
        <FeaturesSection
          selectedPreset={selectedPreset}
          audioActive={audioActive}
          setAudioActive={setAudioActive}
        />

        {/* 7. How It Works (signature iPhone Meditation Mode timer + 4 photo cards + 3 steps) */}
        <HowItWorksShowcase
          selectedPreset={selectedPreset}
          onSelectPreset={setSelectedPreset}
          launchSignal={launchSignal}
          audioActive={audioActive}
          setAudioActive={setAudioActive}
        />

        {/* Pricing + 8. Objection Handling (guarantees + FAQ accordion) */}
        <PricingAndObjections onSelectPlan={handleSelectPlan} />

        {/* 9. Final CTA + 10. Footer / Buildup */}
        <FinalCtaAndFooter
          onStartTrial={handleOpenDefaultTrial}
          onOpenDemo={() => setDemoOpen(true)}
        />
      </main>

      <DemoModal
        open={demoOpen}
        onClose={() => setDemoOpen(false)}
        preset={selectedPreset}
        onStartTrial={handleOpenDefaultTrial}
      />

      <TrialModal
        open={trialModal.open}
        onClose={() => setTrialModal((prev) => ({ ...prev, open: false }))}
        planName={trialModal.planName}
        billing={trialModal.billing}
        priceLabel={trialModal.priceLabel}
      />
    </div>
  );
}
