import { useState } from "react";
import {
  phrase,
  listeners,
  compareListener,
  attempts,
  compareAttempts,
  describeTrack,
  events,
  tags,
  summariseTags,
  type Tag,
  type Track,
} from "./speech-observations";

export function Listener() {
  const [choice, pick] = useState(1);
  const { aligned, matched, unclear } = compareListener(listeners[choice]);
  return (
    <section className="experiment">
      <h3>One phrase, three listeners</h3>
      <p>
        Imagine three people heard the same fictional recording. Switch
        listeners to compare what each wrote down.
      </p>
      <div className="ways">
        {listeners.map((_, i) => (
          <button key={i} aria-pressed={choice === i} onClick={() => pick(i)}>
            Listener {i + 1}
          </button>
        ))}
      </div>
      <p>Intended phrase · {phrase.join(" ")}</p>
      <div role="status">
        <div className="units">
          {aligned.map((a, i) => (
            <span key={i}>
              <strong>{a.heard ?? "?"}</strong>
              {a.same ? "Same" : a.heard ? "Different" : "Unclear"}
            </span>
          ))}
        </div>
        <p>
          {matched} of {phrase.length} words matched · {unclear} unclear
        </p>
      </div>
      <p>
        This simple comparison uses words in fixed positions. Listener
        familiarity and background noise could change the result even with
        identical speech.
      </p>
    </section>
  );
}

export function Planning() {
  const [many, setMany] = useState(false);
  const rows = attempts.slice(0, many ? 4 : 2);
  const counts = compareAttempts(rows);
  return (
    <section className="experiment">
      <h3>Repeated attempts at “banana”</h3>
      <p>
        Here are simplified syllable labels a listener wrote down. Compare the
        same position across attempts.
      </p>
      <div className="ways">
        {[2, 4].map((n) => (
          <button
            key={n}
            aria-pressed={rows.length === n}
            onClick={() => setMany(n === 4)}
          >
            {n} attempts
          </button>
        ))}
      </div>
      <table>
        <caption>Fictional syllable notes</caption>
        <thead>
          <tr>
            <th scope="col">Try</th>
            {counts.map((_, i) => (
              <th scope="col" key={i}>
                {i + 1}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              <th scope="row">{i + 1}</th>
              {row.map((s, j) => (
                <td key={j}>{s}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p role="status">
        Positions with different labels ·{" "}
        {counts.flatMap((n, i) => (n > 1 ? [i + 1] : [])).join(", ") || "None"}
      </p>
      <p>
        Variation can come from the task, the speaker or the listener. These
        notes cannot show how someone planned the movement.
      </p>
    </section>
  );
}

export function TrackSummary({ track }: { track: Track }) {
  const { range, count, gapCount, gapSeconds } = describeTrack(track);
  return (
    <div>
      <p>
        {range
          ? "Estimated frequency range · " +
            range[0] +
            " to " +
            range[1] +
            " Hz"
          : "Too few pitch estimates for a range"}{" "}
        · {count} estimates
      </p>
      <p>
        Quiet intervals · {gapCount} totalling {gapSeconds.toFixed(2)} s
      </p>
      <p>
        Pitch tracking can miss sounds or include noise. Quiet time alone cannot
        identify a stutter or a voice condition.
      </p>
    </div>
  );
}

export function Voice() {
  const [choice, setChoice] = useState(0);
  const values = [
    [145, 150, 155, 150, 145, 140],
    [130, 140, 160, 180, 200, 215],
    [140, 0, 0, 0, 0, 0],
  ][choice];
  const track = {
    pitch: values.flatMap((hz, i) => (hz ? [{ time: i / 5, hz }] : [])),
    gaps: [],
  };
  return (
    <section className="experiment">
      <h3>Explore a pitch trace</h3>
      <p>
        Each dot is a made-up frequency estimate. Higher dots mean more cycles
        per second. Read left to right over one second.
      </p>
      <div className="ways">
        {["Small change", "Rising", "Missing data"].map((s, i) => (
          <button
            key={s}
            aria-pressed={i === choice}
            onClick={() => setChoice(i)}
          >
            {s}
          </button>
        ))}
      </div>
      <svg
        viewBox="0 0 320 135"
        role="img"
        aria-label={
          "Pitch samples in hertz, " +
          values.map((v) => v || "missing").join(", ")
        }
      >
        {[100, 150, 200].map((n) => (
          <g key={n}>
            <text x="2" y={220 - n + 5} fill="currentColor">
              {n}
            </text>
            <path
              d={"M40 " + (220 - n) + "h275"}
              stroke="currentColor"
              opacity=".35"
            />
          </g>
        ))}
        {track.pitch.map((p) => (
          <circle
            key={p.time}
            cx={48 + p.time * 258}
            cy={220 - p.hz}
            r="5"
            fill="currentColor"
          />
        ))}
      </svg>
      <div role="status">
        <TrackSummary track={track} />
      </div>
      <p>
        Missing dots mean no estimate was supplied. This example contains no
        measured silence.
      </p>
    </section>
  );
}

export function Fluency() {
  const [labels, setLabels] = useState<Tag[]>(() =>
    events.map(() => "Unmarked"),
  );
  return (
    <section className="experiment">
      <h3>Annotate a fictional timeline</h3>
      <p>
        Mark the second “I” as a repeated word and the quiet part as a quiet
        interval. You can also leave a label uncertain.
      </p>
      {events.map((event, i) => (
        <label key={i}>
          {i + 1} · {event.text} ({event.seconds} s)
          <select
            value={labels[i]}
            onChange={(e) =>
              setLabels(
                labels.map((t, j) => (i === j ? (e.target.value as Tag) : t)),
              )
            }
          >
            {tags.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
      ))}
      <div role="status">
        {summariseTags(labels).map((t) => (
          <div key={t.tag}>
            {t.tag} · {t.count}
          </div>
        ))}
      </div>
      <button onClick={() => setLabels(events.map(() => "Unmarked"))}>
        Clear labels
      </button>
      <p>
        These are your annotations. “I, I” could be a restart. The silence could
        be thinking time. Ask how speaking felt and whether the person got to
        say what they wanted.
      </p>
    </section>
  );
}
