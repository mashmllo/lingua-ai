import { useEffect, useRef, useState } from "react";
import SpeechLab from "./speech-lab";
import { scenes, respond } from "./conversation";

export default function Connect({
  large,
  contrast,
  message,
  setMessage,
}: {
  large: boolean;
  contrast: boolean;
  message: string;
  setMessage: (value: string) => void;
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const feedback = useRef<HTMLDivElement>(null);
  const [doc, setDoc] = useState<Document | null>(null);
  const [index, setIndex] = useState(-1);
  const [turn, setTurn] = useState({
    known: [] as number[],
    reply: "",
    complete: false,
  });
  const [mic, setMic] = useState(false);
  const [practice, setPractice] = useState("");
  const scene = scenes[index];
  function choose(i: number) {
    setIndex(i);
    setTurn({ known: [], reply: "", complete: false });
    setPractice("");
    setMic(false);
  }
  function send(text: string, confirmed: boolean) {
    setMic(false);
    requestAnimationFrame(() => feedback.current?.focus());
    if (!confirmed || !text.trim()) {
      setTurn({ ...turn, reply: "Nothing sent. Try again when you’re ready." });
      return;
    }
    setTurn(respond(scene, text, turn.known));
    setPractice("");
  }
  useEffect(() => {
    if (!doc || !frame.current) return;
    const element = frame.current;
    doc.querySelector("h1")!.hidden = true;
    const observer = new ResizeObserver(() => {
      element.style.height =
        Math.ceil(doc.querySelector("main")!.getBoundingClientRect().height) +
        "px";
    });
    observer.observe(doc.querySelector("main")!);
    return () => observer.disconnect();
  }, [doc]);
  useEffect(() => {
    if (!doc) return;
    doc.body.classList.toggle("contrast", contrast);
    doc.body.style.fontSize = large ? "22px" : "17px";
    doc.body.dataset.choices = JSON.stringify(
      scene ? scene.details.map(([icon, label]) => [icon, label]) : [],
    );
  }, [doc, large, contrast, scene]);
  useEffect(() => {
    if (!doc) return;
    const box = doc.querySelector("textarea")!;
    const submit = doc.querySelector<HTMLButtonElement>("#send")!;
    const value = scene ? practice : message;
    if (box.value !== value) {
      box.value = value;
      box.dispatchEvent(new Event("input"));
    }
    submit.hidden = !scene || turn.complete || mic;
    const update = () =>
      scene ? setPractice(box.value) : setMessage(box.value);
    const handle = () => send(box.value, true);
    box.addEventListener("input", update);
    submit.addEventListener("click", handle);
    return () => {
      box.removeEventListener("input", update);
      submit.removeEventListener("click", handle);
    };
  });
  return (
    <section className="connect">
      <h2>LINGUA Connect</h2>
      <p>
        Type, choose symbols or combine both. Show the message or use a local
        voice.
      </p>
      <div className="ways">
        <button aria-pressed={!scene} onClick={() => choose(-1)}>
          My board
        </button>
        <button aria-pressed={!!scene} onClick={() => choose(0)}>
          Practise a conversation
        </button>
      </div>
      {scene && (
        <div className="round">
          <label>
            Situation{" "}
            <select
              value={index}
              onChange={(e) => choose(Number(e.target.value))}
            >
              {scenes.map((s, i) => (
                <option key={s.name} value={i}>
                  {s.name}
                </option>
              ))}
            </select>
          </label>
          <h3>{scene.goal}</h3>
          <div role="status" ref={feedback} tabIndex={-1}>
            <strong>Partner</strong> · {turn.reply || scene.opening}
            {turn.known.length > 0 && (
              <p>
                {turn.complete ? "Both details matched" : "I heard"} ·{" "}
                {turn.known.map((i) => scene.details[i][1]).join(" + ")}
              </p>
            )}
          </div>
          <button onClick={() => choose(index)}>Start over</button>
          {turn.complete ? (
            <button onClick={() => choose((index + 1) % scenes.length)}>
              Next situation
            </button>
          ) : (
            <button aria-pressed={mic} onClick={() => setMic(!mic)}>
              {mic ? "Close recording" : "Use microphone"}
            </button>
          )}
          {mic && <SpeechLab answer={send} />}
          <p>
            English practice only. Simple word rules can misunderstand you. No
            score is saved.
          </p>
        </div>
      )}
      <iframe
        title="Communication board"
        ref={frame}
        src="/connect.html"
        onLoad={(e) => setDoc(e.currentTarget.contentDocument)}
      />
      <a href="/connect.html" download="lingua-connect.html">
        Download offline board
      </a>
      <p>
        Open the downloaded HTML file in your browser without Wi-Fi. It starts
        with the standard tiles. Local voices depend on your device.
      </p>
    </section>
  );
}
