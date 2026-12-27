import type { Exercise, Observation, Mode } from "./exercises";

export const goals = {
  words: "Finding words",
  meaning: "Understanding messages",
};
export type Goal = keyof typeof goals;
export const lengthOfRound = 4;
export type Start = { goal: Goal; level: 1 | 2; offset: number };
export type Step = {
  mode: Mode;
  hints: number;
  read: boolean;
  heard: boolean;
  choicesSeen: boolean;
  row?: Observation;
};
export type Round = Start & { rows: Observation[]; step?: Step };
export type Journal = { active?: Round; history: Round[] };

const locations = [
  ["Lin", "bread", "bakery", "park", "school"],
  ["Sam", "rice", "market", "station", "bank"],
  ["Mei", "tea", "café", "museum", "shop"],
  ["Raj", "flowers", "shop", "garden", "market"],
];
export function makePool(library: Exercise[]): Record<Goal, Exercise[]> {
  const item = (id: string) => library.find((t) => t.id === id)!;
  const simple = (
    id: string,
    prompt: string,
    answer: string,
    choices: string[],
    cues: string[],
    method: "name" | "choose",
  ): Exercise => ({
    ...item("pair"),
    id,
    prompt,
    answer,
    choices,
    cues,
    method,
    objective:
      method === "name" ? "Retrieve a familiar word" : "Choose a related word",
    type: method === "name" ? "Word finding" : "Word associations",
    rationale:
      method === "name"
        ? "A description can bring the object's name to mind."
        : item("pair").rationale,
  });
  const requests = [
    ["coffee", "milk"],
    ["water", "ice"],
    ["tea", "milk"],
    ["coffee", "sugar"],
  ].map(([drink, extra], i): Exercise => ({
    ...item("order"),
    id: "request" + i,
    prompt: "Ask for " + drink + " without " + extra + ".",
    answer: drink + " without " + extra,
    partial: [drink, "no " + extra, "without " + extra],
    alternatives: [
      drink + " no " + extra,
      drink + " with no " + extra,
      drink + " without any " + extra,
      "no " + extra + " " + drink,
    ],
    choices: [
      drink + " without " + extra,
      drink + " with " + extra,
      "Just " + extra,
    ].sort(),
    cues: ["Start with the drink.", "Say what to leave out using “without”."],
  }));
  const stories = locations.map(
    ([person, food, first, last, other], i): Exercise => ({
      ...item("read"),
      id: "story" + i,
      passage:
        person +
        " buys " +
        food +
        " at the " +
        first +
        ". After that, " +
        person +
        " walks to the " +
        last +
        ".",
      prompt: "Where does " + person + " go after buying " + food + "?",
      answer: last,
      alternatives: ["to the " + last],
      choices: [last, first, other].sort(),
      cues: [
        "Look for the place visited second.",
        "Read the words after “walks to”.",
      ],
      rationale: "The second place depends on the sequence of events.",
    }),
  );
  return {
    words: [
      item("cup"),
      item("key"),
      item("sentence"),
      simple(
        "rain",
        "What do you hold above your head to stay dry in the rain?",
        "umbrella",
        ["Hat", "Umbrella", "Boots"],
        ["It opens above you.", "It starts with “um”."],
        "name",
      ),
      item("order"),
      ...requests,
    ],
    meaning: [
      item("fruit"),
      item("pair"),
      item("listen"),
      simple(
        "clock",
        "Which object tells you the time?",
        "clock",
        ["Clock", "Fork", "Comb"],
        ["Think of hours and minutes.", "It can have a face and two hands."],
        "choose",
      ),
      item("read"),
      ...stories,
    ],
  };
}

export function adapt(start: Start, rows: Observation[]) {
  let level = start.level,
    streak = 0,
    offer = false;
  let reason =
    level === 2
      ? "Continuing with a longer message."
      : "Start with one familiar detail.";
  for (const row of rows) {
    if (row.outcome === "Skipped" || row.outcome === "Uncertain") {
      reason = "No change in difficulty. This item was skipped or left open.";
      continue;
    }
    if (row.outcome === "Partial" || row.outcome === "Different choice") {
      level = 1;
      streak = 0;
      offer = true;
      reason = "Let’s try one detail. A hint is available if you want it.";
    } else if (row.hints || row.support.length) {
      streak = 0;
      offer = true;
      reason =
        "You used support. We’ll keep this level and offer another hint.";
    } else {
      streak++;
      offer = false;
      if (streak >= 2 && level === 1) {
        level = 2;
        reason = "Two matches without extra help. Let’s try a longer message.";
      } else
        reason = "Another example at this level will give you more practice.";
    }
  }
  return { level, reason, offer };
}
export function nextTask(round: Round, pool: ReturnType<typeof makePool>) {
  const { level } = adapt(round, round.rows);
  const candidates = pool[round.goal].filter((t) => t.difficulty === level);
  const start = round.offset % candidates.length;
  return [...candidates.slice(start), ...candidates.slice(0, start)].find(
    (t) => !round.rows.some((r) => r.task.id === t.id),
  )!;
}
export function recommend(round: Round): Start {
  return {
    goal: round.goal,
    level: adapt(round, round.rows).level,
    offset: (round.offset + 1) % 20,
  };
}

// Rebuild trusted exercises from the plan. Reject unexpected outcomes or stale checkpoints.
export function restore(
  raw: string | null,
  pool: ReturnType<typeof makePool>,
): Journal {
  if (!raw) return { history: [] };
  const data = JSON.parse(raw);
  const validMode = (m: unknown) =>
    ["typed", "speech", "selection"].includes(String(m)) &&
    typeof m === "string";
  function observation(row: Observation, task: Exercise) {
    if (
      row.task.id !== task.id ||
      !validMode(row.mode) ||
      ![
        "Matched",
        "Alternative",
        "Partial",
        "Uncertain",
        "Skipped",
        "Different choice",
      ].includes(row.outcome) ||
      !Number.isInteger(row.hints) ||
      row.hints < 0 ||
      row.hints > task.cues.length ||
      !Array.isArray(row.support) ||
      !row.support.every((s) => typeof s === "string")
    )
      throw Error();
    return { ...row, task };
  }
  function rebuild(r: Round, finished: boolean) {
    if (
      !Object.hasOwn(goals, r.goal) ||
      ![1, 2].includes(r.level) ||
      !Number.isInteger(r.offset) ||
      r.offset < 0 ||
      !Array.isArray(r.rows) ||
      (finished
        ? r.rows.length !== lengthOfRound
        : r.rows.length >= lengthOfRound)
    )
      throw Error();
    const result: Round = {
      goal: r.goal,
      level: r.level,
      offset: r.offset,
      rows: [],
    };
    for (const row of r.rows)
      result.rows.push(observation(row, nextTask(result, pool)));
    if (!finished && r.step) {
      const s = r.step,
        task = nextTask(result, pool);
      if (
        !validMode(s.mode) ||
        !Number.isInteger(s.hints) ||
        s.hints < 0 ||
        s.hints > task.cues.length ||
        ![s.read, s.heard, s.choicesSeen].every((x) => typeof x === "boolean")
      )
        throw Error();
      result.step = { ...s, row: s.row ? observation(s.row, task) : undefined };
    }
    return result;
  }
  if (!Array.isArray(data.history) || data.history.length > 5) throw Error();
  return {
    active: data.active ? rebuild(data.active, false) : undefined,
    history: data.history.map((r: Round) => rebuild(r, true)),
  };
}
