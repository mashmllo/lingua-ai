import test from "node:test";
import assert from "node:assert/strict";
import { lessons } from "../apps/web/app/lessons.ts";
import {
  compareListener,
  listeners,
  compareAttempts,
  attempts,
  describeTrack,
  summariseTags,
} from "../apps/web/app/speech-observations.ts";

test("Academy lessons each include a source, a check and feedback", () => {
  assert.equal(new Set(lessons.map((l) => l.title)).size, 13);
  for (const lesson of lessons) {
    assert.ok(lesson.idea && lesson.scene && lesson.question && lesson.reason);
    assert.ok(lesson.options[lesson.answer]);
    assert.equal(new Set(lesson.options).size, 3);
    assert.equal(new URL(lesson.source).protocol, "https:");
  }
  assert.equal(lessons.filter((l) => l.lab).length, 4);
});

test("listener differences stay separate from unclear words", () => {
  assert.deepEqual(
    listeners.map((r) => compareListener(r).matched),
    [5, 3, 4],
  );
  assert.equal(compareListener(listeners[2]).unclear, 1);
  assert.throws(() => compareListener([]));
});
test("syllable labels require aligned attempts", () => {
  assert.deepEqual(compareAttempts(attempts), [1, 2, 2]);
  assert.deepEqual(compareAttempts(attempts.slice(0, 2)), [1, 2, 1]);
  assert.equal(compareAttempts([["a"], ["a", "b"]]), null);
  assert.equal(compareAttempts([]), null);
});
test("pitch range and quiet time are independent", () => {
  assert.deepEqual(describeTrack({ pitch: [], gaps: [] }), {
    range: null,
    count: 0,
    gapCount: 0,
    gapSeconds: 0,
  });
  const pitch = [
    { time: 0, hz: 120 },
    { time: 0.5, hz: NaN },
    { time: 1, hz: 180 },
  ];
  assert.equal(
    describeTrack({ pitch: pitch.slice(0, 2), gaps: [] }).range,
    null,
  );
  assert.deepEqual(
    describeTrack({
      pitch,
      gaps: [
        { start: 0.1, end: 0.4 },
        { start: 0.5, end: 0.9 },
      ],
    }),
    { range: [120, 180], count: 2, gapCount: 2, gapSeconds: 0.7 },
  );
});
test("annotation counts reflect user labels and keep uncertainty", () => {
  assert.deepEqual(
    summariseTags([
      "Unmarked",
      "Repeated word",
      "Uncertain",
      "Quiet interval",
      "Unmarked",
    ]).map((t) => t.count),
    [2, 1, 1, 1],
  );
});
