import ComputingNumbers from './ComputingNumbers';
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  makeInitialState,
  makeWorkWithAgainState,
  handleUserMessage,
  setPricingListener,
  applyUploadedPhoto,
  applyUploadedPhotos,
  applyPhotoAssessment,
  serializeChatState,
  deserializeChatState,
  type ChatState,
  type ChatMessage,
} from '../../lib/chatEstimator/chatEngine';
import { hapticLight } from '../../lib/haptics';
import { CHAT_STATE_KEY, QUOTE_EXPIRES_KEY, QUOTE_RESULT_KEY, PRICE_HOLD_MINUTES, startedFromHomeReload, clearEstimatorSession, isExpiredFinishedChat, readWorkWithAgain, clearWorkWithAgain } from '../../lib/chatEstimator/persistence';
import { composerPrompt, GENERIC_PROMPT } from '../../lib/promptHints';
import { isTTSSupported, speak, stopSpeaking, setupSpeechUnlock, prefetchSpeech, waitForSpeechEnd, isSpeakingNow, getSpokenNow } from '../../lib/textToSpeech';
import { isVoiceInputSupported, startVoiceTurn, stopVoiceTurn, isBargeInSupported, lastTurnWasRestart, releaseVoiceSession } from '../../lib/voiceInput';
import { noteFor } from '../../lib/chatEstimator/promptNotes';
import { uploadQuotePhoto, analyzeQuotePhoto } from '../../lib/chatEstimator/photoUpload';
import PhotoPopup from './PhotoPopup';
import { loadAccountChatState, saveAccountChatState, deleteAccountChatState } from '../../lib/chatEstimator/accountPersistence';
import { useAuth } from '../../lib/auth';

const READ_ALOUD_KEY = 'tpp-read-aloud';

function loadInitialState(): ChatState {
  // "Work with again" from a finished project starts a fresh conversation for that painter (the marker is cleared once mounted)
  const workWith = readWorkWithAgain();
  if (workWith) return makeWorkWithAgainState(workWith);
  try {
    const saved = sessionStorage.getItem(CHAT_STATE_KEY);
    if (saved) {
      const restored = deserializeChatState(saved);
      // a finished price whose countdown ran out is not shown again: start a new estimate
      if (restored && isExpiredFinishedChat(restored)) {
        clearEstimatorSession();
        return makeInitialState();
      }
      if (restored) return restored;
    }
  } catch {
    // Corrupt/unavailable storage — fall through to a fresh conversation.
  }
  return makeInitialState();
}

