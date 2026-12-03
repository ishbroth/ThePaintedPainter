package com.paintedpainter.localspeech;

import android.Manifest;
import android.content.Intent;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.speech.RecognitionListener;
import android.speech.RecognizerIntent;
import android.speech.SpeechRecognizer;
import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import java.util.ArrayList;

/**
 * The Android half of the estimator's hands-free voice mode, using the phone's own speech recognizer (Android's SpeechRecognizer: the same
 * engine behind voice typing). It matches the iPhone plugin (ios/Sources/LocalSpeechPlugin): start one turn, get live partial text as the words
 * are recognized, and finish with the final text. `start` resolves once, with the final transcript, when the engine decides the turn is over or
 * when `stop` is called early (the web layer calls `stop` itself when a pause means the person is done). Only one turn runs at a time.
 */
@CapacitorPlugin(
    name = "LocalSpeech",
    permissions = { @Permission(strings = { Manifest.permission.RECORD_AUDIO }, alias = "speechRecognition") }
)
public class LocalSpeechPlugin extends Plugin {

    private final Handler main = new Handler(Looper.getMainLooper());
    private SpeechRecognizer recognizer;
    private PluginCall activeCall;
    private String lastHeard = "";

    @PluginMethod
    public void available(PluginCall call) {
        JSObject ret = new JSObject();
        ret.put("available", SpeechRecognizer.isRecognitionAvailable(getContext()));
        call.resolve(ret);
    }

    @PluginMethod
    public void start(PluginCall call) {
        if (getPermissionState("speechRecognition") != PermissionState.GRANTED) {
            call.reject("The microphone permission has not been granted");
            return;
        }
        // kept open until the recognizer (or a later stop() call) resolves it: this is one long turn, not a quick request
        call.setKeepAlive(true);
        getBridge().saveCall(call);
        main.post(() -> beginTurn(call));
    }

    @PluginMethod
    public void release(PluginCall call) {
        call.resolve(); // nothing is held open on Android
    }

    @PluginMethod
    public void stop(PluginCall call) {
        main.post(() -> {
            final PluginCall turn = activeCall;
            if (recognizer != null) {
                try {
                    recognizer.stopListening(); // the engine answers with its final text (or an error), which ends the turn
                } catch (Exception ignored) {
                    // already stopped
                }
                // if the engine never answers, the turn still ends, with whatever was heard
                main.postDelayed(() -> {
                    if (turn != null && activeCall == turn) endTurn(lastHeard);
                }, 2500);
            }
            call.resolve();
        });
    }

    private void beginTurn(PluginCall call) {
        endTurn(lastHeard); // a previous turn left running is ended (and answered) before this one begins
        if (!SpeechRecognizer.isRecognitionAvailable(getContext())) {
            call.reject("Speech recognition is not available on this phone");
            call.release(getBridge());
            return;
        }
        activeCall = call;
        lastHeard = "";

        recognizer = SpeechRecognizer.createSpeechRecognizer(getContext());
        recognizer.setRecognitionListener(new RecognitionListener() {
            @Override
            public void onPartialResults(Bundle partialResults) {
                String text = firstResult(partialResults);
                if (text.isEmpty()) return;
                lastHeard = text;
                JSArray matches = new JSArray();
                matches.put(text);
                JSObject data = new JSObject();
                data.put("matches", matches);
                notifyListeners("partialResults", data);
            }

            @Override
            public void onResults(Bundle results) {
                String text = firstResult(results);
                final String heard = text.isEmpty() ? lastHeard : text;
                main.post(() -> endTurn(heard));
            }

            @Override
            public void onError(int error) {
                // no speech, no match, a busy engine...: the turn ends with whatever was heard (nothing, usually) and the web layer listens again
                main.post(() -> endTurn(lastHeard));
            }

            @Override public void onReadyForSpeech(Bundle params) {}
            @Override public void onBeginningOfSpeech() {}
            @Override public void onRmsChanged(float rmsdB) {}
            @Override public void onBufferReceived(byte[] buffer) {}
            @Override public void onEndOfSpeech() {}
            @Override public void onEvent(int eventType, Bundle params) {}
        });

        Intent intent = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
        intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
        intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE, call.getString("language", "en-US"));
        intent.putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true);
        intent.putExtra(RecognizerIntent.EXTRA_PREFER_OFFLINE, true);
        intent.putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 1);
        // the web layer decides when a pause means "done": the engine is asked not to cut a turn off on its own too early
        intent.putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_COMPLETE_SILENCE_LENGTH_MILLIS, 6000L);
        intent.putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_POSSIBLY_COMPLETE_SILENCE_LENGTH_MILLIS, 5000L);
        try {
            recognizer.startListening(intent);
        } catch (Exception e) {
            endTurn("");
        }
    }

    /** Tears down the recognizer and, if a start() call is still waiting, answers it. Safe to call when nothing is running. */
    private void endTurn(String heard) {
        if (recognizer != null) {
            try {
                recognizer.cancel();
                recognizer.destroy();
            } catch (Exception ignored) {
                // already gone
            }
            recognizer = null;
        }
        PluginCall call = activeCall;
        activeCall = null;
        if (call != null) {
            JSArray matches = new JSArray();
            if (heard != null && !heard.isEmpty()) matches.put(heard);
            JSObject ret = new JSObject();
            ret.put("matches", matches);
            call.resolve(ret);
            call.release(getBridge());
        }
    }

    private static String firstResult(Bundle bundle) {
        if (bundle == null) return "";
        ArrayList<String> list = bundle.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION);
        if (list == null || list.isEmpty() || list.get(0) == null) return "";
        return list.get(0).trim();
    }

    @Override
    protected void handleOnDestroy() {
        main.post(() -> endTurn(""));
    }
}
