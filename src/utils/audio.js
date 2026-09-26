// Web Audio API Synthesizer for Liquid Glass Ambience and Interactive SFX
// 100% self-contained, no external audio files required.

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.ambientGain = null;
    this.ambientNodes = [];
    this.isMuted = true;
    this.subscribers = new Set();
  }

  init() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.ctx = new AudioContext();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  subscribe(callback) {
    this.subscribers.add(callback);
    return () => this.subscribers.delete(callback);
  }

  notify() {
    this.subscribers.forEach((cb) => cb({ isMuted: this.isMuted }));
  }

  toggleSound() {
    this.init();
    if (!this.ctx) return false;

    if (this.isMuted) {
      this.isMuted = false;
      this.startAmbient();
      this.playChime(587.33, 0.15, 'sine'); // High D
      setTimeout(() => this.playChime(880, 0.2, 'sine'), 100); // A5
    } else {
      this.isMuted = true;
      this.stopAmbient();
      this.playClick();
    }
    this.notify();
    return !this.isMuted;
  }

  // Futuristic ambient soundscape: relaxing ethereal pad chord
  startAmbient() {
    if (!this.ctx || this.isMuted) return;

    this.stopAmbient();

    try {
      const masterGain = this.ctx.createGain();
      masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.035, this.ctx.currentTime + 3);
      masterGain.connect(this.ctx.destination);
      this.ambientGain = masterGain;

      // Chord frequencies: D3 (146.83Hz), A3 (220Hz), D4 (293.66Hz), F#4 (369.99Hz)
      const freqs = [146.83, 220.00, 293.66, 369.99];

      freqs.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const filter = this.ctx.createBiquadFilter();
        const gain = this.ctx.createGain();

        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

        // Lowpass filter for warm, dreamy glass tone
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(450 + idx * 80, this.ctx.currentTime);
        filter.Q.setValueAtTime(2, this.ctx.currentTime);

        gain.gain.setValueAtTime(0.25, this.ctx.currentTime);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(masterGain);

        osc.start();
        this.ambientNodes.push(osc);
      });
    } catch (e) {
      console.warn('Web Audio ambient failed to start:', e);
    }
  }

  stopAmbient() {
    if (this.ambientGain && this.ctx) {
      try {
        this.ambientGain.gain.setValueAtTime(this.ambientGain.gain.value, this.ctx.currentTime);
        this.ambientGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.8);
      } catch (e) {
        // ignore
      }
    }
    setTimeout(() => {
      this.ambientNodes.forEach((node) => {
        try { node.stop(); node.disconnect(); } catch (e) {}
      });
      this.ambientNodes = [];
    }, 900);
  }

  // Crisp, tactile glass button click SFX
  playClick() {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(1200, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(300, this.ctx.currentTime + 0.04);

      filter.type = 'highpass';
      filter.frequency.setValueAtTime(600, this.ctx.currentTime);

      gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.05);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + 0.06);
    } catch (e) {
      // AudioContext not ready or allowed yet
    }
  }

  // Melodic glass chime for actions like emoji reactions & card interactions
  playChime(freq = 880, duration = 0.25, type = 'sine') {
    if (this.isMuted) return;
    this.init();
    if (!this.ctx) return;

    try {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      gain.gain.setValueAtTime(0.06, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {
      // AudioContext error suppressed
    }
  }

  // Celebratory chord for guestbook submit or CV download
  playSuccess() {
    if (this.isMuted) return;
    this.playChime(523.25, 0.3); // C5
    setTimeout(() => this.playChime(659.25, 0.3), 80); // E5
    setTimeout(() => this.playChime(783.99, 0.4), 160); // G5
    setTimeout(() => this.playChime(1046.50, 0.6), 240); // C6
  }
}

export const soundEngine = new SoundEngine();
