export type Exercise = {
  id: string;
  type: string;
  objective: string;
  language: string;
  difficulty: 1 | 2;
  prompt: string;
  picture?: string;
  description?: string;
  passage?: string;
  answer: string;
  alternatives: string[];
  partial: string[];
  cues: string[];
  choices: string[];
  method: "name" | "choose" | "request";
  rationale: string;
  accessibility: string;
};
const common = {
  language: "en-SG",
  difficulty: 1 as const,
  alternatives: [],
  partial: [],
  accessibility: "Type, speak or choose. Take a break whenever you want.",
};
export const library: Exercise[] = [
  {
    ...common,
    id: "cup",
    type: "Picture naming",
    objective: "Find the name of an object",
    picture: "☕",
    description: "A small handled vessel for a hot drink.",
    prompt: "What is this drink served in?",
    answer: "cup",
    alternatives: ["mug", "teacup", "tea cup", "coffee cup", "coffee mug"],
    partial: ["drink", "coffee", "tea", "something to drink from"],
    cues: [
      "Meaning hint · You drink from it.",
      "Sound hint · The target starts with /k/, like key.",
    ],
    choices: ["Plate", "Cup", "Fork"],
    method: "name",
    rationale:
      "Seeing an object and retrieving its name differs from recognising a written label.",
  },
  {
    ...common,
    id: "key",
    type: "Word finding",
    objective: "Retrieve a word from a description",
    prompt: "What do you turn in a lock to open a door?",
    answer: "key",
    alternatives: ["door key", "house key", "keys"],
    partial: ["lock", "door", "unlock"],
    cues: [
      "Meaning hint · It often hangs on a ring.",
      "Sound hint · It begins with /k/ and rhymes with tea.",
    ],
    choices: ["Bell", "Pen", "Key"],
    method: "name",
    rationale:
      "A meaning hint supplies a related idea. A sound hint supplies part of the word.",
  },
  {
    ...common,
    id: "fruit",
    type: "Word to picture",
    objective: "Match a written word to an image",
    prompt: "Which picture shows an apple?",
    answer: "apple",
    choices: ["Banana", "Pear", "Apple"],
    method: "choose",
    cues: ["Look for a round fruit.", "It is red in this picture."],
    rationale:
      "The prompt supplies the name. Selecting the image explores recognition.",
  },
  {
    ...common,
    id: "sentence",
    type: "Sentence completion",
    objective: "Use the sentence to find a word",
    prompt: "I brush my teeth with a ____.",
    answer: "toothbrush",
    alternatives: ["tooth brush", "brush", "electric toothbrush"],
    partial: ["paste", "toothpaste"],
    choices: ["Toothbrush", "Spoon", "Towel"],
    method: "name",
    cues: ["It has bristles.", "The word starts with tooth."],
    rationale: "Sentence context can help bring a word to mind.",
  },
  {
    ...common,
    id: "listen",
    type: "Listening",
    objective: "Pick out a direction",
    prompt: "Play the message. Which direction did you hear?",
    passage: "Go forward ten meters.",
    answer: "forward",
    alternatives: ["forwards", "ahead", "straight ahead"],
    choices: ["Left", "Forward", "Right"],
    method: "choose",
    cues: ["Listen for the word after go.", "It means straight ahead."],
    rationale:
      "A spoken instruction also draws on hearing and memory. Reading the transcript changes the task.",
  },
  {
    ...common,
    id: "read",
    type: "Reading",
    difficulty: 2,
    objective: "Find a detail in a short story",
    prompt: "Where will Mei meet her friend?",
    passage:
      "Mei buys bread at the market. Then she meets a friend at the library.",
    answer: "library",
    alternatives: ["at the library", "at a library"],
    choices: ["Market", "Library", "Station"],
    method: "choose",
    cues: ["Look at the second sentence.", "It is a place to borrow books."],
    rationale: "The reader needs to connect the meeting with the right place.",
  },
  {
    ...common,
    id: "pair",
    type: "Word associations",
    objective: "Connect objects by their use",
    prompt: "Which object goes with a toothbrush when you clean your teeth?",
    answer: "toothpaste",
    alternatives: ["tooth paste"],
    choices: ["Toothpaste", "Butter", "Soap"],
    method: "choose",
    cues: [
      "Think about your morning routine.",
      "It comes in a tube for brushing teeth.",
    ],
    rationale:
      "Choosing a related object explores connections between meanings.",
  },
  {
    ...common,
    id: "order",
    type: "Everyday request",
    difficulty: 2,
    objective: "Include a drink and a preference",
    prompt: "At a café, ask for tea without sugar.",
    answer: "tea without sugar",
    alternatives: [
      "tea no sugar",
      "unsweetened tea",
      "tea with no sugar",
      "sugar free tea",
      "tea without any sugar",
      "no sugar tea",
      "tea kosong",
    ],
    partial: ["tea", "no sugar", "without sugar", "unsweetened"],
    choices: ["Tea with sugar", "Coffee without sugar", "Tea without sugar"],
    method: "request",
    cues: ["Name the drink first.", "Add how you want it sweetened."],
    rationale:
      "Two details matter here. Only a listener can confirm that the order came across.",
  },
];
export const plans = {
  baseline: ["cup", "fruit", "read", "order"],
  words: ["cup", "key", "sentence", "pair"],
  understanding: ["fruit", "listen", "read", "pair"],
  all: library.map((t) => t.id),
};
export function select(plan: keyof typeof plans) {
  return plans[plan].map((id) => library.find((t) => t.id === id)!);
}
export type Mode = "typed" | "speech" | "selection";
export type Outcome =
  | "Matched"
  | "Alternative"
  | "Partial"
  | "Uncertain"
  | "Skipped"
  | "Different choice";
export type Attempt = {
  mode: Mode;
  value: string;
  confirmed?: boolean;
  skip?: boolean;
};
export function evaluate(task: Exercise, a: Attempt): Outcome {
  if (a.skip) return "Skipped";
  if (a.mode === "speech" && !a.confirmed) return "Uncertain";
  let s = a.value
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[.,!?;:–-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (task.method === "request")
    s = s
      .replace(
        /^(please |can i (have|get) |i would like |i['’]d like |could i have )/,
        "",
      )
      .replace(/ please$/, "");
  s = s.replace(/^(a|an|the) /, "");
  if (!s) return "Uncertain";
  if (s === task.answer) return "Matched";
  if (task.alternatives.includes(s)) return "Alternative";
  if (task.partial.includes(s)) return "Partial";
  if (a.mode === "selection" && task.choices.some((c) => c.toLowerCase() === s))
    return "Different choice";
  return "Uncertain";
}
export type Observation = {
  task: Exercise;
  outcome: Outcome;
  mode: Mode;
  hints: number;
  support: string[];
};
export function profile(rows: Observation[]) {
  const matched = rows.filter((r) =>
    ["Matched", "Alternative"].includes(r.outcome),
  );
  const supported = matched.filter((r) => r.hints || r.support.length);
  return {
    independent: matched.length - supported.length,
    supported: supported.length,
    partial: rows.filter((r) => r.outcome === "Partial").length,
    uncertain: rows.filter((r) => r.outcome === "Uncertain").length,
    skipped: rows.filter((r) => r.outcome === "Skipped").length,
    different: rows.filter((r) => r.outcome === "Different choice").length,
  };
}
