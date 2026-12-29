"use client";
import { useEffect, useRef, useState } from "react";
import { Mic, Square } from "lucide-react";
import { TrackSummary } from "./observations";

type Timing = { start: number; end: number };
type Speech = {
  provider: string;
  uncertainty: string;
  recognition: null | {
    transcript: string;
    score: number;
    words: (Timing & { word: string })[];
    phones: (Timing & { phone: string })[];
  };
  acoustics: {
    duration: number;
    span: number;
    articulation_seconds: number;
    median_hz: number | null;
    level_dbfs: number;
    gaps: Timing[];
    warnings: string[];
    pitch: { time: number; hz: number }[];
    version: string;
  };
};
type Description = {
  input: string;
  normalized: string;
  token_count: number;
  unique_count: number;
  diversity: number;
  repeated: Record<string, number>;
  sentence_lengths: number[];
  pronouns: string[];
  concepts: string[];
  matched: string[];
  concept_overlap: number;
  target_mentions: number;
  uncertainty: string[];
  version: string;
};
const list = (items: string[]) => items.join(", ") || "None found";
const seconds = (t: Timing) =>
  t.start.toFixed(2) + "–" + t.end.toFixed(2) + " s";

export default function SpeechLab({
  answer,
}: { answer?: (text: string, confirmed: boolean) => void } = {}) {
  const [text, setText] = useState(answer ? "" : "Tea, no sugar, please.");
  const [speech, setSpeech] = useState<Speech | null>(null),
    [summary, setSummary] = useState<Description | null>(null);
  const [state, setState] = useState("idle"),
    [error, setError] = useState("");
  const [clip, setClip] = useState<Int16Array<ArrayBuffer> | null>(null);
  const [consent, setConsent] = useState(false),
    [elapsed, setElapsed] = useState(0);
  const cancel = useRef<((keep: boolean) => void) | null>(null);
  const stopped = state === "idle";
  useEffect(() => () => cancel.current?.(false), []);
  function reset() {
    cancel.current?.(false);
    setClip(null);
    setText("");
    setSummary(null);
    setSpeech(null);
    setError("");
    setConsent(false);
    setState("idle");
  }
  async function record() {
    setState("asking");
    setError("");
    setElapsed(0);
    let stream: MediaStream | undefined,
      ctx: AudioContext | undefined,
      done = false,
      timer = 0,
      n = 0;
    const pcm = new Int16Array(240000);
    function stop(keep: boolean) {
      if (done) return;
      done = true;
      window.clearTimeout(timer);
      stream?.getTracks().forEach((t) => t.stop());
      void ctx?.close();
      cancel.current = null;
      if (keep) {
        setState("idle");
        if (n < 4000)
          setError("Record at least a quarter of a second, or use text.");
        else {
          setClip(pcm.slice(0, n));
          setSummary(null);
          setSpeech(null);
          setText("");
        }
      }
    }
    cancel.current = stop;
    try {
      ctx = new AudioContext({ sampleRate: 16000 });
      await ctx.resume();
      if (done) return;
      await ctx.audioWorklet.addModule("/capture.js");
      if (done) return;
      stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          channelCount: 1,
          autoGainControl: false,
          noiseSuppression: false,
          echoCancellation: false,
        },
      });
      if (done) {
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      const node = new AudioWorkletNode(ctx, "capture");
      node.port.onmessage = ({ data }) => {
        if (done) return;
        for (const sample of data) {
          pcm[n++] = Math.max(
            -32768,
            Math.min(32767, Math.round(sample * 32768)),
          );
          if (n === pcm.length) {
            stop(true);
            return;
          }
        }
        setElapsed(Math.floor(n / 16000));
      };
      ctx.createMediaStreamSource(stream).connect(node);
      node.connect(ctx.destination);
      setState("recording");
      timer = window.setTimeout(() => stop(true), 15000);
    } catch {
      if (!done) {
        stop(false);
        setState("idle");
        setError("Microphone unavailable. Check permission or type below.");
      }
    }
  }
  async function submit(audio: boolean) {
    setState("working");
    setError("");
    setSummary(null);
    const controller = new AbortController();
    cancel.current = () => controller.abort();
    try {
      const response = await fetch(audio ? "/api/speech" : "/api/language", {
        method: "POST",
        signal: controller.signal,
        headers: {
          "X-Lingua": "demo",
          ...(audio
            ? {
                "X-Audio-Consent": "local-once",
                "Content-Type": "application/octet-stream",
              }
            : { "Content-Type": "application/json" }),
        },
        body: audio ? clip!.buffer : JSON.stringify({ text }),
      });
      if (!response.ok) throw Error();
      const data = await response.json();
      if (controller.signal.aborted) return;
      if (audio) {
        setSpeech(data);
        setText(data.recognition?.transcript || "");
        setClip(null);
        setConsent(false);
      } else setSummary(data);
    } catch {
      if (!controller.signal.aborted)
        setError(
          audio
            ? "Could not process the clip. Retry or discard and type."
            : "Enter words and check that the local API is running.",
        );
    } finally {
      if (!controller.signal.aborted) {
        setState("idle");
        cancel.current = null;
      }
    }
  }
  const a = speech?.acoustics,
    d = speech?.recognition;
  return (
    <section className="lab">
      {!answer && (
        <>
          <h2>Ordering tea</h2>
          <p>
            Ask for tea without sugar. Try typing a request or record a short
            example in English.
          </p>
        </>
      )}
      <label>
        <input
          type="checkbox"
          checked={consent}
          disabled={!stopped || !!clip}
          onChange={(e) => setConsent(e.target.checked)}
        />{" "}
        Allow one recording and analysis on this computer. Up to 15 seconds. No
        audio is saved.
      </label>
      {stopped && !clip && (
        <button disabled={!consent} onClick={record}>
          <Mic /> Record
        </button>
      )}
      {state === "recording" && (
        <button onClick={() => cancel.current?.(true)}>
          <Square /> Stop recording
        </button>
      )}
      {clip && (
        <button disabled={!stopped} onClick={() => submit(true)}>
          Analyse recording ({(clip.length / 16000).toFixed(1)} s)
        </button>
      )}
      <button onClick={reset}>
        {stopped ? "Clear and discard" : "Cancel"}
      </button>
      <p role="status">
        {state === "asking"
          ? "Waiting for microphone permission"
          : state === "recording"
            ? "Recording · " + elapsed + " s"
            : state === "working"
              ? "Analysing locally…"
              : clip
                ? "Ready. Choose analyse to send this clip to your local server."
                : ""}
      </p>
      {error && <p role="alert">{error}</p>}
      {answer && speech && (
        <p>
          Recognizer guess · {d?.transcript || "No clear words detected"}. Check
          the draft before confirming.
        </p>
      )}
      {a && speech && !answer && (
        <>
          <h3>What the microphone picked up</h3>
          <p>
            {a.duration} s recorded · {a.level_dbfs} dBFS average level ·{" "}
            {a.median_hz
              ? a.median_hz + " Hz median estimated pitch"
              : "Pitch unclear"}
          </p>
          {a.warnings.map((w) => (
            <p key={w}>{w}</p>
          ))}
          <p>
            Quiet gaps of at least 0.30 s inside detected activity —{" "}
            {list(a.gaps.map(seconds))}. A gap alone cannot explain why someone
            paused.
          </p>
          <details>
            <summary>Pitch and sound timing</summary>
            <TrackSummary track={a} />
            <p>
              Pitch estimates in Hz over time. Blank intervals have no reliable
              estimate.
            </p>
            <svg
              className="plot"
              viewBox="0 0 600 180"
              role="img"
              aria-label="Estimated pitch over the recording, from zero to 500 Hz"
            >
              {a.pitch.map((p) => (
                <circle
                  key={p.time}
                  cx={(p.time / a.duration) * 590 + 5}
                  cy={175 - p.hz * 0.34}
                  r="3"
                  fill="currentColor"
                />
              ))}
            </svg>
            <p>
              Word estimates —{" "}
              {list(d?.words.map((w) => w.word + " " + seconds(w)) || [])}
            </p>
            <p>
              Sound labels fitted to the original guess —{" "}
              {list(d?.phones.map((p) => p.phone + " " + seconds(p)) || [])}
            </p>
            <p>
              {speech.provider} · {a.version}. {speech.uncertainty}{" "}
              {d &&
                "Raw model score " +
                  d.score.toPrecision(3) +
                  " is uncalibrated."}
            </p>
          </details>
          <h3>What the recognizer guessed</h3>
          <p>
            {d?.transcript ||
              "No clear transcript. You can type what you said."}
          </p>
        </>
      )}
      {(!answer || speech) && (
        <>
          <label htmlFor="sample">
            {speech
              ? "Check or correct the words you said"
              : "Your typed request"}
          </label>
          <textarea
            id="sample"
            maxLength={2000}
            disabled={!stopped || !!clip}
            value={text}
            onChange={(e) => {
              setText(e.target.value);
              setSummary(null);
            }}
          />
          <button
            className="button"
            disabled={!stopped || !!clip || !text.trim()}
            onClick={() => (answer ? answer(text, true) : submit(false))}
          >
            {answer
              ? "Confirm my answer"
              : speech
                ? "Confirm words and analyse"
                : "Analyse text"}
          </button>
          {answer && (
            <button disabled={!stopped} onClick={() => answer("", false)}>
              Leave uncertain
            </button>
          )}
        </>
      )}
      {summary && (
        <div aria-live="polite">
          <h3>What the software found</h3>
          <p>
            {summary.token_count} tokens · {summary.unique_count} distinct ·{" "}
            {Math.round(summary.diversity * 100)}% distinct
          </p>
          <p>
            Order details detected — {list(summary.matched)}. A keyword match
            can miss meaning. Try “I don’t want tea”.
          </p>
          {a && a.articulation_seconds > 0 && !/[\u3400-\u9fff]/.test(text) && (
            <p>
              Estimated words per minute using your confirmed words —{" "}
              {Math.round((60 * summary.token_count) / a.span)} including
              internal gaps,{" "}
              {Math.round((60 * summary.token_count) / a.articulation_seconds)}{" "}
              excluding them. Short samples can give unstable rates.
            </p>
          )}
          <details>
            <summary>Explore the language patterns</summary>
            <p>Normalised text — {summary.normalized}</p>
            <p>
              Repeated tokens —{" "}
              {list(
                Object.entries(summary.repeated).map(([w, n]) => w + " × " + n),
              )}
            </p>
            <p>
              Tokens per sentence — {summary.sentence_lengths.join(", ")}.
              Pronouns — {list(summary.pronouns)}. Mentions of tea —{" "}
              {summary.target_mentions}.
            </p>
            <p>
              Topic and sequence clues — {list(summary.concepts)}. Reference
              concept overlap — {summary.concept_overlap * 100}%.
            </p>
            <p>
              {summary.uncertainty.join(" ")} · {summary.version}
            </p>
          </details>
        </div>
      )}
    </section>
  );
}
