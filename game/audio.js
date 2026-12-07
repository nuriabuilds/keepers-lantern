// The Keeper's Lantern — small sounds, made with WebAudio, no audio files.
// Everything starts on the player's first gesture, so browsers allow it.

export class SoundBank {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensure() {
    if (!this.ctx) {
      const Ctor = window.AudioContext || window.webkitAudioContext;
      if (Ctor) this.ctx = new Ctor();
    }
    if (this.ctx && this.ctx.state === 'suspended') void this.ctx.resume();
  }

  tone(freq, startIn, dur, type = 'sine', gain = 0.12) {
    if (!this.ctx || this.muted) return;
    const t0 = this.ctx.currentTime + startIn;
    const osc = this.ctx.createOscillator();
    const amp = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    amp.gain.setValueAtTime(0, t0);
    amp.gain.linearRampToValueAtTime(gain, t0 + 0.02);
    amp.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    osc.connect(amp).connect(this.ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  play(kind) {
    this.ensure();
    if (!this.ctx || this.muted) return;
    switch (kind) {
      case 'pickup':
        this.tone(659, 0, 0.16);
        this.tone(880, 0.09, 0.22);
        break;
      case 'unlock':
        this.tone(180, 0, 0.12, 'triangle', 0.18);
        this.tone(520, 0.12, 0.14, 'triangle', 0.14);
        break;
      case 'pour':
        this.tone(300, 0, 0.3, 'sine', 0.06);
        this.tone(240, 0.15, 0.3, 'sine', 0.06);
        break;
      case 'light':
        this.tone(523, 0, 0.3);
        this.tone(659, 0.12, 0.3);
        this.tone(784, 0.24, 0.5);
        this.tone(1047, 0.4, 0.6, 'sine', 0.08);
        break;
      case 'meow':
        if (!this.ctx) break;
        {
          const t0 = this.ctx.currentTime;
          const osc = this.ctx.createOscillator();
          const amp = this.ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(620, t0);
          osc.frequency.exponentialRampToValueAtTime(420, t0 + 0.28);
          amp.gain.setValueAtTime(0.1, t0);
          amp.gain.exponentialRampToValueAtTime(0.001, t0 + 0.3);
          osc.connect(amp).connect(this.ctx.destination);
          osc.start(t0);
          osc.stop(t0 + 0.32);
        }
        break;
      case 'click':
      default:
        this.tone(440, 0, 0.06, 'sine', 0.06);
        break;
    }
  }
}
