(function (ns) {
  'use strict';

  class SoundPlayer {
    playCorrect() {
      throw new Error('SoundPlayer#playCorrect must be implemented');
    }

    playWrong() {
      throw new Error('SoundPlayer#playWrong must be implemented');
    }

    playFanfare() {
      throw new Error('SoundPlayer#playFanfare must be implemented');
    }

    isEnabled() {
      throw new Error('SoundPlayer#isEnabled must be implemented');
    }

    toggle() {
      throw new Error('SoundPlayer#toggle must be implemented');
    }
  }

  class WebAudioSoundService extends SoundPlayer {
    constructor(win = window) {
      super();
      this.win = win;
      this.enabled = true;
      this.audioCtx = null;
    }

    isEnabled() {
      return this.enabled;
    }

    toggle() {
      this.enabled = !this.enabled;
      return this.enabled;
    }

    _ensureContext() {
      if (!this.enabled) return null;
      const AudioCtx = this.win.AudioContext || this.win.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.audioCtx) {
        this.audioCtx = new AudioCtx();
      }
      if (this.audioCtx.state === 'suspended') {
        this.audioCtx.resume().catch(() => {});
      }
      return this.audioCtx;
    }

    _playTone(freq, startOffset, duration, type = 'sine', volume = 0.14) {
      const ctx = this._ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime + startOffset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(volume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    }

    playCorrect() {
      this._playTone(523.25, 0, 0.14, 'triangle', 0.16);
      this._playTone(659.25, 0.1, 0.16, 'triangle', 0.16);
      this._playTone(783.99, 0.2, 0.24, 'triangle', 0.18);
    }

    playWrong() {
      this._playTone(310, 0, 0.16, 'sine', 0.14);
      this._playTone(240, 0.14, 0.24, 'sine', 0.14);
    }

    playFanfare() {
      this._playTone(523.25, 0, 0.14, 'triangle', 0.16);
      this._playTone(659.25, 0.12, 0.14, 'triangle', 0.16);
      this._playTone(783.99, 0.24, 0.14, 'triangle', 0.16);
      this._playTone(1046.5, 0.38, 0.42, 'triangle', 0.2);
    }
  }

  ns.services.SoundPlayer = SoundPlayer;
  ns.services.WebAudioSoundService = WebAudioSoundService;
})(window.PancasilaQuiz);
