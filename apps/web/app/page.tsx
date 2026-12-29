"use client";
import { useEffect, useState } from "react";
import {
  AudioLines,
  House,
  LayoutGrid,
  MessageCircle,
  ChartNoAxesColumn,
  FlaskConical,
  BookOpen,
  GraduationCap,
  Settings2,
  ArrowRight,
  ArrowUpRight,
  Check,
  SlidersHorizontal,
  Languages,
} from "lucide-react";
import examples from "../../../data/synthetic/response-cases.json";
import Connect from "./connect";
import Knowledge from "./knowledge";
import LanguageLab from "./language-lab";
import { languages, type Locale } from "./languages";
import SpeechLab from "./speech-lab";
import { Practice, Report, NextPlan, pool } from "./practice";
import { restore, goals, type Journal } from "./coach";
const coachKey = "lingua.coach.v1";
function forgetCoach() {
  try {
    sessionStorage.removeItem(coachKey);
  } catch {}
}
import type { Observation } from "./exercises";

const pages = [
  "Home",
  "Dashboard",
  "Practice",
  "Analytics",
  "AAC",
  "Research Lab",
  "Knowledge",
  "Academy",
  "Settings",
  "Onboarding",
  "Languages",
];
const icons = [
  House,
  LayoutGrid,
  MessageCircle,
  ChartNoAxesColumn,
  AudioLines,
  FlaskConical,
  BookOpen,
  GraduationCap,
  Settings2,
  SlidersHorizontal,
  Languages,
];
const defaults = {
  language: "en-SG" as Locale,
  mode: "text",
  contrast: false,
  large: false,
  onboarded: false,
};
async function request(path: string, method = "POST", body?: unknown) {
  const res = await fetch("/api/" + path, {
    method,
    headers: { "Content-Type": "application/json", "X-Lingua": "demo" },
    body: JSON.stringify(body),
  });
  if (!res.ok)
    throw Error(
      res.status === 409
        ? "That username is taken. Choose another."
        : res.status === 401 && path === "account/login"
          ? "Check your username and password."
          : res.status === 422
            ? "Check the required fields and try again."
            : "Session unavailable. Reload and try again.",
    );
  return res.json();
}
export default function Studio() {
  const [journal, setJournal] = useState<Journal>({ history: [] });
  const [scope, setScope] = useState("");
  const [storageMessage, setStorageMessage] = useState("");
  function saveJournal(j: Journal) {
    setJournal(j);
    if (!scope) return;
    try {
      sessionStorage.setItem(
        coachKey,
        JSON.stringify({ scope, journal: j }, (key, value) =>
          key === "task" ? { id: value.id } : value,
        ),
      );
    } catch {
      setStorageMessage(
        "Storage unavailable. Progress lasts until you reload.",
      );
    }
  }
  const [last, setLast] = useState<Observation[]>([]);
  const [page, setPage] = useState(0),
    [prefs, setPrefs] = useState(defaults),
    [draft, setDraft] = useState(defaults);
  const [ready, setReady] = useState(false),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const [username, setUsername] = useState(""),
    [register, setRegister] = useState(false);
  useEffect(() => {
    document.title = pages[page] + " · LINGUA";
  }, [page]);
  const [history, setHistory] = useState<string[]>([]),
    [message, setMessage] = useState(""),
    [result, setResult] = useState("");
  useEffect(() => {
    let active = true;
    function navigate(event?: Event) {
      setPage(
        Math.max(
          0,
          pages.findIndex(
            (p) => p.toLowerCase().replace(" ", "-") === location.hash.slice(1),
          ),
        ),
      );
      setResult("");
      if (event) document.querySelector("main")?.focus();
    }
    navigate();
    const timer = setTimeout(
      () =>
        request("session")
          .then(async (p) => {
            const user = await request("account", "GET");
            if (active) {
              setUsername(user.username || "");
              setScope(user.practice_scope || "");
              try {
                const data = JSON.parse(
                  sessionStorage.getItem(coachKey) || "null",
                );
                if (
                  data &&
                  user.practice_scope &&
                  data.scope === user.practice_scope
                )
                  setJournal(restore(JSON.stringify(data.journal), pool));
                else if (data) forgetCoach();
              } catch {
                forgetCoach();
                setStorageMessage(
                  "Could not restore this tab’s progress. You can start a fresh round.",
                );
              }
              setPrefs(p);
              setDraft(p);
              setReady(true);
            }
          })
          .catch(() => {
            setError("Settings are unavailable. The AAC board still works.");
            setStorageMessage(
              "Offline practice lasts until you reload. Speech recognition needs the local server.",
            );
            setReady(true);
          }),
      0,
    );
    window.addEventListener("hashchange", navigate);
    return () => {
      active = false;
      clearTimeout(timer);
      window.removeEventListener("hashchange", navigate);
    };
  }, []);
  async function run(fn: () => Promise<void>) {
    setBusy(true);
    setError("");
    try {
      await fn();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Try again.");
    } finally {
      setBusy(false);
    }
  }
  function save() {
    run(async () => {
      const saved = await request("preferences", "PUT", {
        ...draft,
        onboarded: true,
      });
      setPrefs(saved);
      setDraft(saved);
      location.hash = "dashboard";
    });
  }
  function check(i: number) {
    run(async () => {
      const data = await request("eligibility", "POST", examples[i].response);
      const label =
        data.status === "uncertain"
          ? "Ask for confirmation"
          : data.status === "not_evaluated"
            ? "Leave ungraded"
            : "Ready for evaluation";
      setHistory((h) => [label, ...h]);
      setResult(label);
    });
  }
  const view = page === 8 || page === 9 ? draft : prefs;
  return (
    <div
      className={
        "shell " +
        (view.large ? "large " : "") +
        (view.contrast ? "contrast" : "")
      }
    >
      <a
        className="skip"
        href="#content"
        onClick={(e) => {
          e.preventDefault();
          document.querySelector("main")?.focus();
        }}
      >
        Skip to content
      </a>
      <aside>
        <a className="brand" href="#home">
          <AudioLines />
          LINGUA
        </a>
        <nav aria-label="Main">
          {pages.map((name, i) => {
            if (name === "Onboarding") return null;
            const Icon = icons[i];
            return (
              <a
                key={name}
                aria-current={i === page ? "page" : undefined}
                href={"#" + name.toLowerCase().replace(" ", "-")}
              >
                <Icon />
                {name}
              </a>
            );
          })}
        </nav>
        <small>
          Independent research
          <br />
          Synthetic demo
        </small>
      </aside>
      <main id="content" tabIndex={-1}>
        <header>
          <span>Communication studio</span>
          <a href="#settings">
            <Settings2 /> {username || "Preferences"}
          </a>
        </header>
        {error && (
          <p role="alert">
            {error} <button onClick={() => location.reload()}>Reload</button>
          </p>
        )}
        {page === 0 ? (
          <>
            <section className="hero">
              <div>
                <b>LINGUA / RESEARCH PREVIEW</b>
                <h1>
                  Many ways to
                  <br />
                  <em>communicate.</em>
                </h1>
                <p>
                  Explore how words, choices and symbols can help a message come
                  through.
                </p>
                <a
                  className="button"
                  href={prefs.onboarded ? "#dashboard" : "#onboarding"}
                >
                  {prefs.onboarded ? "Open dashboard" : "Get started"}{" "}
                  <ArrowRight />
                </a>
              </div>
              <svg viewBox="0 0 340 320" aria-hidden="true">
                <circle cx="170" cy="160" r="144" fill="#bedfd1" />
                <path
                  fill="#186053"
                  d="M40 124a103 88 0 1 1 50 75l-56 18 19-51Z"
                />
                <path
                  fill="#ffba80"
                  d="M301 205a86 74 0 1 0-40 63l47 17-16-44Z"
                />
                {[22, 42, 72, 46, 26].map((h, i) => (
                  <rect
                    key={i}
                    x={88 + i * 21}
                    y={119 - h / 2}
                    width="11"
                    height={h}
                    rx="6"
                    fill="#fff7df"
                  />
                ))}
                {[185, 215, 245].map((x) => (
                  <circle key={x} cx={x} cy="207" r="8" fill="#593823" />
                ))}
              </svg>
            </section>
            <h2>Explore the studio</h2>
            <div className="cards">
              {[2, 4, 7].map((i, j) => {
                const Icon = icons[i];
                return (
                  <a key={i} href={"#" + pages[i].toLowerCase()}>
                    <Icon />
                    <ArrowUpRight />
                    <h3>
                      {
                        [
                          "Try a response",
                          "Build a message",
                          "Learn the basics",
                        ][j]
                      }
                    </h3>
                    {
                      [
                        "See when to ask for clarification.",
                        "Choose words on a communication board.",
                        "Discover how speech and language differ.",
                      ][j]
                    }
                  </a>
                );
              })}
            </div>
          </>
        ) : (
          <article>
            <h1>{pages[page]}</h1>
            {page === 1 && (
              <>
                <p>
                  Your preferred response is{" "}
                  {prefs.mode === "text" ? "typing" : "selecting an option"}.
                  Explore a fictional example at your own pace.
                </p>
                <a className="button" href="#practice">
                  {journal.active ? "Return to practice" : "Start practice"}{" "}
                  <ArrowRight />
                </a>
                {journal.active ? (
                  <p>
                    Coach · {goals[journal.active.goal]} ·{" "}
                    {journal.active.rows.length} of 4 complete
                  </p>
                ) : (
                  journal.history[0] && <NextPlan round={journal.history[0]} />
                )}
                <h2>Recent checks</h2>
                {history.length
                  ? history.slice(0, 5).map((s, i) => <p key={i}>{s}</p>)
                  : "No checks yet in this tab."}
              </>
            )}
            {page === 2 && (
              <p>
                <a href="#languages">Try English and Mandarin practice</a>
              </p>
            )}
            {page === 2 && storageMessage && (
              <p role="status">{storageMessage}</p>
            )}
            {page === 2 &&
              (ready ? (
                <Practice
                  preferred={prefs.mode}
                  complete={setLast}
                  journal={journal}
                  save={saveJournal}
                />
              ) : (
                <p role="status">Preparing practice…</p>
              ))}
            {page === 5 && (
              <>
                <p>
                  <a href="#languages">
                    Compare English, Mandarin and mixed responses
                  </a>
                </p>
                <SpeechLab />
                <h2>Fictional response checks</h2>
                <p>
                  Run a sample through the API. Each case checks how the
                  software handles uncertainty.
                </p>
                {examples
                  .map((_, i) => i)
                  .map((i) => (
                    <button key={i} disabled={busy} onClick={() => check(i)}>
                      {
                        [
                          "Typed “cup”",
                          "Unclear speech “cap”",
                          "Recognition failed",
                          "Confirmed “cup”",
                          "Selected cup",
                          "Skip",
                          "Blank response",
                        ][i]
                      }
                    </button>
                  ))}
                <p role="status">
                  <strong>{result}</strong>
                </p>
                <a href="#analytics">View session counts</a>
              </>
            )}
            {page === 3 && (
              <>
                {(journal.active || journal.history.length > 0) && (
                  <section>
                    <h2>Coach progress</h2>
                    {journal.active && (
                      <a href="#practice">
                        Resume {goals[journal.active.goal]} ·{" "}
                        {journal.active.rows.length} of 4 complete
                      </a>
                    )}
                    {journal.history.map((r, i) => (
                      <details className="note" key={i}>
                        <summary>
                          {i === 0 ? "Latest round" : i + " round(s) earlier"} ·{" "}
                          {goals[r.goal]}
                        </summary>
                        <Report rows={r.rows} coach />
                        {i === 0 && <NextPlan round={r} />}
                      </details>
                    ))}
                    <button
                      onClick={() => {
                        if (
                          confirm(
                            "Clear this tab’s coach progress and any unfinished round?",
                          )
                        ) {
                          forgetCoach();
                          setJournal({ history: [] });
                        }
                      }}
                    >
                      Clear coach progress
                    </button>
                  </section>
                )}
                <h2>Fixed practice</h2>
                {last.length > 0 ? (
                  <Report rows={last} />
                ) : (
                  <p>Finish a practice session to see its summary here.</p>
                )}
                <h2>Research Lab</h2>
                <p>
                  Fictional checks in this tab. Refreshing clears these counts.
                </p>
                {[
                  "Ready for evaluation",
                  "Ask for confirmation",
                  "Leave ungraded",
                ].map((s) => (
                  <h3 key={s}>
                    {s} · {history.filter((x) => x === s).length}
                  </h3>
                ))}
              </>
            )}
            {page === 4 && (
              <Connect
                large={prefs.large}
                contrast={prefs.contrast}
                message={message}
                setMessage={setMessage}
              />
            )}
            {page === 6 && <Knowledge />}
            {page === 10 &&
              (ready ? (
                <LanguageLab initial={prefs.language} />
              ) : (
                <p role="status">Preparing languages…</p>
              ))}
            {page === 7 && (
              <>
                <p>
                  Speech is how we produce spoken sounds. Language lets us
                  express and understand ideas. A person can communicate a
                  request by pointing to a picture of water.
                </p>
                <details>
                  <summary>Did the person need to speak?</summary>
                  <p>
                    No. The picture carried the message. Try building one on the{" "}
                    <a href="#aac">AAC board</a>.
                  </p>
                </details>
              </>
            )}
            {(page === 8 || page === 9) && (
              <>
                <fieldset disabled={!ready || busy}>
                  <legend>Starting prompts in Languages</legend>
                  {Object.values(languages).map((p) => (
                    <label key={p.locale}>
                      <input
                        type="radio"
                        name="language"
                        checked={draft.language === p.locale}
                        onChange={() =>
                          setDraft({ ...draft, language: p.locale })
                        }
                      />
                      {p.name}
                    </label>
                  ))}
                </fieldset>
                <p>
                  Coach and the main studio use English. You can switch prompts
                  during bilingual practice.
                </p>
                <fieldset disabled={!ready || busy}>
                  <legend>Preferred response</legend>
                  {["text", "selection"].map((m) => (
                    <label key={m}>
                      <input
                        type="radio"
                        name="mode"
                        checked={draft.mode === m}
                        onChange={() => setDraft({ ...draft, mode: m })}
                      />
                      {m === "text" ? "Type words" : "Select options"}
                    </label>
                  ))}
                </fieldset>
                {(["large", "contrast"] as const).map((k) => (
                  <label key={k}>
                    <input
                      type="checkbox"
                        disabled={!ready || busy}
                      checked={draft[k]}
                      onChange={() => setDraft({ ...draft, [k]: !draft[k] })}
                    />
                    {k === "large" ? "Larger text" : "High contrast"}
                  </label>
                ))}
                <p>
                  {username
                    ? "Your account keeps saved preferences until you delete it."
                    : "Guest preferences last seven days. You can create a local account in Settings."}{" "}
                  No microphone access is needed.
                </p>
                <button
                  className="button"
                  disabled={!ready || busy}
                  onClick={save}
                >
                  <Check /> Save preferences
                </button>
                {page === 8 && ready && (
                  <section className="account">
                    <h2>
                      {username ? "Signed in as " + username : "Local account"}
                    </h2>
                    {!username && (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          const data = Object.fromEntries(
                            new FormData(e.currentTarget),
                          );
                          run(async () => {
                            await request(
                              register ? "account/register" : "account/login",
                              "POST",
                              data,
                            );
                            forgetCoach();
                            location.reload();
                          });
                        }}
                      >
                        <p>
                          {register
                            ? "Keep your saved guest preferences. Choose a fictional username and a unique demo password."
                            : "Sign in to restore your preferences on this server. This replaces the guest session."}
                        </p>
                        <label>
                          Username{" "}
                          <input
                            required
                            name="username"
                            autoComplete="username"
                            pattern={String.raw`[a-zA-Z0-9_\-]{3,32}`}
                            aria-describedby="userhelp"
                          />
                        </label>
                        <small id="userhelp">
                          Use 3–32 letters, digits, underscores or hyphens.
                        </small>
                        <label>
                          Password{" "}
                          <input
                            required
                            type="password"
                            name="password"
                            autoComplete={
                              register ? "new-password" : "current-password"
                            }
                            minLength={12}
                            maxLength={128}
                            aria-describedby="passhelp"
                          />
                        </label>
                        <small id="passhelp">
                          Use 12–128 characters. Password recovery is
                          unavailable.
                        </small>
                        <div>
                          <button className="button" disabled={busy}>
                            {register ? "Create account" : "Sign in"}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setRegister(!register);
                              setError("");
                            }}
                          >
                            {register ? "Use existing account" : "New account"}
                          </button>
                        </div>
                      </form>
                    )}
                    <button
                      disabled={busy}
                      onClick={() =>
                        run(async () => {
                          await request("session", "DELETE");
                          forgetCoach();
                          location.replace("/");
                        })
                      }
                    >
                      {username ? "Sign out" : "Delete guest session"}
                    </button>
                    {username && (
                      <button
                        disabled={busy}
                        onClick={() => {
                          if (
                            confirm(
                              "Delete this account and all its saved preferences permanently?",
                            )
                          )
                            run(async () => {
                              await request("account", "DELETE");
                              forgetCoach();
                              location.replace("/");
                            });
                        }}
                      >
                        Delete account
                      </button>
                    )}
                  </section>
                )}
              </>
            )}
          </article>
        )}
        <footer>
          Research and education only. Use fictional examples. LINGUA offers no
          diagnosis or treatment.
        </footer>
      </main>
    </div>
  );
}
