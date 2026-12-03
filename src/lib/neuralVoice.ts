// A natural-sounding voice for phones and tablets: the words are turned into speech on the server (the "tts" function, Google neural
// voice) and played here. Desktop keeps the browser's own voices, which are already good there.
//
// Phones only play sound that was started from a real touch. One audio element is reused for everything and is "unlocked" with a short
// silent sound on the first touch, so audio that arrives a moment later (after the server answers) can still play.
// If the server voice isn't set up or can't be reached, nothing here throws: callers fall back to the phone's own voice.

import { supabaseUrl, supabaseAnonKey } from './supabase';

type NeuralState = 'unknown' | 'ready' | 'unavailable';
const STATE_KEY = 'ttp_neural_voice';

let state: NeuralState = (() => {
  try {
    return sessionStorage.getItem(STATE_KEY) === 'unavailable' ? 'unavailable' : 'unknown';
  } catch {
    return 'unknown';
  }
})();

let audio: HTMLAudioElement | null = null;
let unlocked = false;
let playing = false;
let loading = 0;
let playToken = 0;
const cache = new Map<string, Promise<string | null>>();

function markUnavailable() {
  state = 'unavailable';
  try {
    sessionStorage.setItem(STATE_KEY, 'unavailable');
  } catch {
    // ignore
  }
}

