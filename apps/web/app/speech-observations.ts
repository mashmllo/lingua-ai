// Descriptive teaching examples only. Labels are supplied by a listener, never inferred from text.
export const phrase = ["Please", "bring", "my", "blue", "bag"];
export const listeners = [
  ["Please", "bring", "my", "blue", "bag"],
  ["Please", "bring", "the", "blue", "back"],
  ["Please", "bring", null, "blue", "bag"],
];

export function compareListener(heard: (string | null)[]) {
  if (heard.length !== phrase.length)
    throw Error("Expected one listener label per word");
  const aligned = phrase.map((target, i) => ({
    target,
    heard: heard[i],
    same: heard[i]?.toLowerCase() === target.toLowerCase(),
  }));
  return {
    aligned,
    matched: aligned.filter((w) => w.same).length,
    unclear: aligned.filter((w) => w.heard === null).length,
  };
}

export const attempts = [
  ["ba", "na", "na"],
  ["ba", "da", "na"],
  ["ba", "na", "na"],
  ["ba", "na", "ma"],
];
export function compareAttempts(rows: string[][]) {
  if (
    rows.length < 2 ||
    rows.some((r) => !r.length || r.length !== rows[0].length)
  )
    return null;
  return rows[0].map((_, i) => new Set(rows.map((row) => row[i])).size);
}

export type Track = {
  pitch: { time: number; hz: number }[];
  gaps: { start: number; end: number }[];
};
export function describeTrack(track: Track) {
  const hz = track.pitch
    .map((p) => p.hz)
    .filter((x) => Number.isFinite(x) && x > 0);
  const seconds = track.gaps.reduce(
    (sum, g) => sum + Math.max(0, g.end - g.start),
    0,
  );
  return {
    range: hz.length >= 2 ? [Math.min(...hz), Math.max(...hz)] : null,
    count: hz.length,
    gapCount: track.gaps.length,
    gapSeconds: Number(seconds.toFixed(2)),
  };
}

export const events = [
  { text: "I", seconds: 0.2 },
  { text: "I", seconds: 0.2 },
  { text: "want", seconds: 0.4 },
  { text: "Quiet", seconds: 0.6 },
  { text: "tea", seconds: 0.5 },
];
export const tags = [
  "Unmarked",
  "Repeated word",
  "Quiet interval",
  "Uncertain",
] as const;
export type Tag = (typeof tags)[number];
export function summariseTags(labels: Tag[]) {
  return tags.map((tag) => ({
    tag,
    count: labels.filter((t) => t === tag).length,
  }));
}
