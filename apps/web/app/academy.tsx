import { useRef, useState } from "react";
import { ArrowRight, BookOpen, Check } from "lucide-react";
import { lessons } from "./lessons";
import { Listener, Planning, Voice, Fluency } from "./observations";

const activities = {
  listener: Listener,
  planning: Planning,
  voice: Voice,
  fluency: Fluency,
};

export default function Academy({
  index,
  choose,
  done,
  complete,
}: {
  index: number;
  choose: (n: number) => void;
  done: number[];
  complete: (items: number[]) => void;
}) {
  const [choice, setChoice] = useState<number | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const lesson = lessons[index];
  const Activity = activities[lesson.lab];
  const correct = choice === lesson.answer;
  function open(n: number) {
    setChoice(null);
    choose(n);
    requestAnimationFrame(() => heading.current?.focus());
  }
  function answer(i: number) {
    setChoice(i);
    if (i === lesson.answer && !done.includes(index))
      complete([...done, index]);
  }
  const pending = lessons.findIndex((_, i) => !done.includes(i));
  return (
    <section className="academy">
      <div className="controls">
        <label>
          Explore a lesson
          <select value={index} onChange={(e) => open(Number(e.target.value))}>
            {lessons.map((item, i) => (
              <option value={i} key={item.title}>
                {i + 1}. {item.title}
                {done.includes(i) ? " ✓" : ""}
              </option>
            ))}
          </select>
        </label>
        <div>
          <strong>
            {done.length} of {lessons.length} complete
          </strong>
          <br />
          <progress
            aria-label="Lessons completed"
            value={done.length}
            max={lessons.length}
          />
        </div>
      </div>
      <p>
        Fictional cases only. No recording or personal details needed. Progress
        lasts until you reload.
      </p>
      <div
        className="ways"
        role="group"
        aria-label="Jump to a speech experiment"
      >
        {lessons.map(
          (item, i) =>
            item.lab && (
              <button
                key={item.lab}
                aria-pressed={index === i}
                onClick={() => open(i)}
              >
                {item.title}
              </button>
            ),
        )}
      </div>
      <div className="round" key={index}>
        <small>
          LESSON {index + 1} / {lessons.length}
        </small>
        <h2 tabIndex={-1} ref={heading}>
          {lesson.title}
        </h2>
        <p>{lesson.idea}</p>
        <blockquote>{lesson.scene}</blockquote>
        {Activity && <Activity />}
        <fieldset>
          <legend>{lesson.question}</legend>
          {lesson.options.map((option, i) => (
            <label key={option}>
              <input
                type="radio"
                name="lesson-answer"
                checked={choice === i}
                onChange={() => answer(i)}
              />
              {option}
            </label>
          ))}
        </fieldset>
        <div role="status">
          {choice !== null && (
            <div className="feedback">
              <strong>
                {correct ? (
                  <>
                    <Check /> That fits the example.
                  </>
                ) : (
                  "Take another look."
                )}
              </strong>
              <p>{lesson.reason}</p>
              {!correct && "Try another choice when you’re ready."}
            </div>
          )}
        </div>
        <a href={lesson.source}>
          <BookOpen /> Read the source ↗
        </a>
      </div>
      <div className="controls">
        <button onClick={() => open(index - 1)} disabled={!index}>
          Previous lesson
        </button>
        {index < lessons.length - 1 ? (
          <button className="button" onClick={() => open(index + 1)}>
            Next lesson <ArrowRight />
          </button>
        ) : (
          pending !== -1 && (
            <button onClick={() => open(pending)}>
              Return to unfinished lesson
            </button>
          )
        )}
      </div>
      {pending === -1 && (
        <p role="status">
          You’ve completed all {lessons.length} lessons. Try explaining how
          planning a word differs from moving the muscles to say it.
        </p>
      )}
      <p>
        {index === 0 && <a href="#aac">Build a message with pictures ↗</a>}
        {(lesson.lab === "voice" || lesson.lab === "fluency") && (
          <a href="#research-lab">Explore pitch and timing in Research Lab ↗</a>
        )}
        {lesson.title === "Case review" && (
          <a href="#languages">Explore a bilingual reply ↗</a>
        )}
      </p>
      {done.length > 0 && (
        <button
          onClick={() => {
            complete([]);
            open(0);
          }}
        >
          Reset lesson progress
        </button>
      )}
    </section>
  );
}
