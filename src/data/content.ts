export const IMAGES = {
  heroHand: '/src/assets/images/hero_stillwave_hand_1798117169573.jpg',
  checkinSolitude: '/src/assets/images/checkin_solitude_1798117170094.jpg',
  personalizationEye: '/src/assets/images/personalization_eye_1798117169951.jpg',
  evolutionReflection: '/src/assets/images/evolution_reflection_1798117169549.jpg',
  tailoredPortrait: '/src/assets/images/tailored_portrait_1798117170130.jpg',
  ctaHorizon: '/src/assets/images/cta_calm_water_1798117171306.jpg',
} as const;

export interface MoodPreset {
  id: 'scattered' | 'overwhelmed' | 'fatigued' | 'restless';
  label: string;
  description: string;
  recommendedMinutes: 15 | 30 | 60;
  trackTitle: string;
  frequencyLabel: string;
  breathingPattern: string;
  breathGuidance: string;
  binauralBaseHz: number;
  binauralBeatHz: number;
  mix: {
    rain: number;
    drone: number;
    brownNoise: number;
    bowl: number;
  };
}

export const MOOD_PRESETS: MoodPreset[] = [
  {
    id: 'scattered',
    label: 'Scattered',
    description: 'Too many open tabs and shallow focus.',
    recommendedMinutes: 15,
    trackTitle: '40 Hz Binaural Beats · Quiet Focus',
    frequencyLabel: '40 Hz Gamma Focus',
    breathingPattern: '4 - 4 - 4 - 4',
    breathGuidance: 'Inhale 4s, hold 4s, exhale 4s, rest 4s to anchor scattered attention.',
    binauralBaseHz: 200,
    binauralBeatHz: 40,
    mix: { rain: 28, drone: 45, brownNoise: 60, bowl: 20 },
  },
  {
    id: 'overwhelmed',
    label: 'Overwhelmed',
    description: 'Tight shoulders, racing thoughts, high tension.',
    recommendedMinutes: 15,
    trackTitle: '10 Hz Alpha Wave · Soft Unwind',
    frequencyLabel: '10 Hz Alpha Calm',
    breathingPattern: '4 - 7 - 8',
    breathGuidance: 'Extend each exhale longer than the inhale to quiet your nervous system.',
    binauralBaseHz: 174,
    binauralBeatHz: 10,
    mix: { rain: 68, drone: 55, brownNoise: 30, bowl: 35 },
  },
  {
    id: 'fatigued',
    label: 'Fatigued',
    description: 'Heavy afternoons where coffee only adds jitters.',
    recommendedMinutes: 30,
    trackTitle: '6 Hz Theta Drift · Deep Rest',
    frequencyLabel: '6 Hz Theta Restore',
    breathingPattern: '5 - 0 - 5',
    breathGuidance: 'Coherent breathing at six breaths per minute restores steady alertness.',
    binauralBaseHz: 156,
    binauralBeatHz: 6,
    mix: { rain: 42, drone: 64, brownNoise: 48, bowl: 18 },
  },
  {
    id: 'restless',
    label: 'Restless',
    description: 'Late nights with a mind that will not power down.',
    recommendedMinutes: 60,
    trackTitle: '2 Hz Delta Tide · Sleep Harbor',
    frequencyLabel: '2 Hz Delta Sleep',
    breathingPattern: '4 - 2 - 7',
    breathGuidance: 'Gradually slow every cycle as ambient rain and sub-tones dim away.',
    binauralBaseHz: 136,
    binauralBeatHz: 2,
    mix: { rain: 74, drone: 32, brownNoise: 72, bowl: 10 },
  },
];

export interface ProblemPoint {
  number: string;
  id: string;
  title: string;
  description: string;
  detail: string;
  insight: string;
}

