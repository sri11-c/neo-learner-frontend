/**
 * Reusable client-side speech synthesis (TTS) service.
 * Handles locale normalization, voice loading, voiceschanged updates, and safe fallbacks.
 */
class SpeechService {
  private synth: SpeechSynthesis | null = null;
  private voices: SpeechSynthesisVoice[] = [];
  private voicesLoaded: boolean = false;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
      this.loadVoices();
      
      // Monitor system voice changes
      if (window.speechSynthesis.addEventListener) {
        window.speechSynthesis.addEventListener('voiceschanged', () => this.loadVoices());
      } else {
        // Fallback for older browsers
        (window.speechSynthesis as any).onvoiceschanged = () => this.loadVoices();
      }
    }
  }

  /**
   * Refreshes the cache of system speech synthesis voices.
   */
  private loadVoices() {
    if (!this.synth) return;
    this.voices = this.synth.getVoices() || [];
    if (this.voices.length > 0) {
      this.voicesLoaded = true;
    }
  }

  /**
   * Maps a simplified 2-letter language code to standard SpeechSynthesis regional locales.
   */
  public getLocaleCode(code: string): string {
    const clean = code.toLowerCase().trim();
    switch (clean) {
      case 'ta': return 'ta-IN';
      case 'hi': return 'hi-IN';
      case 'te': return 'te-IN';
      case 'kn': return 'kn-IN';
      case 'ml': return 'ml-IN';
      case 'en': return 'en-US';
      case 'de': return 'de-DE';
      default: return code.includes('-') ? code : `${code}-${code.toUpperCase()}`;
    }
  }

  /**
   * Finds the best available SpeechSynthesisVoice matching the target locale.
   */
  private findBestVoice(locale: string): SpeechSynthesisVoice | null {
    if (this.voices.length === 0) {
      this.loadVoices();
    }

    const targetLocale = this.getLocaleCode(locale);
    const targetLangPrefix = targetLocale.split('-')[0];

    // Attempt 1: Exact match on locale string (e.g. 'hi-IN')
    let matched = this.voices.find(v => v.lang === targetLocale || v.lang.replace('_', '-') === targetLocale);
    if (matched) return matched;

    // Attempt 2: Match prefix language code (e.g. 'hi')
    matched = this.voices.find(v => v.lang.split('-')[0] === targetLangPrefix || v.lang.split('_')[0] === targetLangPrefix);
    if (matched) return matched;

    // Attempt 3: English or system default fallback
    matched = this.voices.find(v => v.default);
    if (matched) return matched;

    // Attempt 4: Return first voice list
    return this.voices.length > 0 ? this.voices[0] : null;
  }

  /**
   * Synthesizes and speaks text using best-matching local voice synthesis.
   */
  public speak(text: string, locale: string = 'en'): Promise<void> {
    return new Promise((resolve) => {
      if (!this.synth) {
        resolve();
        return;
      }

      try {
        // Cancel active/queued speech to prevent overlapping or blocked audio state
        this.synth.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        const resolvedLocale = this.getLocaleCode(locale);
        utterance.lang = resolvedLocale;

        const bestVoice = this.findBestVoice(locale);
        if (bestVoice) {
          utterance.voice = bestVoice;
        }

        utterance.onend = () => {
          resolve();
        };

        utterance.onerror = (err) => {
          // Handle error gracefully without logging console error exceptions
          resolve();
        };

        // Safety: trigger timeout in case TTS gets stuck without firing onend
        setTimeout(() => {
          resolve();
        }, 10000);

        this.synth.speak(utterance);
      } catch (err) {
        resolve();
      }
    });
  }

  /**
   * Instantly stops any ongoing voice synthesis.
   */
  public cancel(): void {
    if (this.synth) {
      try {
        this.synth.cancel();
      } catch (e) {}
    }
  }

  /**
   * Pauses vocal synthesis.
   */
  public pause(): void {
    if (this.synth) {
      try {
        this.synth.pause();
      } catch (e) {}
    }
  }

  /**
   * Resumes vocal synthesis.
   */
  public resume(): void {
    if (this.synth) {
      try {
        this.synth.resume();
      } catch (e) {}
    }
  }

  /**
   * Returns true if voice synthesis is active.
   */
  public isSpeaking(): boolean {
    return this.synth ? this.synth.speaking : false;
  }
}

export const speechService = new SpeechService();
export default speechService;
