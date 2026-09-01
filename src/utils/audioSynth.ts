// Web Audio API Synthesizer for instant interactive playback of Song4U demos

class StudioAudioSynth {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private timer: number | null = null;
  private currentStep = 0;

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Play a single harmonic note
  private playNote(freq: number, type: OscillatorType, time: number, duration: number, gainValue = 0.15) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, time);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.exponentialRampToValueAtTime(gainValue, time + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(time);
    osc.stop(time + duration);
  }

  // Play kick / beat
  private playKick(time: number) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.frequency.setValueAtTime(120, time);
    osc.frequency.exponentialRampToValueAtTime(0.01, time + 0.3);

    gain.gain.setValueAtTime(0.3, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.3);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(time);
    osc.stop(time + 0.3);
  }

  // Play HiHat
  private playHiHat(time: number) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'highpass' as OscillatorType;
    osc.frequency.setValueAtTime(8000, time);

    gain.gain.setValueAtTime(0.05, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.08);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(time);
    osc.stop(time + 0.08);
  }

  public startPlayback(genre = 'rock', onProgress?: (percent: number, timeStr: string) => void) {
    this.initContext();
    this.stopPlayback();
    this.isPlaying = true;
    this.currentStep = 0;

    const chords = genre === 'rock' 
      ? [220, 261.63, 293.66, 329.63] // A minor rock
      : [261.63, 329.63, 392.00, 523.25]; // C major love ballad

    const stepInterval = 400; // ms
    const totalSteps = 120; // ~48 seconds

    this.timer = window.setInterval(() => {
      if (!this.isPlaying || !this.ctx) return;

      const now = this.ctx.currentTime;
      const stepInMeasure = this.currentStep % 8;
      const chordIndex = Math.floor((this.currentStep % 16) / 4);
      const rootFreq = chords[chordIndex % chords.length];

      // Play Beat
      if (stepInMeasure === 0 || stepInMeasure === 4) {
        this.playKick(now);
      }
      this.playHiHat(now);

      // Play Chords / Melody
      this.playNote(rootFreq, 'sawtooth', now, 0.4, 0.08);
      this.playNote(rootFreq * 1.5, 'sine', now + 0.1, 0.3, 0.05);

      this.currentStep++;
      const currentSeconds = Math.floor((this.currentStep * stepInterval) / 1000);
      const mins = Math.floor(currentSeconds / 60);
      const secs = currentSeconds % 60;
      const timeStr = `0${mins}:${secs < 10 ? '0' : ''}${secs}`;
      const percent = Math.min(100, (this.currentStep / totalSteps) * 100);

      if (onProgress) {
        onProgress(percent, timeStr);
      }

      if (this.currentStep >= totalSteps) {
        this.stopPlayback();
      }
    }, stepInterval);
  }

  public stopPlayback() {
    this.isPlaying = false;
    if (this.timer !== null) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  public isSynthesizing() {
    return this.isPlaying;
  }
}

export const audioSynth = new StudioAudioSynth();
