import { useState } from "react";
type Finding = {
  id: string;
  authors: string;
  date: string;
  design: string;
  population: string;
  intervention: string;
  limitation: string;
  measure: string;
  finding: string;
  citation: string;
  pmid: string;
  url: string;
};
type Evidence = {
  snapshot: string;
  results: Finding[];
  differences: { topic: string; label: string; ids: string[] }[];
};

export default function Knowledge() {
  const [query, setQuery] = useState("");
  const [data, setData] = useState<Evidence>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  async function lookup(value: string) {
    if (!value.trim() || busy) return;
    setQuery(value);
    setBusy(true);
    setData(undefined);
    setError(false);
    try {
      const response = await fetch("/api/evidence", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Lingua": "demo" },
        body: JSON.stringify({ query: value.trim() }),
      });
      if (!response.ok) throw Error();
      setData(await response.json());
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="evidence">
      <h2>Explore aphasia research</h2>
      <p>
        Search a small local collection about communication after stroke. These
        educational summaries cannot guide individual treatment. Leave personal
        details out.
      </p>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          lookup(query);
        }}
      >
        <label htmlFor="evidence-query">Research question or keywords</label>
        <div>
          <input
            type="search"
            id="evidence-query"
            maxLength={180}
            placeholder="Try word finding"
            disabled={busy}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setData(undefined);
              setError(false);
            }}
          />
          <button className="button" disabled={busy || !query.trim()}>
            Search evidence
          </button>
        </div>
      </form>
      {[
        "Word finding",
        "Everyday communication",
        "Reading and writing",
        "Big CACTUS",
      ].map((name) => (
        <button disabled={busy} key={name} onClick={() => lookup(name)}>
          {name}
        </button>
      ))}
      <p role="status">
        {busy
          ? "Searching local research…"
          : error
            ? "Research search is unavailable. Check the local API and try again."
            : data
              ? (data.results.length
                  ? data.results.length +
                    " matching " +
                    (data.results.length === 1 ? "finding" : "findings")
                  : "Insufficient evidence in this collection. Try a different topic or check the resources below.") +
                " · Snapshot " +
                data.snapshot
              : ""}
      </p>
      {data?.differences.map((d) => (
        <aside key={d.topic} className="hint">
          <strong>
            {d.label} · {d.topic}
          </strong>
          Compare the people, treatment, comparison group and test in each
          study. A difference between studies does not prove a contradiction.
        </aside>
      ))}
      {data?.results.map((r, i) => (
        <section className="finding" key={r.id}>
          <strong>
            {i + 1} · {r.authors} · {r.date.slice(0, 4)}
          </strong>
          <h3>{r.measure}</h3>
          <p>{r.finding}</p>
          <p>
            <strong>Keep in mind</strong> · {r.limitation}
          </p>
          <details>
            <summary>Study details and citation</summary>
            <dl>
              {[
                ["Design", r.design],
                ["Participants", r.population],
                ["Comparison", r.intervention],
                ["Citation", r.citation],
              ].map(([label, text]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </details>
          <a href={r.url}>View PubMed record {r.pmid} ↗</a>
        </section>
      ))}
      <h2>Professional resources</h2>
      <a href="https://www.asha.org/practice-portal/clinical-topics/aphasia/">
        Understanding aphasia ↗
      </a>
      <p>
        <a href="https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/">
          Communication alternatives ↗
        </a>
      </p>
    </section>
  );
}
