import { useEffect, useRef, useState } from "react";
import {
  analyse,
  languages,
  tasks,
  type Locale,
  type LanguagePlugin,
} from "./languages";

type LocalRecognizer = {
  processLocally: boolean;
  lang: string;
  start: () => void;
  abort: () => void;
  onresult: (event: {
    results: ArrayLike<ArrayLike<{ transcript: string }>>;
  }) => void;
  onerror: () => void;
  onend: () => void;
};
type RecognizerConstructor = {
  new (): LocalRecognizer;
  available?: (options: {
    langs: string[];
    processLocally: true;
  }) => Promise<string>;
};

function useLocalSpeech(update: (text: string) => void) {
  const [message, setMessage] = useState("");
  const [listening, setListening] = useState(false);
  const cancel = useRef<() => void>(() => {});
  useEffect(() => () => cancel.current(), []);
  function stop() {
    cancel.current();
    setListening(false);
    setMessage("");
  }
  function speak(pack: LanguagePlugin, text: string) {
    stop();
    const synth = window.speechSynthesis;
    const local = synth?.getVoices().filter((v) => v.localService) ?? [];
    const voice = pack.synthesis
      .map((lang) =>
        local.find((v) => v.lang === lang || v.lang.startsWith(lang + "-")),
      )
      .find(Boolean);
    if (!voice) {
      setMessage(
        "No matching local voice. Read the prompt or switch languages.",
      );
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = voice.lang;
    utterance.voice = voice;
    setMessage("Reading the prompt aloud…");
    utterance.onend = () => setMessage("");
    utterance.onerror = () =>
      setMessage("Voice unavailable. The written prompt is still here.");
    cancel.current = () => {
      utterance.onerror = null;
      utterance.onend = null;
      synth.cancel();
    };
    synth.speak(utterance);
  }
  async function listen(pack: LanguagePlugin) {
    stop();
    const browser = window as Window & {
      SpeechRecognition?: RecognizerConstructor;
      webkitSpeechRecognition?: RecognizerConstructor;
    };
    const Recognition =
      browser.SpeechRecognition ?? browser.webkitSpeechRecognition;
    const fallback =
      "Local recognition unavailable for this prompt. Type or use a sample instead.";
    if (!Recognition?.available) {
      setMessage(fallback);
      return;
    }
    let active = true;
    let engine: LocalRecognizer | undefined;
    const timer = window.setTimeout(
      () => finish("Time is up. You can try again."),
      15000,
    );
    cancel.current = () => {
      active = false;
      clearTimeout(timer);
      engine?.abort();
    };
    function finish(note: string) {
      if (!active) return;
      stop();
      setMessage(note);
    }
    setListening(true);
    setMessage("Checking for an installed local speech pack…");
    try {
      for (const lang of pack.recognition) {
        const status = await Recognition.available({
          langs: [lang],
          processLocally: true,
        });
        if (!active) return;
        if (status !== "available") continue;
        engine = new Recognition();
        if (!("processLocally" in engine)) break;
        engine.processLocally = true;
        if (!engine.processLocally) break;
        engine.lang = lang;
        engine.onresult = (e) => {
          if (!active) return;
          const text = e.results[0]?.[0]?.transcript;
          if (text) update(text.slice(0, 240));
          finish(
            text
              ? "Check or edit the draft before comparing."
              : "No draft received.",
          );
        };
        engine.onerror = () =>
          finish("Could not recognise speech. Try typing instead.");
        engine.onend = () => finish("Listening ended. You can try again.");
        setMessage("Listening locally · " + lang);
        engine.start();
        return;
      }
      finish(fallback);
    } catch {
      finish(fallback);
    }
  }
  return { speak, listen, stop, message, listening };
}

const samples = [
  "我要 hot tea",
  "Cold 水",
  "巴士 please",
  "一个 apple",
  "chicken 饭",
  "我要搭 MRT",
];

export default function LanguageLab({ initial }: { initial: Locale }) {
  const [locale, setLocale] = useState(initial);
  const [index, setIndex] = useState(0);
  const [draft, setDraft] = useState("");
  const [report, setReport] = useState<ReturnType<typeof analyse> | null>(null);
  const [hint, setHint] = useState(false);
  function change(value: string) {
    setDraft(value);
    setReport(null);
  }
  const audio = useLocalSpeech(change);
  const pack = languages[locale];
  const other = languages[locale === "en-SG" ? "zh-SG" : "en-SG"];
  const card = pack.exercise(index);
  const task = tasks[index];
  function next(n: number) {
    audio.stop();
    setIndex(n);
    change("");
    setHint(false);
  }
  return (
    <section className="bilingual">
      <p>
        Use English, Mandarin or both. Change the prompt language without losing
        your reply. Use fictional examples only.
      </p>
      <div className="ways" role="group" aria-label="Prompt language">
        {Object.values(languages).map((p) => (
          <button
            key={p.locale}
            aria-pressed={locale === p.locale}
            onClick={() => {
              audio.stop();
              setLocale(p.locale);
            }}
          >
            {p.name}
          </button>
        ))}
      </div>
      <div className="round">
        <div className="controls">
          <strong>
            Activity {index + 1} of {tasks.length}
          </strong>
          <button onClick={() => next((index + 1) % tasks.length)}>
            {index + 1 === tasks.length
              ? "Back to first activity"
              : "Next activity"}
          </button>
        </div>
        <div className="prompt">
          <span role="img" lang={locale} aria-label={card.cue}>
            {task.picture}
          </span>
          <h2 lang={locale}>{card.prompt}</h2>
        </div>
        <button onClick={() => audio.speak(pack, card.prompt)}>
          Hear prompt
        </button>
        <button aria-expanded={hint} onClick={() => setHint(!hint)}>
          {hint ? "Hide hint" : "Show hint"}
        </button>
        {hint && (
          <div className="hint">
            <span lang={locale}>{card.cue}</span>
            {task.targets.map((k) => (
              <p key={k}>
                <strong lang={locale}>{pack.words[k].forms[0]}</strong> ·{" "}
                {pack.phonology(k)} ·{" "}
                <span lang={other.locale}>{other.words[k].forms[0]}</span> ·{" "}
                {other.phonology(k)}
              </p>
            ))}
            <p>
              One sound example per word. English accents vary. Mandarin pinyin
              marks tones.
            </p>
          </div>
        )}
        <label htmlFor="reply">
          Your reply · <span lang="zh-SG">你的回答</span>
        </label>
        <textarea
          maxLength={240}
          id="reply"
          rows={2}
          value={draft}
          disabled={audio.listening}
          onChange={(e) => change(e.target.value)}
        />
        <button
          className="button"
          disabled={!draft.trim() || audio.listening}
          onClick={() => setReport(analyse(draft, index))}
        >
          Compare reply
        </button>
        <button
          disabled={audio.listening}
          onClick={() => change(samples[index])}
        >
          Try a mixed example
        </button>
        <button
          onClick={() => {
            audio.stop();
            change("");
          }}
        >
          Clear reply
        </button>
        <details
          onToggle={(event) => {
            if (!event.currentTarget.open) audio.stop();
          }}
        >
          <summary>Optional local speech input</summary>
          <p>
            Listen for up to 15 seconds in the prompt language using an
            installed browser pack. A single-language recogniser may miss
            accents or switches. Starting replaces your reply if a draft
            arrives. Check it before comparing. LINGUA saves no audio.
          </p>
          <button disabled={audio.listening} onClick={() => audio.listen(pack)}>
            Allow one local recording
          </button>
        </details>
        {audio.message && (
          <button onClick={audio.stop}>Stop and dismiss</button>
        )}
        <div role="status">{audio.message}</div>
      </div>
      <div aria-live="polite">
        {report && (
          <section className="comparison">
            <h2>{report.label}</h2>
            <p>
              These labels show which word list recognised each part of the
              reply. Names and words shared across languages can be misleading.
            </p>
            <p>Possible switches · {report.switches}</p>
            <div className="tokens">
              {report.tokens.map((token, i) => (
                <span key={i}>
                  <b lang={token.locale || undefined}>{token.text}</b>{" "}
                  {token.locale === "en-SG"
                    ? "English"
                    : token.locale === "zh-SG"
                      ? "Mandarin"
                      : "Unknown"}
                </span>
              ))}
            </div>
            <h3>Same reply, different rules</h3>
            <p>
              Each rule checks every word before looking for the requested
              details. “Left open” means the rule could not confirm the whole
              reply.
            </p>
            <dl>
              {report.comparisons.map((row) => (
                <div key={row.name}>
                  <dt>{row.name}</dt>
                  <dd>{row.matched ? "Details matched" : "Left open"}</dd>
                </div>
              ))}
            </dl>
            <p>
              {report.uncertain
                ? "Some text is outside the word list. Check the intended meaning with the speaker."
                : report.comparisons[2].matched
                  ? "The example details are present. Switching languages is allowed."
                  : "The rules could not confirm this combination. You can edit the reply or move on."}
            </p>
            <p>
              One example · <span lang={locale}>{card.example}</span>
            </p>
            <p>
              These checks use a small word list. They cannot judge accent,
              pronunciation, intent or language ability. Nothing is added to
              Coach scores.
            </p>
          </section>
        )}
      </div>
      <details>
        <summary>Why might someone switch languages?</summary>
        <p>
          Imagine you usually order lunch in Mandarin with your family and use
          English at work. You might say <span lang="zh-SG">我要</span> hot tea
          without pausing. Many multilingual speakers switch like this.
        </p>
        <p>
          For someone recovering from a stroke, a speech-language therapist
          might ask which languages they used before, with whom, and what feels
          different today. A switch by itself cannot answer those questions.
        </p>
        <a href="https://www.asha.org/practice-portal/professional-issues/multilingual-service-delivery/">
          Read ASHA’s multilingual guidance ↗
        </a>
      </details>
    </section>
  );
}