/** A tenth of a second of silence as a WAV, built here so no file is needed. */
function silentWavUrl(): string {
  const samples = 800; // 0.1 s at 8 kHz
  const buffer = new ArrayBuffer(44 + samples * 2);
  const view = new DataView(buffer);
  const write = (offset: number, text: string) => [...text].forEach((c, i) => view.setUint8(offset + i, c.charCodeAt(0)));
  write(0, 'RIFF');
  view.setUint32(4, 36 + samples * 2, true);
  write(8, 'WAVE');
  write(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, 8000, true);
  view.setUint32(28, 16000, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  write(36, 'data');
  view.setUint32(40, samples * 2, true);
  return URL.createObjectURL(new Blob([buffer], { type: 'audio/wav' }));
}

function getAudio(): HTMLAudioElement {
  if (!audio) {
    audio = new Audio();
    audio.preload = 'auto';
    (audio as HTMLAudioElement & { playsInline?: boolean }).playsInline = true;
  }
  return audio;
}

/** Call from a real touch or click: lets later audio play on a phone. */
export function unlockNeuralAudio(): void {
  if (unlocked || state === 'unavailable' || typeof Audio === 'undefined') return;
  unlocked = true;
  try {
    const el = getAudio();
    el.src = silentWavUrl();
    void el.play().catch(() => {
      unlocked = false;
    });
  } catch {
    unlocked = false;
  }
}

/** When a clip was last found to be silent (accepted by the phone but never started). */
let lastStallAt = 0;
/** True for a moment after a clip stalled: trying the same audio again won't help, so the caller should go straight to the fallback voice. */
export function neuralJustStalled(): boolean {
  return Date.now() - lastStallAt < 1500;
}

export function neuralVoiceAvailable(): boolean {
  return state !== 'unavailable' && typeof Audio !== 'undefined';
}

export function isNeuralPlaying(): boolean {
  return playing;
}

/** Playing, or fetching the audio that is about to play. */
export function isNeuralBusy(): boolean {
  return playing || loading > 0;
}

/** One attempt at fetching the audio; null on any failure (including a 503, which also marks the server voice unavailable). */
async function fetchNeural(key: string): Promise<string | null> {
  try {
    const res = await fetch(`${supabaseUrl}/functions/v1/tts`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${supabaseAnonKey}`, apikey: supabaseAnonKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: key }),
    });
    if (res.status === 503) {
      markUnavailable();
      return null;
    }
    if (!res.ok) return null;
    const data = (await res.json()) as { audio?: string };
    if (!data.audio) return null;
    const bytes = Uint8Array.from(atob(data.audio), (c) => c.charCodeAt(0));
    state = 'ready';
    return URL.createObjectURL(new Blob([bytes], { type: 'audio/mpeg' }));
  } catch {
    return null;
  }
}

/**
 * Fetches (and remembers) the audio for this text; resolves to a playable URL, or null if the server voice isn't
 * available. The very first call of a session is retried once on failure before giving up — a cold app launch's
 * network isn't always ready for the first request, and that first failure is the one that matters most (it's the
 * greeting), so it's worth a second try rather than silently handing that one line to the phone's own voice while
 * every later line gets the real one.
 */
export function prefetchNeural(text: string): Promise<string | null> {
  const key = text.trim();
  if (!key || state === 'unavailable') return Promise.resolve(null);
  const existing = cache.get(key);
  if (existing) return existing;
  const isFirstEverCall = !hasAttempted;
  hasAttempted = true;
  const request = (async () => {
    const first = await fetchNeural(key);
    if (first || state === ('unavailable' as NeuralState) || !isFirstEverCall) return first;
    await new Promise((r) => setTimeout(r, 400));
    return fetchNeural(key);
  })();
  cache.set(key, request);
  void request.then((url) => {
    if (!url) cache.delete(key); // try again next time
  });
  return request;
}

/**
 * Puts audio that is already on hand (a recorded line shipped with the app) into the cache, so playing that text needs no fetch at all.
 * The greeting is the one line this is used for: its audio is made with the same server voice (the "tts" function) and saved as
 * public/voice/greeting.mp3. To remake it after changing the greeting or the voice: POST the greeting text to the tts function and
 * save the base64 "audio" field of the answer as that file.
 */
export function seedNeural(text: string, url: string): void {
  cache.set(text.trim(), Promise.resolve(url));
}

/** Whether prefetchNeural has been attempted yet this session — only the very first attempt gets a retry. */
let hasAttempted = false;

/** Plays the server voice. Resolves true when it played (or was cut off by newer speech), false if the caller should use the phone's voice. */
export async function speakNeural(text: string, onStart?: () => void): Promise<boolean> {
  if (!neuralVoiceAvailable()) return false;
  const token = ++playToken;
  loading++;
  let url: string | null;
  try {
    url = await prefetchNeural(text);
  } finally {
    loading--;
  }
  if (token !== playToken) return true; // something newer started (or speech was stopped) while this was loading
  if (!url) return false;
  const el = getAudio();
  return new Promise<boolean>((resolve) => {
    let settled = false;
    let watchdog: number | undefined;
    const finish = (ok: boolean) => {
      if (settled) return;
      settled = true;
      if (watchdog !== undefined) window.clearTimeout(watchdog);
      if (token === playToken) playing = false;
      resolve(ok);
    };
    el.onended = () => finish(true);
    el.onerror = () => finish(false);
    // (a phone can leave the shared audio element muted or turned down after the microphone has been in use)
    el.muted = false;
    el.volume = 1;
    el.src = url;
    playing = true;
    onStart?.();
    el.play().catch(() => {
      unlocked = false; // refused (no tap behind it): the next tap unlocks the audio again
      finish(false);
    });
    // A phone can accept play() and then never make a sound (the audio session was taken away a moment earlier): no error, and no end.
    // If the clip has not moved after a few seconds it is started once more; if it still has not moved, the line goes to the fallback voice
    // (the caller tries again, then uses the phone's own voice) instead of the conversation sitting silent.
    const check = (nudged: boolean) => {
      watchdog = window.setTimeout(() => {
        if (settled || token !== playToken) return;
        if (el.currentTime > 0.05 || el.ended) return; // it is playing
        if (!nudged) {
          try {
            el.currentTime = 0;
            void el.play().catch(() => {});
          } catch {
            // nothing to nudge
          }
          check(true);
        } else {
          console.warn('The spoken reply did not start; handing it to the fallback voice.');
          lastStallAt = Date.now();
          finish(false);
        }
      }, nudged ? 2000 : 2500);
    };
    check(false);
  });
}

export function stopNeural(): void {
  playToken++;
  playing = false;
  if (audio) {
    audio.onended = null;
    audio.pause();
  }
}
