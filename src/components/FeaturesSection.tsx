import { useMemo, useState } from 'react';
import { Pause, Play, Sparkles } from 'lucide-react';
import { EVOLUTION_DATASETS, MoodPreset } from '../data/content';
import { ambientAudio, MixLevels } from '../utils/ambientAudio';

interface FeaturesSectionProps {
  selectedPreset: MoodPreset;
  audioActive: boolean;
  setAudioActive: (active: boolean) => void;
}

type RangeKey = '7D' | '30D' | '90D';
type MetricKey = 'calm' | 'focus' | 'rest';

const METRIC_META: Record<MetricKey, { label: string; stroke: string; fill: string }> = {
  calm: { label: 'Calm', stroke: '#121210', fill: 'rgba(18, 18, 16, 0.08)' },
  focus: { label: 'Focus', stroke: '#B97A34', fill: 'rgba(185, 122, 52, 0.10)' },
  rest: { label: 'Rest', stroke: '#4A615B', fill: 'rgba(74, 97, 91, 0.10)' },
};

const CHANNELS: Array<{ key: keyof MixLevels; label: string; note: string }> = [
  { key: 'rain', label: 'Rain on cedar', note: 'Soft bandpass pink noise' },
  { key: 'drone', label: 'Warm harmonic bed', note: 'Stereo binaural sine layer' },
  { key: 'brownNoise', label: 'Deep brown noise', note: 'Low-pass room quietness' },
  { key: 'bowl', label: 'Singing bowl chime', note: 'Resonant pacing cue' },
];

