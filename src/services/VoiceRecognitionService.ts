/**
 * Reusable client-side voice recognition and microphone analysis service.
 * Standardizes browser Web Speech API, provides microphone stream access, and exposes AnalyserNode.
 */
class VoiceRecognitionService {
  private recognition: any = null;
  private audioContext: AudioContext | null = null;
  private mediaStreamSource: MediaStreamAudioSourceNode | null = null;
  private analyser: AnalyserNode | null = null;

  /**
   * Returns true if SpeechRecognition is supported by the browser.
   */
  public isSupported(): boolean {
    if (typeof window === 'undefined') return false;
    const Speech = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    return !!Speech;
  }

  /**
   * Request microphone stream and return the MediaStream object.
   */
  public async getMicStream(): Promise<MediaStream> {
    if (typeof navigator === 'undefined' || !navigator.mediaDevices) {
      throw new Error("Media devices not supported in this browser context");
    }
    return navigator.mediaDevices.getUserMedia({ audio: true, video: false });
  }

  /**
   * Configures a Web Audio AnalyserNode to query real-time volume levels/waveform bytes.
   */
  public getAnalyserNode(stream: MediaStream): AnalyserNode {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    
    // Close existing context to prevent leaking audio channels
    this.closeAudioContext();

    this.audioContext = new AudioContextClass();
    this.analyser = this.audioContext.createAnalyser();
    this.analyser.fftSize = 256; // Fast Fourier size for a smooth, high-fidelity waveform

    this.mediaStreamSource = this.audioContext.createMediaStreamSource(stream);
    this.mediaStreamSource.connect(this.analyser);

    return this.analyser;
  }

  /**
   * Shuts down AudioContext safely.
   */
  public closeAudioContext(): void {
    if (this.audioContext) {
      try {
        if (this.audioContext.state !== 'closed') {
          this.audioContext.close();
        }
      } catch (e) {}
      this.audioContext = null;
    }
    if (this.mediaStreamSource) {
      try {
        this.mediaStreamSource.disconnect();
      } catch (e) {}
      this.mediaStreamSource = null;
    }
    this.analyser = null;
  }

  /**
   * Starts capturing speech and triggers callback events.
   */
  public start(
    locale: string,
    onResult: (transcript: string) => void,
    onError: (errorType: string, event: any) => void,
    onEnd: () => void
  ): void {
    if (!this.isSupported()) {
      onError("not-supported", new Error("Speech recognition is not supported in this browser"));
      return;
    }

    const SpeechRecognitionClass = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    // Abort existing instance
    this.abort();

    try {
      this.recognition = new SpeechRecognitionClass();
      this.recognition.continuous = false;
      this.recognition.interimResults = false;
      
      // Map regional variant codes
      const cleanLocale = locale.toLowerCase().trim();
      let speechLocale = cleanLocale;
      if (cleanLocale === 'ta') speechLocale = 'ta-IN';
      else if (cleanLocale === 'hi') speechLocale = 'hi-IN';
      else if (cleanLocale === 'te') speechLocale = 'te-IN';
      else if (cleanLocale === 'kn') speechLocale = 'kn-IN';
      else if (cleanLocale === 'ml') speechLocale = 'ml-IN';
      else if (cleanLocale === 'en') speechLocale = 'en-US';
      else if (cleanLocale === 'de') speechLocale = 'de-DE';
      else if (!cleanLocale.includes('-')) speechLocale = `${cleanLocale}-${cleanLocale.toUpperCase()}`;

      this.recognition.lang = speechLocale;

      this.recognition.onstart = () => {};

      this.recognition.onresult = (event: any) => {
        if (event.results && event.results.length > 0) {
          const transcript = event.results[0][0].transcript;
          onResult(transcript);
        }
      };

      this.recognition.onerror = (event: any) => {
        onError(event.error, event);
      };

      this.recognition.onend = () => {
        onEnd();
      };

      this.recognition.start();
    } catch (err: any) {
      onError("setup-error", err);
    }
  }

  /**
   * Stops recognition and completes sentence capture.
   */
  public stop(): void {
    if (this.recognition) {
      try {
        this.recognition.stop();
      } catch (e) {}
    }
  }

  /**
   * Aborts active recognition discarding any captured text.
   */
  public abort(): void {
    if (this.recognition) {
      try {
        this.recognition.abort();
      } catch (e) {}
      this.recognition = null;
    }
    this.closeAudioContext();
  }
}

export const voiceRecognitionService = new VoiceRecognitionService();
export default voiceRecognitionService;
