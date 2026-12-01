export interface RecitationCallbacks {
  onLineChange?: (lineIndex: number) => void;
  onComplete?: () => void;
  onError?: () => void;
}

class RecitationEngine {
  private audioCtx: AudioContext | null = null;
  private droneOscillators: OscillatorNode[] = [];
  private droneGain: GainNode | null = null;
  private lineTimers: number[] = [];
  private isPlayingState = false;
  private droneEnabledState = false;

  private ensureAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.audioCtx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.audioCtx = new AudioCtx();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      void this.audioCtx.resume();
    }
    return this.audioCtx;
  }

  public startDrone(): void {
    const ctx = this.ensureAudioContext();
    if (!ctx || this.droneEnabledState) return;
    this.droneEnabledState = true;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
    masterGain.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + 1.2);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(620, ctx.currentTime);

    masterGain.connect(filter);
    filter.connect(ctx.destination);
    this.droneGain = masterGain;

    // Classic Tanpura Sa - Pa - Sa tuning (C#3, G#3, C#4)
    const freqs = [138.59, 207.65, 277.18];
    this.droneOscillators = freqs.map((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 1 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      const individualGain = ctx.createGain();
      individualGain.gain.setValueAtTime(idx === 0 ? 0.5 : 0.25, ctx.currentTime);
      osc.connect(individualGain);
      individualGain.connect(masterGain);
      osc.start();
      return osc;
    });
  }

  public stopDrone(): void {
    this.droneEnabledState = false;
    if (this.droneGain && this.audioCtx) {
      const now = this.audioCtx.currentTime;
      this.droneGain.gain.setValueAtTime(Math.max(0.001, this.droneGain.gain.value), now);
      this.droneGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
      const oldOscs = [...this.droneOscillators];
      this.droneOscillators = [];
      window.setTimeout(() => {
        oldOscs.forEach((osc) => {
          try {
            osc.stop();
            osc.disconnect();
          } catch {
            // ignore already stopped
          }
        });
      }, 400);
    }
  }

  public playBellChime(): void {
    const ctx = this.ensureAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(554.37, now); // C#5 gentle temple bell harmonic
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 1.45);
  }

  public speakWord(text: string, rate = 0.85): void {
    this.playBellChime();
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const preferredVoice =
      voices.find((v) => v.lang.startsWith('sa')) ||
      voices.find((v) => v.lang.startsWith('hi')) ||
      voices.find((v) => v.lang === 'en-IN') ||
      voices[0];
    if (preferredVoice) utterance.voice = preferredVoice;
    utterance.rate = rate;
    utterance.pitch = 0.95;
    window.speechSynthesis.speak(utterance);
  }

  public reciteVerse(
    sanskritText: string,
    iastText: string,
    rate: number,
    withDrone: boolean,
    callbacks: RecitationCallbacks = {}
  ): void {
    this.stopRecitation();
    this.isPlayingState = true;

    if (withDrone) {
      this.startDrone();
    }
    this.playBellChime();

    const lines = sanskritText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    const iastLines = iastText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    const hasSpeech = typeof window !== 'undefined' && 'speechSynthesis' in window;
    let speechSucceeded = false;

    if (hasSpeech) {
      const voices = window.speechSynthesis.getVoices();
      const indicVoice =
        voices.find((v) => v.lang.startsWith('sa')) ||
        voices.find((v) => v.lang.startsWith('hi')) ||
        voices.find((v) => v.lang.startsWith('te')) ||
        voices.find((v) => v.lang === 'en-IN');

      // Use Devanagari if an Indic voice is available, otherwise speak clean IAST phonetics
      const linesToSpeak = indicVoice ? lines : iastLines;

      let currentIndex = 0;
      const speakNextLine = () => {
        if (!this.isPlayingState) return;
        if (currentIndex >= linesToSpeak.length) {
          this.isPlayingState = false;
          callbacks.onLineChange?.(-1);
          callbacks.onComplete?.();
          return;
        }

        callbacks.onLineChange?.(currentIndex);
        const utterance = new SpeechSynthesisUtterance(linesToSpeak[currentIndex]);
        if (indicVoice) utterance.voice = indicVoice;
        utterance.rate = Math.max(0.6, Math.min(1.4, rate * 0.85));
        utterance.pitch = 0.92;

        utterance.onend = () => {
          speechSucceeded = true;
          currentIndex += 1;
          const pauseTimer = window.setTimeout(speakNextLine, 420 / rate);
          this.lineTimers.push(pauseTimer);
        };

        utterance.onerror = () => {
          if (!speechSucceeded) {
            // Fallback to timed rhythmic cadence if browser speech synthesis fails
            this.runTimedCadence(lines.length, rate, callbacks);
          }
        };

        window.speechSynthesis.speak(utterance);
      };

      speakNextLine();
    } else {
      this.runTimedCadence(lines.length, rate, callbacks);
    }
  }

  private runTimedCadence(lineCount: number, rate: number, callbacks: RecitationCallbacks): void {
    const msPerLine = Math.round(3200 / rate);
    for (let i = 0; i < lineCount; i++) {
      const timer = window.setTimeout(() => {
        if (!this.isPlayingState) return;
        callbacks.onLineChange?.(i);
        this.playBellChime();
      }, i * msPerLine);
      this.lineTimers.push(timer);
    }
    const endTimer = window.setTimeout(() => {
      this.isPlayingState = false;
      callbacks.onLineChange?.(-1);
      callbacks.onComplete?.();
    }, lineCount * msPerLine + 400);
    this.lineTimers.push(endTimer);
  }

  public stopRecitation(): void {
    this.isPlayingState = false;
    this.lineTimers.forEach((t) => window.clearTimeout(t));
    this.lineTimers = [];
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.stopDrone();
  }
}

export const recitationEngine = new RecitationEngine();