export function FeaturesSection({
  selectedPreset,
  audioActive,
  setAudioActive,
}: FeaturesSectionProps) {
  const [mix, setMix] = useState<MixLevels>(selectedPreset.mix);
  const [mixerPlaying, setMixerPlaying] = useState(false);
  const [range, setRange] = useState<RangeKey>('30D');
  const [metric, setMetric] = useState<MetricKey>('calm');
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const handleSlider = (key: keyof MixLevels, value: number) => {
    const next = { ...mix, [key]: value };
    setMix(next);
    if (mixerPlaying || audioActive) {
      ambientAudio.updateMix(next);
    }
  };

  const toggleMixerAudio = () => {
    if (mixerPlaying) {
      ambientAudio.stop();
      setMixerPlaying(false);
      setAudioActive(false);
    } else {
      ambientAudio.start(mix, selectedPreset.binauralBaseHz, selectedPreset.binauralBeatHz);
      setMixerPlaying(true);
      setAudioActive(true);
    }
  };

  const dataset = EVOLUTION_DATASETS[range];
  const chartData = useMemo(() => {
    const width = 520;
    const height = 210;
    const padX = 22;
    const padY = 22;
    const pts = dataset.points;
    const coords = pts.map((p, idx) => {
      const x = padX + (idx / Math.max(1, pts.length - 1)) * (width - padX * 2);
      const val = p[metric];
      const y = height - padY - ((val - 30) / 70) * (height - padY * 2);
      return { x, y, label: p.label, value: val };
    });

    const linePath = coords
      .map((c, idx) => {
        if (idx === 0) return `M ${c.x} ${c.y}`;
        const prev = coords[idx - 1];
        const cx = (prev.x + c.x) / 2;
        return `C ${cx} ${prev.y}, ${cx} ${c.y}, ${c.x} ${c.y}`;
      })
      .join(' ');

    const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${height - padY} L ${coords[0].x} ${height - padY} Z`;

    return { width, height, padY, coords, linePath, areaPath };
  }, [dataset, metric]);

  const activePoint =
    hoverIdx !== null ? chartData.coords[hoverIdx] : chartData.coords[chartData.coords.length - 1];

  return (
    <section id="features" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8 space-y-24 sm:space-y-32">
        {/* Benefit 1: Fall asleep faster & focus deeper — Interactive Soundscape Mixer */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-[13px] font-medium text-[#8A867F]">Adaptive acoustics</p>
            <h2 className="mt-3 text-[clamp(1.85rem,3.3vw,2.65rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[#121210]">
              Soundscapes you shape in{' '}
              <span className="font-serif italic font-normal text-[1.1em]">seconds.</span>
            </h2>
            <p className="mt-4 text-[16px] leading-[1.65] text-[#5C5954]">
              Quiet your room without repetitive loops. Blend rain, low-frequency warmth, and singing bowl cues directly in your browser using real-time audio synthesis.
            </p>
            <div className="mt-7 flex items-center gap-4">
              <button
                type="button"
                onClick={toggleMixerAudio}
                className="inline-flex items-center gap-2.5 rounded-xl bg-[#141412] px-6 py-3 text-[14px] font-medium text-white transition-all duration-150 hover:bg-[#2A2A26] active:scale-[0.98] cursor-pointer whitespace-nowrap"
              >
                {mixerPlaying ? (
                  <>
                    <Pause className="h-4 w-4" />
                    <span>Pause live sound</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" />
                    <span>Play soundscape</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  const next = { ...selectedPreset.mix };
                  setMix(next);
                  if (mixerPlaying) {
                    ambientAudio.updateMix(next);
                  }
                }}
                className="text-[13px] font-medium text-[#5C5954] underline decoration-black/20 underline-offset-4 transition-colors hover:text-[#121210] cursor-pointer whitespace-nowrap"
              >
                Match {selectedPreset.label} preset
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[24px] bg-[#F7F6F3] p-6 sm:p-9 border border-black/[0.06]">
              <div className="flex items-center justify-between pb-5 border-b border-black/[0.07]">
                <div>
                  <h3 className="text-[17px] font-semibold text-[#121210]">
                    Live studio mixer
                  </h3>
                  <p className="text-[13px] text-[#5C5954]">
                    {mixerPlaying
                      ? 'Synthesizing live audio via Web Audio API'
                      : 'Press play or drag any slider to tune your atmosphere'}
                  </p>
                </div>
                <span className="font-mono text-[12px] tabular-nums text-[#8A867F]">
                  {selectedPreset.binauralBeatHz} Hz beat
                </span>
              </div>

              <div className="mt-6 space-y-6">
                {CHANNELS.map((ch) => (
                  <div key={ch.key}>
                    <div className="flex items-baseline justify-between mb-2">
                      <div>
                        <span className="text-[14px] font-medium text-[#121210]">{ch.label}</span>
                        <span className="ml-2 text-[12px] text-[#8A867F] hidden sm:inline">
                          {ch.note}
                        </span>
                      </div>
                      <span className="font-mono text-[13px] tabular-nums text-[#5C5954]">
                        {mix[ch.key]}%
                      </span>
                    </div>
                    <input
                      type="range"
                      aria-label={`${ch.label} volume`}
                      min={0}
                      max={100}
                      value={mix[ch.key]}
                      onChange={(e) => handleSlider(ch.key, Number(e.target.value))}
                      className="stillwave-range w-full"
                      style={{
                        background: `linear-gradient(to right, #121210 0%, #121210 ${mix[ch.key]}%, rgba(18,18,16,0.12) ${mix[ch.key]}%, rgba(18,18,16,0.12) 100%)`,
                        height: '3px',
                        borderRadius: '9999px',
                      }}
                    />
                  </div>
                ))}
              </div>

              <div className="mt-7 pt-5 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-3">
                <span className="text-[12.5px] text-[#5C5954]">
                  Best experienced softly through headphones
                </span>
                <button
                  type="button"
                  onClick={() => {
                    if (!mixerPlaying) {
                      ambientAudio.start(mix, selectedPreset.binauralBaseHz, selectedPreset.binauralBeatHz);
                      setMixerPlaying(true);
                      setAudioActive(true);
                    }
                    ambientAudio.triggerBowlChime(0.55);
                  }}
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#121210] hover:opacity-75 transition-opacity cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#C2833E]" />
                  <span>Ring singing bowl</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Benefit 2: See quiet emotional shifts over weeks */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-7 order-2 lg:order-1">
            <div className="rounded-[24px] bg-white p-6 sm:p-9 border border-black/[0.08] shadow-[0_12px_36px_rgba(18,18,16,0.04)]">
              <div className="flex flex-wrap items-center justify-between gap-4">
                {/* Metric switcher */}
                <div className="inline-flex items-center gap-1 rounded-xl bg-[#F7F6F3] p-1">
                  {(Object.keys(METRIC_META) as MetricKey[]).map((key) => {
                    const active = metric === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setMetric(key)}
                        className={`rounded-lg px-3 py-1.5 text-[13px] font-medium transition-all cursor-pointer ${
                          active
                            ? 'bg-white text-[#121210] shadow-[0_1px_4px_rgba(18,18,16,0.08)]'
                            : 'text-[#5C5954] hover:text-[#121210]'
                        }`}
                      >
                        {METRIC_META[key].label}
                      </button>
                    );
                  })}
                </div>

                {/* Timeframe switcher */}
                <div className="inline-flex items-center gap-1 rounded-xl bg-[#F7F6F3] p-1">
                  {(['7D', '30D', '90D'] as RangeKey[]).map((r) => {
                    const active = range === r;
                    return (
                      <button
                        key={r}
                        type="button"
                        onClick={() => {
                          setRange(r);
                          setHoverIdx(null);
                        }}
                        className={`rounded-lg px-3 py-1.5 font-mono text-[12px] font-medium transition-all cursor-pointer ${
                          active
                            ? 'bg-[#141412] text-white'
                            : 'text-[#5C5954] hover:text-[#121210]'
                        }`}
                      >
                        {r}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active point readout */}
              <div className="mt-6 flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <span className="text-[12px] text-[#8A867F]">
                    {METRIC_META[metric].label} baseline · {activePoint.label}
                  </span>
                  <div className="mt-1 flex items-baseline gap-2">
                    <span className="font-mono text-[38px] font-medium tracking-[-0.03em] tabular-nums text-[#121210] leading-none">
                      {activePoint.value}
                    </span>
                    <span className="text-[13px] text-[#8A867F]">/ 100 index</span>
                  </div>
                </div>
                <div className="flex items-center gap-6 text-right">
                  <div>
                    <span className="block text-[11.5px] text-[#8A867F]">Focus gain</span>
                    <span className="font-mono text-[15px] font-medium tabular-nums text-[#121210]">
                      {dataset.focusDelta}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[11.5px] text-[#8A867F]">Avg sleep</span>
                    <span className="font-mono text-[15px] font-medium tabular-nums text-[#121210]">
                      {dataset.restScore}
                    </span>
                  </div>
                </div>
              </div>

              {/* Smooth SVG Area Chart */}
              <div className="mt-4 w-full overflow-hidden">
                <svg
                  viewBox={`0 0 ${chartData.width} ${chartData.height}`}
                  className="w-full h-auto overflow-visible"
                  role="img"
                  aria-label={`${METRIC_META[metric].label} trend over ${range}`}
                >
                  {[50, 70, 90].map((val) => {
                    const y = chartData.height - chartData.padY - ((val - 30) / 70) * (chartData.height - chartData.padY * 2);
                    return (
                      <line
                        key={val}
                        x1={22}
                        x2={chartData.width - 22}
                        y1={y}
                        y2={y}
                        stroke="rgba(18,18,16,0.06)"
                        strokeDasharray="4 4"
                      />
                    );
                  })}

                  <path d={chartData.areaPath} fill={METRIC_META[metric].fill} />
                  <path
                    d={chartData.linePath}
                    fill="none"
                    stroke={METRIC_META[metric].stroke}
                    strokeWidth={2.5}
                    strokeLinecap="round"
                  />

                  {chartData.coords.map((pt, idx) => {
                    const isFocused = hoverIdx === idx || (hoverIdx === null && idx === chartData.coords.length - 1);
                    return (
                      <g
                        key={pt.label}
                        className="cursor-pointer"
                        onMouseEnter={() => setHoverIdx(idx)}
                        onMouseLeave={() => setHoverIdx(null)}
                        onClick={() => setHoverIdx(idx)}
                      >
                        <circle cx={pt.x} cy={pt.y} r={14} fill="transparent" />
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isFocused ? 5.5 : 3.5}
                          fill={isFocused ? METRIC_META[metric].stroke : '#FFFFFF'}
                          stroke={METRIC_META[metric].stroke}
                          strokeWidth={2}
                        />
                        <text
                          x={pt.x}
                          y={chartData.height - 2}
                          textAnchor="middle"
                          fontSize="11"
                          fill={isFocused ? '#121210' : '#8A867F'}
                          fontFamily="IBM Plex Mono, monospace"
                        >
                          {pt.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <p className="mt-4 pt-4 border-t border-black/[0.06] text-[13.5px] text-[#5C5954]">
                {dataset.summary}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 order-1 lg:order-2">
            <p className="text-[13px] font-medium text-[#8A867F]">Longitudinal clarity</p>
            <h2 className="mt-3 text-[clamp(1.85rem,3.3vw,2.65rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[#121210]">
              Progress measured in calm, not{' '}
              <span className="font-serif italic font-normal text-[1.1em]">streaks.</span>
            </h2>
            <p className="mt-4 text-[16px] leading-[1.65] text-[#5C5954]">
              After each check-in, Stillwave quietly maps how your baseline steadies across days and months—helping you notice what genuinely restores your focus and evening rest.
            </p>
            <ul className="mt-7 space-y-3 border-t border-black/[0.08] pt-6 text-[14.5px] text-[#2A2926]">
              <li>Sample reflection summary shown above for preview purposes.</li>
              <li>Zero consecutive-day reset warnings or push notification guilt.</li>
              <li>Export or clear your personal emotional history anytime.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