export const PROBLEM_POINTS: ProblemPoint[] = [
  {
    number: '01.',
    id: 'static',
    title: 'One-size recordings ignore how you actually feel',
    description:
      'Scrolling through 800 pre-recorded tracks when your mind is racing adds friction right when you need stillness most.',
    detail: 'Same script on a calm Sunday and a frantic Tuesday.',
    insight:
      'Stillwave opens directly to a 10-second check-in so you never hunt through folders when overwhelmed.',
  },
  {
    number: '02.',
    id: 'rigid',
    title: 'Rigid 20-minute blocks trigger quiet guilt',
    description:
      'Most practices assume an empty hour and a spotless room. When life interrupts, people abandon the habit completely.',
    detail: '68% of new meditators stop inside 14 days.',
    insight:
      'Sessions flex effortlessly between a 3-minute desk reset and a full 60-minute evening descent.',
  },
  {
    number: '03.',
    id: 'streaks',
    title: 'Streak counters punish normal human weeks',
    description:
      'Watching a golden flame reset to zero after one missed morning turns mindfulness into another performance chore.',
    detail: 'Calm should never feel like a scoreboard.',
    insight:
      'We track gradual baseline patterns across calm, focus, and sleep—never consecutive-day pressure.',
  },
];

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  organization: string;
  category: 'Sleep' | 'Focus' | 'Stress Relief';
  rating: string;
  source: string;
  result: string;
  quote: string;
  initials: string;
  tone: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Hannah Lindqvist',
    role: 'Principal Product Designer',
    organization: 'Northline Studio',
    category: 'Focus',
    rating: '5.0',
    source: 'App Store',
    result: 'Cut afternoon context-switching in half within 3 weeks',
    quote:
      'I dropped three other apps because picking a track felt like homework. Stillwave notices when I am scattered and drops me straight into a 40 Hz audio bed that actually holds my attention.',
    initials: 'HL',
    tone: 'bg-[#E8E4DC] text-[#3B3730]',
  },
  {
    id: 't2',
    name: 'David Okonkwo',
    role: 'Emergency Physician',
    organization: 'Mercy General Hospital',
    category: 'Sleep',
    rating: '5.0',
    source: 'App Store',
    result: 'Fell asleep 35 minutes faster after rotating night shifts',
    quote:
      'Coming home wired at 6 a.m., generic body scans kept me wide awake. The gentle exhale pacing and delta rain layer finally let my heart rate settle without a cheery voice talking over it.',
    initials: 'DO',
    tone: 'bg-[#DFE4E2] text-[#2B3733]',
  },
  {
    id: 't3',
    name: 'Mei-Ling Zhou',
    role: 'VP of Operations',
    organization: 'Harbor Logistics',
    category: 'Stress Relief',
    rating: '4.9',
    source: 'Google Play',
    result: 'Averaged 14 minutes less daily stress spike across 6 weeks',
    quote:
      'The best part is zero guilt. When I miss two days during quarterly close, there is no broken streak nagging me—just a calm, tailored session waiting whenever I sit back down.',
    initials: 'MZ',
    tone: 'bg-[#EAE3E0] text-[#45342F]',
  },
  {
    id: 't4',
    name: 'Tomasz Kowalski',
    role: 'Architectural Photographer',
    organization: 'Kowalski Visuals',
    category: 'Focus',
    rating: '5.0',
    source: 'Product Hunt',
    result: 'Replaced afternoon espresso with 15-minute resets',
    quote:
      'The typography, sound design, and pacing feel like they were crafted by musicians rather than growth hackers. It is the only app on my phone that makes my shoulders drop on launch.',
    initials: 'TK',
    tone: 'bg-[#E3E4E6] text-[#32363C]',
  },
  {
    id: 't5',
    name: 'Claire Beaumont',
    role: 'Clinical Psychologist',
    organization: 'Bayside Practice',
    category: 'Stress Relief',
    rating: '5.0',
    source: 'App Store',
    result: 'Recommended to 40+ patients for daily emotional grounding',
    quote:
      'Patients stick with Stillwave because it meets them inside their actual nervous system state instead of asking them to force positivity. The weekly evolution view is quietly insightful.',
    initials: 'CB',
    tone: 'bg-[#EBE6D9] text-[#423B2B]',
  },
  {
    id: 't6',
    name: 'Rohan Kulkarni',
    role: 'Staff Software Engineer',
    organization: 'MetricFlow',
    category: 'Sleep',
    rating: '4.9',
    source: 'Google Play',
    result: 'Reduced midnight wake-ups from 4x to under 1x per week',
    quote:
      'The ambient mixer alone is worth the membership. Balancing brown noise against rain and soft cedar drone keeps late-night rumination completely at bay.',
    initials: 'RK',
    tone: 'bg-[#E0E4E8] text-[#2D3844]',
  },
];

export interface EvolutionPoint {
  label: string;
  calm: number;
  focus: number;
  rest: number;
}

export const EVOLUTION_DATASETS: Record<'7D' | '30D' | '90D', {
  points: EvolutionPoint[];
  calmAvg: string;
  focusDelta: string;
  restScore: string;
  summary: string;
}> = {
  '7D': {
    points: [
      { label: 'Mon', calm: 52, focus: 48, rest: 60 },
      { label: 'Tue', calm: 58, focus: 55, rest: 63 },
      { label: 'Wed', calm: 54, focus: 62, rest: 59 },
      { label: 'Thu', calm: 66, focus: 64, rest: 70 },
      { label: 'Fri', calm: 72, focus: 70, rest: 74 },
      { label: 'Sat', calm: 79, focus: 68, rest: 82 },
      { label: 'Sun', calm: 84, focus: 75, rest: 86 },
    ],
    calmAvg: '66',
    focusDelta: '+18%',
    restScore: '7.4 hrs',
    summary: 'Midweek tension dipped smoothly after three short morning check-ins.',
  },
  '30D': {
    points: [
      { label: 'Wk 1', calm: 46, focus: 51, rest: 54 },
      { label: 'Wk 2', calm: 57, focus: 58, rest: 62 },
      { label: 'Wk 3', calm: 68, focus: 69, rest: 73 },
      { label: 'Wk 4', calm: 76, focus: 74, rest: 81 },
      { label: 'Wk 5', calm: 82, focus: 80, rest: 85 },
    ],
    calmAvg: '74',
    focusDelta: '+29%',
    restScore: '7.8 hrs',
    summary: 'Evening wind-downs lowered restless nights by 42% compared to last month.',
  },
  '90D': {
    points: [
      { label: 'Oct', calm: 42, focus: 45, rest: 50 },
      { label: 'Mid Oct', calm: 54, focus: 56, rest: 58 },
      { label: 'Nov', calm: 63, focus: 66, rest: 68 },
      { label: 'Mid Nov', calm: 72, focus: 73, rest: 76 },
      { label: 'Dec', calm: 79, focus: 78, rest: 82 },
      { label: 'Now', calm: 86, focus: 84, rest: 89 },
    ],
    calmAvg: '81',
    focusDelta: '+41%',
    restScore: '8.1 hrs',
    summary: 'Consistent short resets built a noticeably steadier baseline under pressure.',
  },
};

