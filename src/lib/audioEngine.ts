import type { LetterId } from '../types/studio';

// Pentatonic C-major notes (frequencies in Hz) for gentle kids marimba/kalimba
const PENTATONIC = [
  523.25, // C5
  587.33, // D5
  659.25, // E5
  783.99, // G5
  880.0,  // A5
  1046.5, // C6
];

const MELODY_PATTERN = [0, 2, 3, 4, 3, 2, 1, 2, 0, 2, 4, 5, 4, 3, 2, 1];

// Bright xylophone scale for A-Z letter entrance chimes
const CHIME_SCALE = [
  523.25, // C5
  587.33, // D5
  659.25, // E5
  698.46, // F5
  783.99, // G5
  880.0,  // A5
  987.77, // B5
  1046.5, // C6
];

export class KidsAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private streamDest: MediaStreamAudioDestinationNode | null = null;
  private muted = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.35;
      this.masterGain.connect(this.ctx.destination);
      this.streamDest = this.ctx.createMediaStreamDestination();
      this.masterGain.connect(this.streamDest);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.35, this.ctx.currentTime, 0.03);
    }
  }

  public getExportStream(): MediaStream | null {
    this.ensureContext();
    return this.streamDest?.stream || null;
  }

  public playMarimbaStep(stepIndex: number) {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const noteIdx = MELODY_PATTERN[stepIndex % MELODY_PATTERN.length];
    const freq = PENTATONIC[noteIdx];
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);

    const overGain = ctx.createGain();
    overGain.gain.setValueAtTime(0.08, now);
    overGain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);

    osc.connect(gain);
    overtone.connect(overGain);
    overGain.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + 0.5);
    overtone.stop(now + 0.5);

    // Soft bass root every 4 steps
    if (stepIndex % 4 === 0) {
      const bass = ctx.createOscillator();
      const bGain = ctx.createGain();
      bass.type = 'sine';
      bass.frequency.setValueAtTime(stepIndex % 8 === 0 ? 261.63 : 196.0, now);
      bGain.gain.setValueAtTime(0.001, now);
      bGain.gain.linearRampToValueAtTime(0.14, now + 0.02);
      bGain.gain.exponentialRampToValueAtTime(0.001, now + 0.75);
      bass.connect(bGain);
      bGain.connect(this.masterGain);
      bass.start(now);
      bass.stop(now + 0.78);
    }
  }

  public playLetterChime(letter: LetterId) {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const code = Math.max(0, letter.charCodeAt(0) - 65);
    const baseNote = CHIME_SCALE[code % CHIME_SCALE.length];
    const thirdNote = CHIME_SCALE[(code + 2) % CHIME_SCALE.length];
    const notes = [baseNote, thirdNote];

    notes.forEach((freq, i) => {
      const start = now + i * 0.095;
      const osc = ctx.createOscillator();
      const sparkle = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);

      sparkle.type = 'sine';
      sparkle.frequency.setValueAtTime(freq * 2, start);

      const spGain = ctx.createGain();
      spGain.gain.setValueAtTime(0.06, start);
      spGain.gain.exponentialRampToValueAtTime(0.001, start + 0.16);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.16, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.28);

      osc.connect(gain);
      sparkle.connect(spGain);
      spGain.connect(gain);
      gain.connect(this.masterGain!);

      osc.start(start);
      sparkle.start(start);
      osc.stop(start + 0.3);
      sparkle.stop(start + 0.3);
    });
  }

  public dispose() {
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.masterGain = null;
      this.streamDest = null;
    }
  }
}
