"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Lightbulb, Pause, Play } from "lucide-react";
import SpeechLab from "./speech-lab";
import { evaluate, plans, profile, select } from "./exercises";
import type { Exercise, Mode, Observation, Outcome } from "./exercises";

const titles = {
  baseline: "First check-in",
  words: "Finding words",
  understanding: "Understanding messages",
  all: "Full practice",
};
const feedback: Record<Outcome, string> = {
  Matched: "That matches the example.",
  Alternative: "That works too. Another way to say it is shown below.",
  Partial: "You included a related detail. Here is one possible answer.",
  Uncertain: "Left open. The software could not verify this response.",
  Skipped: "Skipped. You can move on.",
  "Different choice":
    "You chose a different option. Here is the example for comparison.",
};
const pictures: Record<string, string> = {
  Apple: "🍎",
  Banana: "🍌",
  Pear: "🍐",
};

export function Report({ rows }: { rows: Observation[] }) {
  const p = profile(rows);
  return (
    <section className="report">
      <h2>Session summary</h2>
      <p>
        These observations describe this round only. Choosing a word and
        recalling it are different tasks.
      </p>
      <dl>
        {Object.entries({
          "Matches without added help": p.independent,
          "Matches with support": p.supported,
          "Partial responses": p.partial,
          "Different choices": p.different,
          "Left uncertain": p.uncertain,
          Skipped: p.skipped,
        }).map(([name, n]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{n}</dd>
          </div>
        ))}
      </dl>
      <h3>Activity notes</h3>
      {rows.map((r) => (
        <div className="note" key={r.task.id}>
          <strong>
            {r.task.type} · {r.outcome}
          </strong>
          <div>
            {r.outcome === "Skipped"
              ? "No answer"
              : r.mode === "speech" && r.outcome === "Uncertain"
                ? "Speech review"
                : r.mode}{" "}
            · {r.hints} {r.hints === 1 ? "hint" : "hints"}
            {r.support.map((s) => " · " + s)}
          </div>
          <details>
            <summary>What this explored</summary>
            {r.task.rationale}
          </details>
        </div>
      ))}
      <p>
        No answers or audio are saved in your account. Refreshing clears this
        summary.
      </p>
    </section>
  );
}

function Activity({
  task,
  preferred,
  done,
  paused,
}: {
  task: Exercise;
  preferred: string;
  done: (row: Observation) => void;
  paused: boolean;
}) {
  const choose = task.method === "choose" || preferred === "selection";
  const [mode, setMode] = useState<Mode>(choose ? "selection" : "typed");
  const [value, setValue] = useState("");
  const [hints, setHints] = useState(0);
  const [read, setRead] = useState(false);
  const [heard, setHeard] = useState(false);
  const [failed, setFailed] = useState(false);
  const [choicesSeen, setChoicesSeen] = useState(choose);
  const [row, setRow] = useState<Observation | null>(null);
  const listening = task.id === "listen";
  const enabled = !listening || read || heard;
  function finish(answer: string, confirmed = true, skip = false) {
    const support = [];
    if (choicesSeen && (task.method !== "choose" || mode !== "selection"))
      support.push("Word options shown");
    if (read)
      support.push(listening ? "Written instruction" : "Picture description");
    if (heard && read) support.push("Audio also played");
    setRow({
      task,
      mode,
      hints,
      support,
      outcome: evaluate(task, { mode, value: answer, confirmed, skip }),
    });
  }
  if (paused)
    return (
      <p>
        Your place is saved in this tab. Any recording in progress has been
        discarded.
      </p>
    );
  if (row)
    return (
      <div>
        <div role="status">
          <h3>{feedback[row.outcome]}</h3>
          {row.outcome !== "Skipped" && (
            <p>
              Example · <strong>{task.answer}</strong>
            </p>
          )}
        </div>
        <p>{task.rationale}</p>
        <button className="button" autoFocus onClick={() => done(row)}>
          Continue <ArrowRight />
        </button>
      </div>
    );
  return (
    <>
      {task.picture && (
        <div className="stimulus" aria-hidden="true">
          {task.picture}
        </div>
      )}
      {task.passage && !listening && <blockquote>{task.passage}</blockquote>}
      <h3>{task.prompt}</h3>
      {listening && (
        <>
          {!failed && (
            <audio
              controls
              preload="none"
              src="/direction.wav"
              aria-label="Spoken instruction"
              onEnded={() => setHeard(true)}
              onError={() => setFailed(true)}
            />
          )}
          {failed && (
            <p role="alert">Audio unavailable. Read the instruction or skip.</p>
          )}
          {!enabled && (
            <p>
              Listen to the end or show the written version to unlock answers.
            </p>
          )}
        </>
      )}
      {(task.picture || listening) &&
        (read ? (
          <p>{task.description || task.passage}</p>
        ) : (
          <button onClick={() => setRead(true)}>
            {listening ? "Read the instruction" : "Describe the picture"}
          </button>
        ))}
      {enabled && (
        <>
          <div className="ways" role="group" aria-label="Answer method">
            {(["typed", "speech", "selection"] as Mode[]).map((m) => (
              <button
                key={m}
                aria-pressed={mode === m}
                onClick={() => {
                  setMode(m);
                  if (m === "selection") setChoicesSeen(true);
                }}
              >
                {{ typed: "Type", speech: "Speak", selection: "Choose" }[m]}
              </button>
            ))}
          </div>
          {mode === "typed" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (value.trim()) finish(value);
              }}
            >
              <label htmlFor="answer">Your answer</label>
              <input
                id="answer"
                autoComplete="off"
                maxLength={300}
                value={value}
                onChange={(e) => setValue(e.target.value)}
              />
              <button className="button" disabled={!value.trim()}>
                Check answer
              </button>
            </form>
          )}
          {mode === "selection" && (
            <div className={task.id === "fruit" ? "options pics" : "options"}>
              {task.choices.map((c) => (
                <button key={c} aria-label={c} onClick={() => finish(c)}>
                  {task.id === "fruit" ? pictures[c] : c}
                </button>
              ))}
            </div>
          )}
          {mode === "speech" && <SpeechLab answer={finish} />}
          <div aria-live="polite">
            {task.cues.slice(0, hints).map((h) => (
              <p className="hint" key={h}>
                {h}
              </p>
            ))}
          </div>
          {hints < task.cues.length && (
            <button onClick={() => setHints(hints + 1)}>
              <Lightbulb /> {hints ? "Another hint" : "Show hint"}
            </button>
          )}
        </>
      )}
      <button onClick={() => finish("", false, true)}>Skip</button>
    </>
  );
}