export interface HowItWorksCard {
  id: 'checkin' | 'personalize' | 'evolve' | 'tailored';
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  phoneCaption: string;
  presetId: MoodPreset['id'];
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}

export const HOW_IT_WORKS_CARDS: HowItWorksCard[] = [
  {
    id: 'checkin',
    title: 'Instant Emotional Check-in',
    description:
      'Stillwave takes a quick ten-second pulse, gently mapping how rested or tense you feel right now.',
    image: IMAGES.checkinSolitude,
    imageAlt: 'Person meditating in quiet sunlight against concrete wall',
    phoneCaption: 'Check-in complete · Calibrated to calm',
    presetId: 'overwhelmed',
    position: 'top-left',
  },
  {
    id: 'personalize',
    title: 'Real-Time Personalization',
    description:
      'Every tone, pause, and breath cue adapts live to match your energy rather than playing a rigid tape.',
    image: IMAGES.personalizationEye,
    imageAlt: 'Calm close-up portrait by soft window daylight',
    phoneCaption: 'Adaptive pacing · 40 Hz focus layer active',
    presetId: 'scattered',
    position: 'top-right',
  },
  {
    id: 'evolve',
    title: 'Understand How You Evolve',
    description:
      'Notice subtle emotional patterns over weeks with quiet summaries—zero streak pressure, just clarity.',
    image: IMAGES.evolutionReflection,
    imageAlt: 'Two calm people resting beside tall studio windows in morning light',
    phoneCaption: 'Baseline shifted · +29% steady calm this month',
    presetId: 'fatigued',
    position: 'bottom-left',
  },
  {
    id: 'tailored',
    title: 'Tailored Sessions',
    description:
      'From three-minute desk resets to deep sleep journeys, sit with the exact atmosphere the moment calls for.',
    image: IMAGES.tailoredPortrait,
    imageAlt: 'Serene portrait in soft diffused window light',
    phoneCaption: 'Sleep harbor · Slow 2 Hz delta descent',
    presetId: 'restless',
    position: 'bottom-right',
  },
];

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'thoughts',
    question: 'My mind never stops racing—will meditation actually work for me?',
    answer:
      'Yes. Stillwave does not ask you to empty your mind or sit in silence for an hour. By pairing tactile breath counts with layered sound frequencies tuned to your current state, your attention gets a steady anchor from the very first minute.',
  },
  {
    id: 'difference',
    question: 'How is Stillwave different from pre-recorded meditation libraries?',
    answer:
      'Traditional libraries ask you to browse hundreds of static recordings when you already feel drained. Stillwave starts with a brief mood check-in and dynamically blends breathing cadence, frequency layer, ambient texture, and session length for that exact moment.',
  },
  {
    id: 'headphones',
    question: 'Do I need headphones for the binaural audio sessions?',
    answer:
      'Headphones unlock the full stereo binaural effect, especially for 40 Hz focus and 2 Hz sleep layers. Without headphones, the warm drone, rain acoustics, and gentle breath cues still play beautifully through your phone or laptop speakers.',
  },
  {
    id: 'privacy',
    question: 'Is my emotional check-in data kept private?',
    answer:
      'Strictly. Check-in notes and mood reflections stay encrypted and private to your account. We never sell personal wellness data, share profiles with advertisers, or train external marketing models on your entries.',
  },
  {
    id: 'trial',
    question: 'What happens when my 7-day free trial ends?',
    answer:
      'We send a quiet reminder two days before your trial finishes. You can cancel in one tap straight from settings with zero fees or exit surveys, or stay subscribed at your selected monthly or annual rate.',
  },
  {
    id: 'offline',
    question: 'Can I listen while traveling or completely offline?',
    answer:
      'Every core frequency bed, rain soundscape, and breathing cadence saves locally for flights, commutes, and screen-free evenings without needing cellular reception or Wi-Fi.',
  },
];

export const PRESS_LOGOS = [
  { name: 'MONOCLE', style: 'tracking-[0.22em] font-semibold text-sm' },
  { name: 'Kinfolk', style: 'font-serif italic text-xl tracking-normal' },
  { name: 'WIRED', style: 'tracking-[0.28em] font-bold text-xs' },
  { name: 'The Atlantic', style: 'font-serif text-lg tracking-tight font-medium' },
  { name: 'QUARTZ', style: 'tracking-[0.18em] font-semibold text-sm' },
  { name: 'Fast Company', style: 'font-semibold tracking-tight text-sm' },
];
