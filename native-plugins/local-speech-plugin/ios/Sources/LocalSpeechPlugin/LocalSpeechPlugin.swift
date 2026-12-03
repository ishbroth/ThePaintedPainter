import Capacitor
import Speech
import AVFoundation

/**
 * Wraps Apple's own on-device Speech framework (the same engine behind dictation and Siri) so the web layer can run a
 * real back-and-forth conversation: start listening, get live partial text as the words are recognized, and let the
 * engine's own end-of-speech detection decide when a pause means the person is done — no silence timer of our own.
 *
 * `start` resolves once with the final transcript when that happens (or when `stop` is called early). Only one turn
 * runs at a time; starting a new one while another is active ends the previous one first.
 */
@objc(LocalSpeechPlugin)
public class LocalSpeechPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "LocalSpeechPlugin"
    public let jsName = "LocalSpeech"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "available", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "checkPermissions", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "requestPermissions", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "start", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "stop", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "release", returnType: CAPPluginReturnPromise)
    ]

    private let audioEngine = AVAudioEngine()
    private var recognizer: SFSpeechRecognizer?
    private var request: SFSpeechAudioBufferRecognitionRequest?
    private var task: SFSpeechRecognitionTask?
    private var activeCall: CAPPluginCall?
    private var lastHeard = ""
    /** True from the moment the microphone is open until the turn is torn down; keeps the clean-up from running twice for one turn. */
    private var turnActive = false
    /** True while the audio session is held open as play-and-record between turns, so the app's voice keeps playing and can be talked over. */
    private var sessionIsPlayAndRecord = false

    /** Words an answer to the estimator is likely to contain. Handing them to the engine biases it toward real answers over room noise. */
    private static let answerVocabulary: [String] = [
        "yes", "no", "run it", "not sure", "doesn't matter", "bedroom", "bedrooms", "bathroom", "bathrooms", "living room", "kitchen",
        "walls", "ceilings", "trim", "baseboards", "doors", "closets", "cabinets", "stucco", "siding", "garage", "deck", "fence",
        "square feet", "one story", "two story", "this week", "next month", "as soon as possible", "premium paint", "same color", "different color"
    ]

    @objc func available(_ call: CAPPluginCall) {
        let recognizer = SFSpeechRecognizer(locale: Locale(identifier: "en-US"))
        call.resolve(["available": recognizer?.isAvailable ?? false])
    }

    @objc public override func checkPermissions(_ call: CAPPluginCall) {
        call.resolve(["speechRecognition": permissionState()])
    }

    @objc public override func requestPermissions(_ call: CAPPluginCall) {
        SFSpeechRecognizer.requestAuthorization { [weak self] _ in
            AVAudioSession.sharedInstance().requestRecordPermission { _ in
                DispatchQueue.main.async {
                    call.resolve(["speechRecognition": self?.permissionState() ?? "denied"])
                }
            }
        }
    }

    private func permissionState() -> String {
        let speech = SFSpeechRecognizer.authorizationStatus()
        let mic = AVAudioSession.sharedInstance().recordPermission
        if speech == .authorized && mic == .granted { return "granted" }
        if speech == .denied || speech == .restricted || mic == .denied { return "denied" }
        return "prompt"
    }

    @objc func start(_ call: CAPPluginCall) {
        // kept open until the engine (or a later stop() call) resolves it — this is one long turn, not a quick request
        call.keepAlive = true
        endTurn(resolveWith: nil) // a previous turn left running is ended (not resolved a second time) before this one begins

        let language = call.getString("language") ?? "en-US"
        let recognizer = SFSpeechRecognizer(locale: Locale(identifier: language)) ?? SFSpeechRecognizer()
        guard let recognizer = recognizer, recognizer.isAvailable else {
            call.reject("Speech recognizer is not available right now")
            return
        }
        self.recognizer = recognizer
        self.activeCall = call
        self.lastHeard = ""

        let session = AVAudioSession.sharedInstance()

        // Apple's voice processing (the noise suppression, automatic gain and echo cancellation that phone calls use) is tried first: it takes the
        // room's background noise out before the words reach the recognizer. It needs the play-and-record category. If the phone refuses any step
        // of it, the plain way that has always worked is used instead, so listening never stops working because of it.
        var voiceProcessing = false
        do {
            try session.setCategory(.playAndRecord, mode: .default, options: [.duckOthers, .defaultToSpeaker])
            try session.setActive(true, options: .notifyOthersOnDeactivation)
            voiceProcessing = true
        } catch {
            voiceProcessing = false
        }
        if !voiceProcessing {
            do {
                // .duckOthers rather than fully interrupting: belt-and-suspenders alongside the web layer's own rule of
                // never starting a turn while the reply is still being spoken.
                try session.setCategory(.record, mode: .measurement, options: .duckOthers)
                try session.setActive(true, options: .notifyOthersOnDeactivation)
            } catch {
                call.reject("Could not open the microphone: \(error.localizedDescription)")
                activeCall = nil
                return
            }
        }

        let request = SFSpeechAudioBufferRecognitionRequest()
        request.shouldReportPartialResults = true
        request.contextualStrings = LocalSpeechPlugin.answerVocabulary
        if recognizer.supportsOnDeviceRecognition {
            request.requiresOnDeviceRecognition = true
        }
        self.request = request

        let inputNode = audioEngine.inputNode
        if voiceProcessing {
            do {
                try inputNode.setVoiceProcessingEnabled(true)
            } catch {
                voiceProcessing = false
            }
        }
        if !voiceProcessing {
            // make sure it is off (an earlier turn may have left it on)
            try? inputNode.setVoiceProcessingEnabled(false)
        }

        // opens the microphone tap and starts the engine; false if the phone would not do it
        let beginListening: () -> Bool = {
            inputNode.removeTap(onBus: 0)
            let format = inputNode.outputFormat(forBus: 0)
            if format.sampleRate <= 0 || format.channelCount == 0 { return false }
            inputNode.installTap(onBus: 0, bufferSize: 1024, format: format) { buffer, _ in
                request.append(buffer)
            }
            self.audioEngine.prepare()
            do {
                try self.audioEngine.start()
                return true
            } catch {
                return false
            }
        }

        sessionIsPlayAndRecord = voiceProcessing
        var started = beginListening()
        if !started && voiceProcessing {
            // voice processing would not start here: switch it off, put the audio session back the plain way, and listen without it
            audioEngine.stop()
            try? inputNode.setVoiceProcessingEnabled(false)
            try? session.setCategory(.record, mode: .measurement, options: .duckOthers)
            try? session.setActive(true, options: .notifyOthersOnDeactivation)
            sessionIsPlayAndRecord = false
            started = beginListening()
        }
        if !started {
            call.reject("Could not start listening")
            activeCall = nil
            return
        }
        turnActive = true

        task = recognizer.recognitionTask(with: request) { [weak self] result, error in
            guard let self = self else { return }
            if let result = result {
                let text = result.bestTranscription.formattedString
                self.lastHeard = text
                self.notifyListeners("partialResults", data: ["matches": [text]])
                if result.isFinal {
                    self.endTurn(resolveWith: text)
                }
            }
            if error != nil {
                // the engine gave up (silence from the very start, or it was interrupted) — resolve with whatever was heard, if anything
                self.endTurn(resolveWith: self.lastHeard)
            }
        }
    }

    @objc func stop(_ call: CAPPluginCall) {
        endTurn(resolveWith: lastHeard)
        call.resolve()
    }

    /** Voice mode is over: put the phone's audio back to playback only and let the session go. */
    @objc func release(_ call: CAPPluginCall) {
        endTurn(resolveWith: lastHeard)
        if sessionIsPlayAndRecord {
            sessionIsPlayAndRecord = false
            let session = AVAudioSession.sharedInstance()
            try? audioEngine.inputNode.setVoiceProcessingEnabled(false)
            try? session.setActive(false, options: .notifyOthersOnDeactivation)
            try? session.setCategory(.playback, mode: .default, options: [])
            try? session.setActive(true)
        }
        call.resolve()
    }

    /** Tears down the engine/session and, if a start() call is still waiting, resolves it. Safe to call when nothing is running. */
    private func endTurn(resolveWith matches: String?) {
        // Cancelling the recognition task makes the engine call back once more a moment later, which used to run this whole clean-up a second time
        // (switching the audio session off and on again) just as the app's spoken reply was starting. Once is enough per turn.
        let wasRunning = turnActive || audioEngine.isRunning || task != nil
        turnActive = false
        if audioEngine.isRunning {
            audioEngine.stop()
            audioEngine.inputNode.removeTap(onBus: 0)
        }
        request?.endAudio()
        task?.cancel()
        task = nil
        request = nil
        // Listening switched the phone's audio to record-only, and that stays in force after the microphone is closed: with nothing
        // set back, the app's own spoken replies (played right after a turn) came out silent. Put it back to playback so the voice
        // is heard again, then the next turn switches to recording itself.
        // (With play-and-record held open the voice already plays through it, and that is what lets a person talk over the voice; release() puts it back.)
        if wasRunning && !sessionIsPlayAndRecord {
            let session = AVAudioSession.sharedInstance()
            try? session.setActive(false, options: .notifyOthersOnDeactivation)
            try? session.setCategory(.playback, mode: .default, options: [])
            try? session.setActive(true)
        }

        if let call = activeCall {
            activeCall = nil
            if let matches = matches {
                call.resolve(["matches": [matches]])
            } else {
                call.resolve(["matches": []])
            }
        }
    }
}
