import test from "node:test";
import assert from "node:assert/strict";
import { respond, scenes } from "../apps/web/app/conversation.ts";

test("all eight requests work with short alternatives and tiles in either order", () => {
  const samples = [
    "warm chai",
    "navy top",
    "Changi shuttle",
    "ring tomorrow",
    "morning appt",
    "Sat lunch",
    "e-mail write-up",
    "cup H2O",
  ];
  assert.equal(scenes.length, samples.length);
  scenes.forEach((scene, i) => {
    assert.ok(respond(scene, samples[i]).complete, scene.name);
    for (const n of [0, 1]) {
      const first = respond(scene, scene.details[n][1]);
      assert.equal(first.complete, false);
      assert.equal(first.reply, scene.details[1 - n][3]);
      assert.deepEqual(respond(scene, "?", first.known).known, [n]);
      assert.ok(respond(scene, scene.details[1 - n][1], first.known).complete);
    }
  });
});
test("avoid credit for negation, mixed orders and partial word matches", () => {
  for (const text of [
    "I don’t want hot tea",
    "hot coffee or tea",
    "not hot tea",
    "hot teacher",
    "iced tea",
    "hot tea instead",
    "tea",
    "",
  ]) {
    assert.equal(respond(scenes[0], text).complete, false, text);
  }
  const reset = respond(scenes[0], "no, coffee", [0]);
  assert.deepEqual(reset.known, []);
  assert.equal(respond(scenes[0], "hot", reset.known).complete, false);
});
