// Lightweight browser Web Audio API synthesizer for gentle meditation soundscapes.
// Generates filtered noise (rain/brown noise), subtle harmonic drone, binaural beats,
// and an optional resonant bowl chime with zero external audio asset dependencies.

export interface MixLevels {
  rain: number; // 0..100
  drone: number; // 0..100
  brownNoise: number; // 0..100
  bowl: number; // 0..100
}

class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private rainGain: GainNode | null = null;
  private brownGain: GainNode | null = null;
  private droneGain: GainNode | null = null;
  private bowlInterval: number | null = null;
  private leftOsc: OscillatorNode | null = null;
  private rightOsc: OscillatorNode | null = null;
  private droneOsc: OscillatorNode | null = null;
  private droneOscHarmonic: OscillatorNode | null = null;
  private bowlLevel = 0;
  private isPlaying = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    return this.ctx;
  }

  private createNoiseBuffer(ctx: AudioContext, type: 'pink' | 'brown'): AudioBuffer {
    const bufferSize = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    if (type === 'brown') {
      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = data[i];
        data[i] *= 2.8;
      }
    } else {
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
        data[i] *= 0.08;
        b6 = white * 0.115926;
      }
    }
    return buffer;
  }

  public triggerBowlChime(intensity = 0.35): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || intensity <= 0.01) return;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime;
    const freqs = [261.63, 523.25 * 1.003, 783.99 * 0.998];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);

      const peak = (intensity * 0.06) / (idx + 1);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(peak, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 4.8 - idx * 0.7);

      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(now);
      osc.stop(now + 5.0);
    });
  }

  public start(mix: MixLevels, baseHz = 174, beatHz = 10): boolean {
    const ctx = this.ensureContext();
    if (!ctx) return false;

    if (this.isPlaying) {
      this.updateMix(mix, baseHz, beatHz);
      return true;
    }

    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.exponentialRampToValueAtTime(0.65, now + 0.8);
    master.connect(ctx.destination);
    this.masterGain = master;

    // Rain layer (filtered pink noise)
    const rainSource = ctx.createBufferSource();
    rainSource.buffer = this.createNoiseBuffer(ctx, 'pink');
    rainSource.loop = true;
    const rainFilter = ctx.createBiquadFilter();
    rainFilter.type = 'bandpass';
    rainFilter.frequency.value = 1150;
    rainFilter.Q.value = 0.6;
    const rainGain = ctx.createGain();
    rainGain.gain.value = (mix.rain / 100) * 0.25;
    rainSource.connect(rainFilter);
    rainFilter.connect(rainGain);
    rainGain.connect(master);
    rainSource.start(now);
    this.rainGain = rainGain;

    // Warm Brown Noise layer
    const brownSource = ctx.createBufferSource();
    brownSource.buffer = this.createNoiseBuffer(ctx, 'brown');
    brownSource.loop = true;
    const brownFilter = ctx.createBiquadFilter();
    brownFilter.type = 'lowpass';
    brownFilter.frequency.value = 260;
    const brownGain = ctx.createGain();
    brownGain.gain.value = (mix.brownNoise / 100) * 0.24;
    brownSource.connect(brownFilter);
    brownFilter.connect(brownGain);
    brownGain.connect(master);
    brownSource.start(now);
    this.brownGain = brownGain;

    // Subtle Stereo Binaural / Warm Drone layer
    const droneGain = ctx.createGain();
    droneGain.gain.value = (mix.drone / 100) * 0.085;
    droneGain.connect(master);
    this.droneGain = droneGain;

    const leftOsc = ctx.createOscillator();
    const rightOsc = ctx.createOscillator();
    const droneOsc = ctx.createOscillator();
    const droneOscHarmonic = ctx.createOscillator();

    leftOsc.type = 'sine';
    rightOsc.type = 'sine';
    droneOsc.type = 'sine';
    droneOscHarmonic.type = 'sine';

    leftOsc.frequency.value = baseHz;
    rightOsc.frequency.value = baseHz + beatHz;
    droneOsc.frequency.value = baseHz * 0.5;
    droneOscHarmonic.frequency.value = baseHz * 1.5;

    const hasStereo = typeof ctx.createStereoPanner === 'function';
    if (hasStereo) {
      const panL = ctx.createStereoPanner();
      panL.pan.value = -0.75;
      const panR = ctx.createStereoPanner();
      panR.pan.value = 0.75;
      leftOsc.connect(panL);
      panL.connect(droneGain);
      rightOsc.connect(panR);
      panR.connect(droneGain);
    } else {
      leftOsc.connect(droneGain);
      rightOsc.connect(droneGain);
    }

    const subGain = ctx.createGain();
    subGain.gain.value = 0.45;
    droneOsc.connect(subGain);
    droneOscHarmonic.connect(subGain);
    subGain.connect(droneGain);

    leftOsc.start(now);
    rightOsc.start(now);
    droneOsc.start(now);
    droneOscHarmonic.start(now);

    this.leftOsc = leftOsc;
    this.rightOsc = rightOsc;
    this.droneOsc = droneOsc;
    this.droneOscHarmonic = droneOscHarmonic;

    this.bowlLevel = mix.bowl;
    if (this.bowlLevel > 5) {
      this.triggerBowlChime(this.bowlLevel / 100);
    }
    this.bowlInterval = window.setInterval(() => {
      if (this.isPlaying && this.bowlLevel > 8) {
        this.triggerBowlChime(this.bowlLevel / 100);
      }
    }, 9500);

    this.isPlaying = true;
    return true;
  }

  public updateMix(mix: MixLevels, baseHz?: number, beatHz?: number): void {
    this.bowlLevel = mix.bowl;
    if (!this.ctx || !this.isPlaying) return;
    const now = this.ctx.currentTime;
    if (this.rainGain) {
      this.rainGain.gain.setTargetAtTime((mix.rain / 100) * 0.25, now, 0.15);
    }
    if (this.brownGain) {
      this.brownGain.gain.setTargetAtTime((mix.brownNoise / 100) * 0.24, now, 0.15);
    }
    if (this.droneGain) {
      this.droneGain.gain.setTargetAtTime((mix.drone / 100) * 0.085, now, 0.15);
    }
    if (typeof baseHz === 'number' && typeof beatHz === 'number') {
      this.leftOsc?.frequency.setTargetAtTime(baseHz, now, 0.35);
      this.rightOsc?.frequency.setTargetAtTime(baseHz + beatHz, now, 0.35);
      this.droneOsc?.frequency.setTargetAtTime(baseHz * 0.5, now, 0.35);
      this.droneOscHarmonic?.frequency.setTargetAtTime(baseHz * 1.5, now, 0.35);
    }
  }

  public stop(): void {
    if (!this.ctx || !this.isPlaying) return;
    this.isPlaying = false;
    if (this.bowlInterval !== null) {
      window.clearInterval(this.bowlInterval);
      this.bowlInterval = null;
    }

    const oldCtx = this.ctx;
    const oldMaster = this.masterGain;
    this.ctx = null;
    this.masterGain = null;
    this.rainGain = null;
    this.brownGain = null;
    this.droneGain = null;
    this.leftOsc = null;
    this.rightOsc = null;
    this.droneOsc = null;
    this.droneOscHarmonic = null;

    if (oldMaster) {
      try {
        const now = oldCtx.currentTime;
        oldMaster.gain.cancelScheduledValues(now);
        oldMaster.gain.setValueAtTime(Math.max(0.0001, oldMaster.gain.value), now);
        oldMaster.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
        window.setTimeout(() => {
          oldCtx.close().catch(() => {});
        }, 420);
      } catch {
        oldCtx.close().catch(() => {});
      }
    } else {
      oldCtx.close().catch(() => {});
    }
  }
}

export const ambientAudio = new AmbientAudioEngine();