export function Practice({
  preferred,
  complete,
}: {
  preferred: string;
  complete: (rows: Observation[]) => void;
}) {
  const [plan, setPlan] = useState<keyof typeof plans>("baseline");
  const [running, setRunning] = useState(false);
  const [paused, setPaused] = useState(false);
  const [rows, setRows] = useState<Observation[]>([]);
  const heading = useRef<HTMLHeadingElement>(null);
  const tasks = select(plan),
    task = tasks[rows.length];
  useEffect(() => {
    if (running) heading.current?.focus();
  }, [rows, running, paused]);
  if (!running)
    return (
      <section className="round">
        <h2>Choose a session</h2>
        <p>
          Take your time. Type, speak or choose an answer. You can ask for
          hints, pause or skip.
        </p>
        <fieldset>
          <legend>Practice goal</legend>
          {Object.entries(titles).map(([k, title]) => (
            <label key={k}>
              <input
                type="radio"
                name="plan"
                checked={k === plan}
                onChange={() => setPlan(k as keyof typeof plans)}
              />
              {title} · {plans[k].length} activities
            </label>
          ))}
        </fieldset>
        <p>{tasks.map((t) => t.type).join(" · ")}</p>
        <button className="button" onClick={() => setRunning(true)}>
          Start session <ArrowRight />
        </button>
        <p>
          For the recording and text tools, open the{" "}
          <a href="#research-lab">Research Lab</a>.
        </p>
      </section>
    );
  if (!task)
    return (
      <>
        <div tabIndex={-1} ref={heading}>
          Round complete
        </div>
        <Report rows={rows} />
        <button
          className="button"
          onClick={() => {
            setRunning(false);
            setRows([]);
          }}
        >
          Choose another session
        </button>
      </>
    );
  return (
    <section className="round">
      <div className="progress">
        <span>
          Activity {rows.length + 1} of {tasks.length}
        </span>
        <progress
          aria-label="Activities completed"
          value={rows.length}
          max={tasks.length}
        />
      </div>
      <h2 tabIndex={-1} ref={heading}>
        {paused ? "Take a break" : task.type}
      </h2>
      <Activity
        key={task.id}
        task={task}
        preferred={preferred}
        paused={paused}
        done={(row) => {
          const updated = [...rows, row];
          setRows(updated);
          if (updated.length === tasks.length) complete(updated);
        }}
      />
      <div className="controls">
        <button onClick={() => setPaused(!paused)}>
          {paused ? (
            <>
              <Play /> Resume
            </>
          ) : (
            <>
              <Pause /> Pause
            </>
          )}
        </button>
        <button
          onClick={() => {
            if (confirm("End this round and discard its progress?")) {
              setRunning(false);
              setPaused(false);
              setRows([]);
            }
          }}
        >
          End round
        </button>
      </div>
      <small>
        Stay on Practice to keep this round. Leaving discards unfinished
        activities.
      </small>
    </section>
  );
}
