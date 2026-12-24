import test from "node:test";
import assert from "node:assert/strict";
import {
  library,
  select,
  evaluate,
  profile,
} from "../apps/web/app/exercises.ts";

test("each plan offers working tasks and every target is reachable", () => {
  assert.equal(new Set(select("all").map((t) => t.id)).size, 8);
  for (const task of library) {
    assert.equal(
      evaluate(task, { mode: "typed", value: task.answer }),
      "Matched",
    );
    assert.ok(
      task.choices.some(
        (value) => evaluate(task, { mode: "selection", value }) === "Matched",
      ),
    );
    assert.equal(
      evaluate(task, { mode: "speech", value: task.answer, confirmed: false }),
      "Uncertain",
    );
    assert.equal(
      evaluate(task, { mode: "speech", value: task.answer, confirmed: true }),
      "Matched",
    );
  }
});
test("partial requests and unfamiliar answers stay separate", () => {
  const order = select("baseline").at(-1);
  const check = (value) => evaluate(order, { mode: "typed", value });
  assert.equal(check("Can I have tea, no sugar please?"), "Alternative");
  assert.equal(check("Tea"), "Partial");
  assert.equal(check("I don't want tea without sugar"), "Uncertain");
  assert.equal(check("..."), "Uncertain");
  assert.equal(
    evaluate(order, { mode: "selection", value: "Tea with sugar" }),
    "Different choice",
  );
  assert.equal(
    evaluate(order, { mode: "speech", skip: true, value: "" }),
    "Skipped",
  );
});
test("supported matches do not inflate independent counts", () => {
  const item = {
    task: library[0],
    mode: "typed",
    hints: 0,
    support: [],
    outcome: "Matched",
  };
  const stats = profile([
    item,
    { ...item, hints: 1 },
    { ...item, support: ["Word options shown"] },
    { ...item, outcome: "Uncertain" },
    { ...item, outcome: "Skipped" },
  ]);
  assert.deepEqual(stats, {
    independent: 1,
    supported: 2,
    partial: 0,
    different: 0,
    uncertain: 1,
    skipped: 1,
  });
});