const ChatPanel = () => {
  const { user } = useAuth();
  const [state, setState] = useState<ChatState>(loadInitialState);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  // the price is being worked out (conversation review and details check)
  const [computing, setComputing] = useState(false);
  useEffect(() => {
    setPricingListener(() => setComputing(true));
    return () => setPricingListener(null);
  }, []);
  // what was just sent, shown in the conversation right away while the reply is on its way
  const [pendingText, setPendingText] = useState('');
  const [readAloud, setReadAloud] = useState(() => {
    try {
      const saved = localStorage.getItem(READ_ALOUD_KEY);
      // On by default — a saved 'false' (explicit mute) is honored, but no
      // saved preference at all means a first-time visitor, who gets it on.
      return saved === null ? true : saved === 'true';
    } catch {
      return true;
    }
  });
  const [pendingPhotoRequest, setPendingPhotoRequest] = useState<{ id: string; label: string } | null>(null);
  const [pendingPhotoFile, setPendingPhotoFile] = useState<File | null>(null);
  const [pendingPhotoPreviewUrl, setPendingPhotoPreviewUrl] = useState<string | null>(null);
  const [photoDescription, setPhotoDescription] = useState('');
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [photoError, setPhotoError] = useState('');
  const messagesRef = useRef<HTMLDivElement>(null);
  // the one place you type: a right-aligned bubble at the end of the conversation, with Send right after the text
  const composerRef = useRef<HTMLSpanElement>(null);
  const focusComposerNextRef = useRef(false);
  const photoInputRef = useRef<HTMLInputElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  // Set while the keypad-open layout effect below is actively pinning the conversation's scroll itself (with exact,
  // refitted height) — the separate "stick to bottom" effect defers to it instead of also writing scrollTop on the
  // same mutations, which otherwise fought over the same scroll position every message and showed as a jitter.
  const keyboardOpenRef = useRef(false);
  const navigate = useNavigate();
  const location = useLocation();
  const ttsSupported = isTTSSupported();
  // First reply: a plain invitation. After that, the core of the question being asked, rephrased short ("Please estimate square feet").
  const lastBotText = [...state.history].reverse().find((m) => m.role === 'bot')?.text ?? '';
  const hasAnswered = state.history.some((m) => m.role === 'user');
  // (the closing questions carry their own topic, since the topic asked before them is no longer the one on the table)
  const lastBotTopicId = [...state.history].reverse().find((m) => m.role === 'bot')?.topicId ?? state.lastBotTopic?.id;
  const composerPlaceholder = hasAnswered ? composerPrompt(lastBotText, lastBotTopicId) : GENERIC_PROMPT;
  // Skip anything already in history at mount (restored conversations, or
  // the initial greeting) — only speak messages that arrive from here on,
  // so turning read-aloud on doesn't unexpectedly narrate the whole past
  // conversation, and the first speak() call is always tied to a fresh
  // message rather than firing on page load before any user gesture.
  const lastSpokenIndexRef = useRef(state.history.length);
  // True when the conversation was ALREADY finished before this component
  // even mounted (restored from storage) — e.g. the user hit back from
  // quote-results. In that case we must NOT auto-bounce them straight back
  // to quote-results; that's what made the homepage feel like it "forwards"
  // to the old quote instead of actually showing the homepage.
  const restoredAlreadyFinishedRef = useRef(state.finalEstimate !== null);
  // Whether this is still a brand-new, untouched conversation at mount —
  // decides whether scrolling to the estimator should read the intro aloud
  // at all (a restored, already-progressed conversation shouldn't have its
  // first message replayed just because the user scrolled past it).
  const isFreshRef = useRef(state.history.length === 1 && !state.finalEstimate);
  // Only auto-play once per page load from the passive scroll-into-view
  // trigger, so scrolling up and down past the estimator repeatedly
  // doesn't repeatedly trigger audio. The explicit "Get Estimate" header
  // link (handled separately below) intentionally bypasses this.
  const hasAutoPlayedRef = useRef(false);
  // Tracks the last navigation (by React Router's location.key) already
  // handled by the "/#estimator" effect below — see that effect for why.
  const processedHashRef = useRef<string | null>(null);
  const readAloudRef = useRef(readAloud);
  useEffect(() => {
    readAloudRef.current = readAloud;
  }, [readAloud]);

  // Always the latest state, for the voice loop below: it's one long-running async function that outlives any single
  // render, so a plain closure over `state` would go stale after its first turn.
  const stateRef = useRef(state);
  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  // Hands-free voice mode: listens with the phone's own speech engine (not the system keyboard's dictation button — see
  // voiceInput.ts for why that one can't drive this), sends what it hears, waits for the reply to be spoken, and listens
  // again — a real back-and-forth instead of type-and-send. Only offered where the native plugin actually works.
  const [voiceInputSupported, setVoiceInputSupported] = useState(false);
  useEffect(() => {
    void isVoiceInputSupported().then(setVoiceInputSupported);
  }, []);
  const [voiceMode, setVoiceMode] = useState(false);
  const voiceModeRef = useRef(false);
  const [voiceListening, setVoiceListening] = useState(false);

  // Speaks the intro greeting once, if read-aloud is on and this is still a
  // fresh conversation. Read through a ref (see below) so callers created
  // once in an effect (the IntersectionObserver) always see the current
  // function rather than a stale closure from mount.
  function playIntroIfFresh() {
    // Whenever the conversation is brand new (the greeting and nothing else), the first tap or key into it speaks the greeting and
    // opens the mic. This is judged live, not once per page load, so coming back to the page or tapping Start Over greets again.
    const greeting = state.history[0];
    if (!greeting || state.history.length !== 1 || state.finalEstimate || greetedRef.current === greeting) return;
    if (!ttsSupported || (!readAloudRef.current && !voiceInputSupported)) return;
    greetedRef.current = greeting;
    hasAutoPlayedRef.current = true;
    speak(greeting.text);
    // The moment the greeting is actually spoken, hands-free mode starts listening on its own — runVoiceLoop() waits
    // for that speech to finish before it opens the mic, so this doesn't talk over "Hello, citizen...".
    if (voiceInputSupported && !voiceModeRef.current) toggleVoiceMode();
  }
  // The greeting message already spoken for (a new conversation has a new greeting object, so Start Over greets again).
  const greetedRef = useRef<ChatMessage | null>(null);
  const playIntroIfFreshRef = useRef(playIntroIfFresh);
  playIntroIfFreshRef.current = playIntroIfFresh;

  useEffect(() => {
    if (isFreshRef.current && ttsSupported) prefetchSpeech(state.history[0].text);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    // Auto-read the intro when the estimator card scrolls to the vertical
    // center of the viewport — rootMargin shrinks the observer's root to a
    // zero-height line at that center, so isIntersecting flips true exactly
    // when the card crosses it.
    const el = sectionRef.current;
    if (!el || !ttsSupported) return;
    // Phones only play speech that starts from a tap, so scrolling does not start it there (the tap on the typing bubble does).
    // If the scroll trigger spoke into silence it would also use up the one automatic greeting before the tap could play it.
    if (!window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) return;
    // IntersectionObserver always reports the element's CURRENT state as
    // soon as observe() is called, even with no scroll at all — on a short
    // viewport (most phones) the card already overlaps the center band on
    // first paint, so this fired before the user had scrolled or done
    // anything at all. Only a callback caused by an actual crossing (i.e.
    // every invocation after the first) should count as "the user scrolled
    // to it".
    let isInitialReport = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (isInitialReport) {
          isInitialReport = false;
          return;
        }
        if (entry.isIntersecting) playIntroIfFreshRef.current();
      },
      { rootMargin: '-50% 0px -50% 0px', threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ttsSupported]);

  useEffect(() => {
    // The header's "Get Estimate" link points at "/#estimator" — jump down
    // to center the card and read the intro, whether arriving fresh or
    // already on the homepage (a same-path hash change doesn't remount
    // this component, so this has to be its own effect on location.hash
    // rather than mount-only logic).
    //
    // Two things that look redundant but each fix a real bug found while
    // testing this:
    //  - processedHashRef guards against StrictMode's dev-mode double
    //    effect invocation, which otherwise spoke the intro twice on a
    //    single click (both invocations see the same still-unprocessed
    //    hash before either has a chance to clear it).
    //  - clearing the hash via navigate() (React Router's own history),
    //    not a raw window.history.replaceState call — the latter changes
    //    the URL bar but not React Router's internal location, so a
    //    second click on the exact same "/#estimator" link was never
    //    seen as a change at all and silently did nothing.
    if (location.hash === '#estimator' && processedHashRef.current !== location.key) {
      processedHashRef.current = location.key;
      sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      // Already on the page, so the link has nothing to scroll to: puff the window up and light it for a moment instead.
      const card = sectionRef.current?.querySelector('.chat-estimator-card');
      if (card) {
        card.classList.remove('chat-puff');
        void (card as HTMLElement).offsetWidth; // restart the animation if the link is tapped again mid-puff
        card.classList.add('chat-puff');
        window.setTimeout(() => card.classList.remove('chat-puff'), 1200);
      }
      // The greeting plays once: if scrolling or typing already played it, tapping the link doesn't say it again.
      const introAlreadyPlayed = greetedRef.current !== null && greetedRef.current === state.history[0] && state.history.length === 1;
      hasAutoPlayedRef.current = true;
      if (state.history.length === 1) greetedRef.current = state.history[0];
      if (!introAlreadyPlayed && readAloudRef.current && ttsSupported) {
        const lastBotMessage = [...state.history].reverse().find((m) => m.role === 'bot');
        if (lastBotMessage) speak(lastBotMessage.text);
      }
      navigate(location.pathname + location.search, { replace: true });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.hash, location.key]);

  useEffect(() => {
    // Auto-scroll the message list as new messages arrive
    messagesRef.current?.scrollTo({
      top: messagesRef.current.scrollHeight,
      behavior: 'smooth',
    });
  }, [state.history.length]);

  useEffect(() => {
    if (readAloud && ttsSupported) {
      const newMessages = state.history.slice(lastSpokenIndexRef.current);
      const lastBotMessage = [...newMessages].reverse().find((m) => m.role === 'bot');
      if (lastBotMessage) speak(lastBotMessage.text);
    }
    lastSpokenIndexRef.current = state.history.length;
  }, [state.history, readAloud, ttsSupported]);

  useEffect(() => stopSpeaking, []);

  useEffect(
    () => () => {
      voiceModeRef.current = false;
      void stopVoiceTurn().then(releaseVoiceSession);
    },
    [],
  );

  useEffect(() => setupSpeechUnlock(), []);

  // the "Work with again" marker has done its job once the conversation exists
  useEffect(() => {
    clearWorkWithAgain();
  }, []);

  function stopWorkingWithPainter() {
    setState((s) => ({ ...s, ctx: { ...s.ctx, preferredPainterId: '', preferredPainterName: '' } }));
  }

  useEffect(() => {
    // Persist on every change so a back-button nav (or reload) back to this
    // page picks the conversation up where it left off instead of resetting.
    // This is intentionally sessionStorage (not localStorage): it survives
    // a refresh but is gone once the tab/browser actually closes, which is
    // the right default for a guest with no account to tie progress to.
    try {
      sessionStorage.setItem(CHAT_STATE_KEY, serializeChatState(state));
    } catch {
      // Storage unavailable (private browsing, quota) — degrade to in-memory only.
    }
  }, [state]);

  // Signed-in users get real cross-session persistence on top of the
  // sessionStorage above — their progress (or completed quote) is tied to
  // their account, so it survives actually closing the browser and follows
  // them to another device, instead of resetting like a guest's does.
  const appliedAccountStateRef = useRef<string | null>(null);
  // Guards the persist effect below: without this, it fires on the very
  // first render for a newly-signed-in user with whatever local (fresh,
  // untouched) state happens to be showing, and that write can reach the
  // server BEFORE the load below finishes — clobbering whatever the
  // account actually had saved with a blank conversation, which the load
  // then just reads back, making the "restore" a no-op. Persisting is held
  // off until the initial load attempt (found something or not) resolves.
  const accountLoadCompleteRef = useRef(false);
  useEffect(() => {
    if (!user) {
      appliedAccountStateRef.current = null;
      accountLoadCompleteRef.current = false;
      return;
    }
    if (appliedAccountStateRef.current === user.id) return;
    appliedAccountStateRef.current = user.id;
    // a refresh of the home page starts over: the saved copy of this customer's conversation goes too
    if (startedFromHomeReload) {
      void deleteAccountChatState(user.id);
      accountLoadCompleteRef.current = true;
      return;
    }
    loadAccountChatState(user.id).then((saved) => {
      if (saved) {
        // This fetch is async and kicked off at mount — if the user typed
        // and sent a message before it resolved, applying it now would
        // silently throw away real local progress. Check freshness against
        // the CURRENT state via the updater form, not the `state` this
        // effect closed over at mount, which is already stale by the time
        // this callback runs.
        setState((current) => {
          if (current.history.length > 1 || current.finalEstimate || current.ctx.preferredPainterId) return current;
          // a saved price that has expired is dropped, not restored
          if (isExpiredFinishedChat(saved)) {
            void deleteAccountChatState(user.id);
            return current;
          }
          // If the saved conversation is already a completed quote, treat
          // it like the "restored already finished" case (same as a
          // sessionStorage restore) — show it with the View/Start-new
          // buttons rather than auto-navigating to quote-results, which is
          // reserved for a FRESH completion happening live in this tab.
          if (saved.finalEstimate) restoredAlreadyFinishedRef.current = true;
          return saved;
        });
      }
      accountLoadCompleteRef.current = true;
    });
  }, [user]);

  useEffect(() => {
    if (!user || !accountLoadCompleteRef.current) return;
    saveAccountChatState(user.id, state);
  }, [user, state]);

  // The price is shown here first. The page where the painters are picked comes after the voice has finished reading it (a moment
  // longer than that if nothing is being spoken), unless the customer taps "View painters" sooner.
  const pendingNavRef = useRef<ChatState['finalEstimate']>(null);
  const finalPayloadRef = useRef<Record<string, unknown> | null>(null);
  useEffect(() => {
    // When the conversation completes, route to the results page, but only for a FRESH completion, never for one restored
    // already-done from a prior visit (see restoredAlreadyFinishedRef above).
    const estimate = state.finalEstimate;
    if (!estimate || restoredAlreadyFinishedRef.current || pendingNavRef.current === estimate) return;
    pendingNavRef.current = estimate;
    const payload = {
      estimate: estimate.estimate,
      ctx: estimate.ctx,
      assumptions: estimate.assumptions,
      matchedSituations: estimate.matchedSituations,
      transcript: state.transcript,
      loyaltyDiscountPercent: estimate.loyaltyDiscountPercent ?? 0,
      // every reply the customer typed, in order; it goes to painters with the job
      userMessages: state.history.filter((m) => m.role === 'user' && !m.setAside).map((m) => m.text),
    };
    // Always a fresh hold window here: this whole block only runs for a genuinely NEW completion, never for returning to an
    // already-computed price, so there's no old timer that's actually still valid to reuse.
    let navState: Record<string, unknown> = payload;
    try {
      const expiresAt = Date.now() + PRICE_HOLD_MINUTES * 60 * 1000;
      sessionStorage.setItem(QUOTE_EXPIRES_KEY, String(expiresAt));
      sessionStorage.setItem(QUOTE_RESULT_KEY, JSON.stringify({ ...payload, expiresAt }));
      navState = { ...payload, expiresAt };
    } catch {
      // storage unavailable: the page still gets the price through navigation state
    }
    finalPayloadRef.current = navState;
    void (async () => {
      await new Promise((r) => window.setTimeout(r, 1500));
      if (readAloudRef.current && ttsSupported) await waitForSpeechEnd();
      if (pendingNavRef.current === estimate) navigate('/quote-results', { state: navState });
    })();
  }, [state.finalEstimate, state.transcript, state.history, ttsSupported, navigate]);

  function viewPainters() {
    stopSpeaking();
    pendingNavRef.current = null;
    let payload = finalPayloadRef.current;
    // A chat restored already finished (the tab was left before the price was shown, or it was reloaded) never ran the code that builds
    // the results page's data, so build it here from the price on screen. Without it the results page had nothing to show and sent the
    // customer back to the home page, which looked like the button did nothing.
    const estimate = state.finalEstimate;
    if (!payload && estimate) {
      let expiresAt = NaN;
      try { expiresAt = parseInt(sessionStorage.getItem(QUOTE_EXPIRES_KEY) ?? '', 10); } catch { /* storage unavailable */ }
      if (!isFinite(expiresAt)) expiresAt = (state.history[state.history.length - 1]?.timestamp ?? Date.now()) + PRICE_HOLD_MINUTES * 60 * 1000;
      payload = {
        estimate: estimate.estimate,
        ctx: estimate.ctx,
        assumptions: estimate.assumptions,
        matchedSituations: estimate.matchedSituations,
        transcript: state.transcript,
        loyaltyDiscountPercent: estimate.loyaltyDiscountPercent ?? 0,
        userMessages: state.history.filter((m) => m.role === 'user' && !m.setAside).map((m) => m.text),
        expiresAt,
      };
      try {
        sessionStorage.setItem(QUOTE_EXPIRES_KEY, String(expiresAt));
        sessionStorage.setItem(QUOTE_RESULT_KEY, JSON.stringify(payload));
      } catch {
        // storage unavailable: the page still gets the price through navigation state
      }
      finalPayloadRef.current = payload;
    }
    if (payload) navigate('/quote-results', { state: payload });
    else navigate('/quote-results');
  }

  function startNewEstimate() {
    stopSpeaking();
    // a new conversation starts silent and idle: the next tap into it speaks the greeting and opens the mic again
    voiceModeRef.current = false;
    setVoiceMode(false);
    setVoiceListening(false);
    void stopVoiceTurn();
    greetedRef.current = null;
    pendingNavRef.current = null;
    finalPayloadRef.current = null;
    restoredAlreadyFinishedRef.current = false;
    try {
      sessionStorage.removeItem(CHAT_STATE_KEY);
    } catch {
      // ignore
    }
    setState(makeInitialState());
  }

  /** What sending an answer actually does, however it arrived (typed or spoken). Returns the reply so a caller can wait on it. */
  async function submitText(text: string): Promise<ChatState> {
    setPendingText(text);
    setThinking(true);
    try {
      const result = await handleUserMessage(stateRef.current, text, user?.id);
      setState(result.state);
      return result.state;
    } finally {
      setThinking(false);
      setComputing(false);
      setPendingText('');
    }
  }

  async function send() {
    if (!input.trim()) return;
    hapticLight();
    void stopVoiceTurn(); // typing while the mic happened to be open takes over from it
    const text = input;
    setInput('');
    if (composerRef.current) composerRef.current.textContent = '';
    focusComposerNextRef.current = true;
    // the cursor goes back to the next line, ready for the next answer (focused once the new composer is on screen)
    await submitText(text);
  }

  /**
   * One hands-free round: wait for any reply still being spoken (never listen while the phone is talking — that overlap is
   * what made the system dictation mic "override" the voice), listen until the phone's own speech engine hears a pause and
   * decides the person is done (the same instinct a phone operator has — no timer of our own needed), send what it heard,
   * then wait for that reply to be spoken before going again. Keeps going until voice mode is turned off.
   */
  async function runVoiceLoop() {
    const canBarge = ttsSupported && isBargeInSupported();
    while (voiceModeRef.current) {
      // On an iPhone the microphone opens while the voice is still talking, so a person can answer without waiting; anywhere else (or if the
      // voice is not speaking) it waits for the voice to finish first, as before.
      const talkOver = canBarge && isSpeakingNow();
      if (ttsSupported && !talkOver) await waitForSpeechEnd();
      if (!voiceModeRef.current) break;

      // The keypad is left as it is: a tap into the typing line opens it, and it stays up while the app talks and listens (the window is
      // sized to sit above it, see the keypad layout effect), so it never vanishes in the middle of the conversation.
      setVoiceListening(true);
      const turnStartedAt = Date.now();
      const heard = await startVoiceTurn(
        (partial) => {
          if (composerRef.current) composerRef.current.textContent = partial;
        },
        talkOver ? { isSpeaking: isSpeakingNow, spoken: getSpokenNow, onBargeIn: () => stopSpeaking() } : undefined,
      );
      setVoiceListening(false);
      if (composerRef.current) composerRef.current.textContent = '';
      if (!voiceModeRef.current) break;

      const text = heard.trim();
      if (!text) {
        // nothing understood (or it was stopped) — listen again rather than send nothing. A turn that ends almost at once with nothing (the phone's
        // recognizer busy or refusing) waits a moment first, so it can't spin in a tight loop.
        if (Date.now() - turnStartedAt < 600 && !lastTurnWasRestart()) await new Promise((r) => setTimeout(r, 1000));
        continue;
      }

      hapticLight();
      const replied = await submitText(text);
      if (!voiceModeRef.current) break;

      // give the read-aloud effect a moment to notice the new message and start speaking it (it runs in its own effect,
      // a tick after this state update lands) before asking whether speech has finished — otherwise this could race
      // ahead and start listening again before the reply has even begun playing.
      const expectedLen = replied.history.length;
      const waitStarted = Date.now();
      while (lastSpokenIndexRef.current < expectedLen && Date.now() - waitStarted < 4000) {
        await new Promise((r) => setTimeout(r, 60));
      }
    }
  }

  function toggleVoiceMode() {
    if (voiceMode) {
      voiceModeRef.current = false;
      setVoiceMode(false);
      setVoiceListening(false);
      void stopVoiceTurn().then(releaseVoiceSession);
      return;
    }
    if (!readAloudRef.current) toggleReadAloud(); // a hands-free conversation has to talk back
    voiceModeRef.current = true;
    setVoiceMode(true);
    void runVoiceLoop();
  }

  function toggleReadAloud() {
    const next = !readAloud;
    setReadAloud(next);
    try {
      localStorage.setItem(READ_ALOUD_KEY, String(next));
    } catch {
      // ignore — storage unavailable
    }
    if (next) {
      const lastBotMessage = [...state.history].reverse().find((m) => m.role === 'bot');
      if (lastBotMessage) speak(lastBotMessage.text);
    } else {
      stopSpeaking();
    }
  }

  // the "attach photo" link: up to five photos at once
  const [photoPopupOpen, setPhotoPopupOpen] = useState(false);

  async function submitPhotoPopup(photos: { file: File; caption: string }[]) {
    const uploaded: { url: string; description: string }[] = [];
    for (const p of photos) {
      const url = await uploadQuotePhoto(p.file);
      uploaded.push({ url, description: p.caption || 'Photo of the property' });
    }
    setState((prev) => applyUploadedPhotos(prev, uploaded));
    setPhotoPopupOpen(false);
    // best-effort read of the first photo only (each read costs a vision call)
    const first = uploaded[0];
    analyzeQuotePhoto(first.url, first.description, 'the property').then((assessment) => {
      if (assessment) setState((prev) => applyPhotoAssessment(prev, 'property', assessment));
    });
  }

  function handlePhotoLinkClick(id: string, label: string) {
    if (id === 'photos') {
      setPhotoPopupOpen(true);
      return;
    }
    setPhotoError('');
    setPendingPhotoRequest({ id, label });
    photoInputRef.current?.click();
  }

  function handlePhotoFileChosen(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = ''; // allow picking the same file again later
    if (!file) return;
    setPendingPhotoFile(file);
    setPendingPhotoPreviewUrl(URL.createObjectURL(file));
    setPhotoDescription('');
  }

  function cancelPhotoUpload() {
    if (pendingPhotoPreviewUrl) URL.revokeObjectURL(pendingPhotoPreviewUrl);
    setPendingPhotoRequest(null);
    setPendingPhotoFile(null);
    setPendingPhotoPreviewUrl(null);
    setPhotoDescription('');
    setPhotoError('');
  }

  async function submitPhotoUpload() {
    if (!pendingPhotoFile || !pendingPhotoRequest || !photoDescription.trim()) return;
    setUploadingPhoto(true);
    setPhotoError('');
    try {
      const url = await uploadQuotePhoto(pendingPhotoFile);
      const description = photoDescription.trim();
      const { id: requestId, label } = pendingPhotoRequest;
      setState((prev) => applyUploadedPhoto(prev, requestId, { url, description, label }));
      cancelPhotoUpload();
      // Best-effort visual read — happens after the photo is already
      // attached so the customer isn't stuck waiting on it; the assessment
      // (if any) shows up as a follow-up message a moment later.
      analyzeQuotePhoto(url, description, label).then((assessment) => {
        if (assessment) setState((prev) => applyPhotoAssessment(prev, requestId, assessment));
      });
    } catch {
      setPhotoError("Couldn't upload that photo — try again?");
    } finally {
      setUploadingPhoto(false);
    }
  }

  function onKeyDown(e: KeyboardEvent<HTMLSpanElement>) {
    // The first real keypress starts the greeting (a keypress is a gesture the browser always lets speech start from; the input event
    // that follows is not, in Safari). It plays once: whichever of scrolling, clicking or typing comes first uses it up.
    if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) playIntroIfFreshRef.current();
    // Enter to send; Shift+Enter for newline
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  }

  const waiting = !!state.finalEstimate;

  // Desktop (mouse + keyboard): the cursor is already in the box, so typing just works, on load without scrolling the page and again
  // after each send. Phones and tablets: nothing is focused until the customer taps their bubble, so the keypad only opens on request.
  const keyboardDevice = typeof window !== 'undefined' && window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
  useEffect(() => {
    if (!keyboardDevice || thinking || waiting) return;
    const el = composerRef.current;
    if (!el) return;
    const afterSend = focusComposerNextRef.current;
    focusComposerNextRef.current = false;
    el.focus({ preventScroll: true });
    if (afterSend) el.scrollIntoView({ block: 'nearest' });
  }, [keyboardDevice, thinking, waiting, state.history.length]);

  // Phones and tablets: while the keypad is up, the estimator becomes a window that fills exactly the space above the keypad (its title
  // on top, the conversation scrolling inside, your line at the bottom). The page behind it does not move or follow the cursor.
  useEffect(() => {
    if (keyboardDevice) return;
    const section = sectionRef.current;
    if (!section) return;
    const root = document.documentElement;
    const vv = window.visualViewport;
    let focused = false;
    let open = false;
    // The conversation area gets an exact height in pixels while the keypad window is up (the visible height minus the title and the
    // footer), so it always scrolls inside itself instead of stretching to fit its content, and is kept scrolled to the latest line.
    // The footer row's own height isn't fixed: the voice-talk button only appears once the native plugin check resolves (async, after
    // mount), and the work-with-banner/post-actions siblings mount and unmount on their own. Any of those changing size after the last
    // fit() left the reserved space stale, so the footer (voice/mute buttons) silently overflowed below the visible area under the
    // keypad. Watching every sibling for its own size changes — not just the conversation's content — keeps the reserved space current.
    const ro = new ResizeObserver(() => { if (open) fit(); });
    const fit = () => {
      const box = messagesRef.current;
      const card = box?.parentElement;
      if (!box || !card) return;
      const visible = vv ? vv.height : window.innerHeight;
      let others = 0;
      for (const child of Array.from(card.children)) {
        if (child === box) continue;
        others += (child as HTMLElement).offsetHeight;
        ro.observe(child);
      }
      // the section keeps a strip under the status bar (its top padding) out of the same visible height: leaving it out made the card
      // that much too tall, which pushed the Talk/Mute row down behind the keypad
      const topStrip = parseFloat(getComputedStyle(section).paddingTop) || 0;
      const h = Math.max(80, Math.floor(visible - others - topStrip - 6));
      box.style.flex = 'none';
      box.style.height = `${h}px`;
      box.style.maxHeight = `${h}px`;
      box.style.minHeight = '0';
      box.scrollTop = box.scrollHeight;
    };
    const unfit = () => {
      const box = messagesRef.current;
      if (!box) return;
      box.style.flex = '';
      box.style.height = '';
      box.style.maxHeight = '';
      box.style.minHeight = '';
    };
    // ?kbdebug on the address shows the numbers below on screen (to see what a real phone reports)
    let debugBox: HTMLDivElement | null = null;
    if (new URLSearchParams(window.location.search).has('kbdebug')) {
      debugBox = document.createElement('div');
      debugBox.style.cssText = 'position:fixed;left:4px;bottom:4px;z-index:9999;background:rgba(0,0,0,.8);color:#0f0;font:11px monospace;padding:4px 6px;border-radius:4px;pointer-events:none;max-width:90vw';
      document.body.appendChild(debugBox);
    }
    const showDebug = () => {
      const box = messagesRef.current;
      if (!debugBox || !box) return;
      debugBox.textContent = `open=${open} vvh=${Math.round(vv?.height ?? 0)} top=${Math.round(vv?.offsetTop ?? 0)} box h=${box.clientHeight} content=${box.scrollHeight} scroll=${Math.round(box.scrollTop)}`;
    };
    const update = () => {
      const height = vv ? vv.height : window.innerHeight;
      root.style.setProperty('--vvh', `${Math.round(height)}px`);
      root.style.setProperty('--vvtop', `${Math.round(vv ? vv.offsetTop : 0)}px`);
      const full = window.innerHeight > window.innerWidth ? Math.max(screen.width, screen.height) : Math.min(screen.width, screen.height);
      const nowOpen = focused && height < full * 0.78;
      // the window just changed size (the keypad moved): keep the exact height right and the latest line in view
      if (nowOpen && open) fit();
      if (nowOpen === open) {
        showDebug();
        return;
      }
      open = nowOpen;
      keyboardOpenRef.current = open;
      if (open) {
        // keep the page the same length while the card is lifted out of it
        section.style.minHeight = `${section.offsetHeight}px`;
        section.classList.add('keyboard-open');
        root.classList.add('chat-kbd-lock');
        fit();
        window.requestAnimationFrame(fit);
        window.setTimeout(fit, 60);
        window.setTimeout(fit, 300);
      } else {
        section.classList.remove('keyboard-open');
        root.classList.remove('chat-kbd-lock');
        section.style.minHeight = '';
        unfit();
      }
      showDebug();
    };
    // anything that changes in the conversation while the keypad is up (a new line, a reply, the words being typed) refits and scrolls
    const box = messagesRef.current;
    const observer = new MutationObserver(() => {
      if (open) {
        fit();
        window.requestAnimationFrame(fit);
      }
      showDebug();
    });
    if (box) observer.observe(box, { childList: true, subtree: true, characterData: true });
    // a sibling of the conversation mounting or unmounting (the work-with banner, the "view painters" actions) also changes
    // how much room the footer row has left, same as a sibling merely resizing (caught by the ResizeObserver in fit() above)
    const card = box?.parentElement;
    if (card) observer.observe(card, { childList: true });
    const onFocusIn = (ev: FocusEvent) => {
      if (!(ev.target as HTMLElement | null)?.closest?.('.chat-composer')) return;
      focused = true;
      update();
      window.setTimeout(update, 120);
      window.setTimeout(update, 400);
    };
    const onFocusOut = () => {
      // moving between the typing line and the page elements around it does not count as leaving
      window.setTimeout(() => {
        focused = !!document.activeElement?.closest?.('.chat-composer');
        update();
      }, 120);
    };
    section.addEventListener('focusin', onFocusIn);
    section.addEventListener('focusout', onFocusOut);
    vv?.addEventListener('resize', update);
    vv?.addEventListener('scroll', update);
    return () => {
      section.removeEventListener('focusin', onFocusIn);
      section.removeEventListener('focusout', onFocusOut);
      vv?.removeEventListener('resize', update);
      vv?.removeEventListener('scroll', update);
      observer.disconnect();
      ro.disconnect();
      debugBox?.remove();
      unfit();
      section.classList.remove('keyboard-open');
      root.classList.remove('chat-kbd-lock');
      section.style.minHeight = '';
      keyboardOpenRef.current = false;
    };
  }, [keyboardDevice]);

  // Phones and tablets: the conversation stays scrolled to the bottom inside its window whenever anything in it changes (a new
  // bubble, the reply arriving, the "..." while it thinks, or the words being typed growing the typing line), so what is being
  // typed is always in view and the conversation follows along.
  useEffect(() => {
    if (keyboardDevice) return;
    const box = messagesRef.current;
    if (!box) return;
    const stick = () => {
      if (keyboardOpenRef.current) return; // the keypad-open layout effect is already pinning this, with an exact refitted height
      box.scrollTop = box.scrollHeight;
    };
    const observer = new MutationObserver(stick);
    observer.observe(box, { childList: true, subtree: true, characterData: true });
    stick();
    return () => observer.disconnect();
  }, [keyboardDevice]);

  // Typing while focus is elsewhere on the page (after clicking the background, say) goes to the box too.
  useEffect(() => {
    if (!keyboardDevice) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      const el = composerRef.current;
      if (!el || e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1) return;
      const active = document.activeElement as HTMLElement | null;
      if (active && (active === el || active.isContentEditable || /^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(active.tagName))) return;
      el.focus({ preventScroll: true });
      playIntroIfFreshRef.current(); // typing with focus elsewhere on the page still starts the greeting (on the keypress itself)
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [keyboardDevice]);

  function onComposerInput(e: React.FormEvent<HTMLSpanElement>) {
    const el = e.currentTarget;
    const text = el.textContent ?? '';
    // starting to type also starts the greeting, if it hasn't played yet
    playIntroIfFreshRef.current();
    // a browser can leave a stray <br> behind once everything is deleted, which would hide the placeholder
    if (text === '') el.innerHTML = '';
    setInput(text);
    if (keyboardDevice) el.scrollIntoView({ block: 'nearest' });
    else messagesRef.current?.scrollTo({ top: messagesRef.current.scrollHeight });
  }

  function onComposerPaste(e: React.ClipboardEvent<HTMLSpanElement>) {
    // plain text only, whatever was copied
    e.preventDefault();
    const text = e.clipboardData.getData('text/plain');
    document.execCommand('insertText', false, text);
  }

  return (
    <section className="chat-estimator-section" ref={sectionRef}>
      <div className="chat-estimator-card">
        {/* only while the keypad window is up: a small pill in the corner of the conversation, not a bar of its own */}
        <button type="button" className="chat-kbd-done" onClick={() => (document.activeElement as HTMLElement | null)?.blur()}>
          Done
        </button>
        <div className="chat-estimator-header">
          <div className="chat-estimator-header-row">
            <h2>Pick Your Price, Pick Your Painter.</h2>
          </div>
          <p>Tell me about your project. Type naturally — I'll guide you from there.</p>
        </div>

        {state.ctx.preferredPainterName && (
          <div className="chat-work-with-banner" role="status">
            <span>
              Working with <strong>{state.ctx.preferredPainterName}</strong>
            </span>
            {!state.finalEstimate && (
              <button type="button" onClick={stopWorkingWithPainter}>
                Choose differently
              </button>
            )}
          </div>
        )}

        <div className="chat-messages" ref={messagesRef}>
          {state.history.map((m, i) => (
            <div key={i} className={`chat-bubble chat-bubble-${m.role}`}>
              <div className="chat-bubble-text">
                {renderText(m.text, handlePhotoLinkClick)}
                {m.role === 'bot' && ttsSupported && (
                  <button
                    type="button"
                    className="chat-bubble-speak"
                    onClick={() => speak(m.text)}
                    aria-label="Read this message aloud"
                    title="Read aloud"
                  >
                    {'\u{1F50A}'}
                  </button>
                )}
              </div>
              {m.role === 'bot' && noteFor(m, state.ctx) && <div className="chat-bubble-note">{noteFor(m, state.ctx)}</div>}
              {m.ackChips && m.ackChips.length > 0 && (
                <div className="chat-ack-chips">
                  {m.ackChips.map((c) => (
                    <span key={c} className="chat-ack-chip">{c}</span>
                  ))}
                </div>
              )}
            </div>
          ))}
          {/* Only while a price is actually being prepared (not when coming back to a finished chat) */}
          {waiting && !restoredAlreadyFinishedRef.current && (
            <div className="chat-bubble chat-bubble-bot">
              <div className="chat-bubble-text chat-loading chat-preparing">
                <span>Getting your painters ready…</span>
                <svg className="chat-brush-spinner" viewBox="0 0 48 48" width="30" height="30" aria-hidden="true">
                  <circle cx="24" cy="24" r="18" fill="none" stroke="#f3d9c4" strokeWidth="3" />
                  <g className="chat-brush-orbit">
                    <g transform="translate(24 3) rotate(90)">
                      <rect x="-1" y="-2.2" width="11" height="4.4" rx="2.2" fill="#8a5a2b" />
                      <rect x="9" y="-3" width="4" height="6" fill="#b9bec6" />
                      <path d="M13 -3 h7 q3 3 0 6 h-7 z" fill="#ff8a3d" />
                    </g>
                  </g>
                </svg>
              </div>
            </div>
          )}
          {pendingText && !waiting && (
            <div className="chat-bubble chat-bubble-user">
              <div className="chat-bubble-text">{pendingText}</div>
            </div>
          )}
          {thinking && !waiting && (
            <div className="chat-bubble chat-bubble-bot">
              <div className="chat-bubble-text chat-loading">{computing ? <ComputingNumbers /> : '…'}</div>
            </div>
          )}
          {/* One open window: your answer is typed right here, under the question, with Send at the end of what you type. */}
          {!waiting && (!thinking || !keyboardDevice) && (
            <div
              className="chat-bubble chat-bubble-user chat-composer"
              onClick={() => {
                composerRef.current?.focus();
                // clicking or tapping the typing bubble starts the greeting if it hasn't played yet (phones need this tap; on a laptop
                // it covers someone who hasn't scrolled). It plays once: after the scroll trigger has played it, this does nothing.
                playIntroIfFreshRef.current();
              }}
            >
              <span
                ref={composerRef}
                className="chat-composer-text"
                contentEditable="plaintext-only"
                suppressContentEditableWarning
                role="textbox"
                aria-multiline="true"
                aria-label="Type your answer"
                spellCheck
                autoCapitalize="sentences"
                data-placeholder={composerPlaceholder}
                enterKeyHint="send"
                onFocus={() => {
                  if (!keyboardDevice) playIntroIfFreshRef.current(); // phones: focusing the line (the tap that opens the keypad) starts the greeting
                }}
                onInput={onComposerInput}
                onKeyDown={onKeyDown}
                onPaste={onComposerPaste}
              />
              <button
                type="button"
                className="chat-send-inline"
                // tapping Send must not move focus off the typing line: on a phone that closes the keypad and the window with it
                onMouseDown={(e) => e.preventDefault()}
                onTouchEnd={(e) => {
                  e.preventDefault(); // also stops the follow-up click, so it is not sent twice
                  e.stopPropagation();
                  send();
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  send();
                }}
                disabled={!input.trim()}
                aria-label="Send"
              >
                Send
              </button>
            </div>
          )}
        </div>

        {waiting && (
          <div className="chat-post-actions">
            <button type="button" className="chat-action-button chat-action-primary" onClick={viewPainters}>
              View painters
            </button>
            <button type="button" className="chat-action-button chat-action-secondary" onClick={startNewEstimate}>
              Get a New Price
            </button>
          </div>
        )}

        <div className="chat-footer-row">
          {voiceInputSupported && (
            <button
              type="button"
              className={`chat-voice-toggle ${voiceMode ? 'active' : ''} ${voiceListening ? 'listening' : ''}`}
              onClick={toggleVoiceMode}
              aria-pressed={voiceMode}
              aria-label={voiceMode ? 'Stop talking to the estimator' : 'Talk to the estimator'}
              title={voiceMode ? (voiceListening ? 'Listening…' : 'Talking — tap to stop') : 'Talk instead of typing'}
            >
              {voiceMode ? (voiceListening ? '\u{1F3A4} Listening…' : '\u{1F3A4} Talking') : '\u{1F3A4} Talk'}
            </button>
          )}
          {ttsSupported && (
            <button
              type="button"
              className={`chat-read-aloud-toggle ${readAloud ? 'active' : ''}`}
              onClick={toggleReadAloud}
              aria-pressed={!readAloud}
              aria-label={readAloud ? 'Mute' : 'Unmute'}
              title={readAloud ? 'Mute' : 'Unmute'}
            >
              {readAloud ? '\u{1F50A} Mute' : '\u{1F507} Unmute'}
            </button>
          )}
          <p className="chat-input-hint">
            Getting off track? Try "Back Up" or "Start Over"
          </p>
        </div>
      </div>

      <input
        ref={photoInputRef}
        type="file"
        accept="image/*"
        onChange={handlePhotoFileChosen}
        style={{ display: 'none' }}
      />

      {photoPopupOpen && <PhotoPopup onClose={() => setPhotoPopupOpen(false)} onSubmit={submitPhotoPopup} />}

      {pendingPhotoFile && pendingPhotoRequest && (
        <div className="chat-photo-modal-overlay" onClick={cancelPhotoUpload}>
          <div className="chat-photo-modal" onClick={(e) => e.stopPropagation()}>
            <h3>Photo of {pendingPhotoRequest.label}</h3>
            {pendingPhotoPreviewUrl && (
              <img src={pendingPhotoPreviewUrl} alt="Preview" className="chat-photo-preview" />
            )}
            <label htmlFor="photo-description" className="chat-photo-desc-label">
              Describe what's in this photo <span className="chat-photo-required">*</span>
            </label>
            <textarea
              id="photo-description"
              className="chat-photo-desc-input"
              value={photoDescription}
              onChange={(e) => setPhotoDescription(e.target.value)}
              placeholder="E.g. 'Water stain on the ceiling above the window'"
              rows={3}
              autoFocus
            />
            {photoError && <p className="chat-photo-error">{photoError}</p>}
            <div className="chat-photo-modal-actions">
              <button type="button" className="chat-photo-cancel" onClick={cancelPhotoUpload} disabled={uploadingPhoto}>
                Cancel
              </button>
              <button
                type="button"
                className="chat-photo-submit"
                onClick={submitPhotoUpload}
                disabled={uploadingPhoto || !photoDescription.trim()}
              >
                {uploadingPhoto ? 'Uploading…' : 'Attach Photo'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

/** Renders **bold** markers as <strong>, and [[photo:id|label]] markers as a clickable "provide a picture" link. */
function renderText(text: string, onPhotoRequest: (id: string, label: string) => void): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\[\[photo:[^|]+\|[^\]]+\]\]|\[\[photos\|[^\]]+\]\])/g);
  return parts.map((p, i) => {
    const bold = p.match(/^\*\*([^*]+)\*\*$/);
    if (bold) return <strong key={i}>{bold[1]}</strong>;
    const attach = p.match(/^\[\[photos\|([^\]]+)\]\]$/);
    if (attach) {
      return (
        <button key={i} type="button" className="chat-photo-link" onClick={() => onPhotoRequest('photos', attach[1])}>
          {'\u{1F4CE}'} {attach[1].charAt(0).toUpperCase() + attach[1].slice(1)}
        </button>
      );
    }
    const photo = p.match(/^\[\[photo:([^|]+)\|([^\]]+)\]\]$/);
    if (photo) {
      const [, id, label] = photo;
      return (
        <button
          key={i}
          type="button"
          className="chat-photo-link"
          onClick={() => onPhotoRequest(id, label)}
        >
          {'\u{1F4F7}'} Provide a picture of {label}
        </button>
      );
    }
    return <span key={i}>{p}</span>;
  });
}

export default ChatPanel;
