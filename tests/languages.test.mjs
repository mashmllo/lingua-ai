import { test } from "node:test";
import assert from "node:assert/strict";
import { languages, tasks, analyse } from "../apps/web/app/languages.ts";

test("each pack generates examples with matching concepts and sound hints", () => {
  for (const pack of Object.values(languages)) {
    tasks.forEach((task, i) => {
      const example = pack.exercise(i).example;
      const report = analyse(example, i);
      assert.equal(report.label, pack.name, example);
      assert.equal(report.switches, 0);
      assert.equal(
        report.comparisons.filter((r) => r.matched).length,
        2,
        example,
      );
      for (const key of task.targets) assert.ok(pack.phonology(key));
    });
  }
});

test("same meaning across languages and adjacent script changes", () => {
  const rows = [
    "我要 hot tea",
    "Cold 水",
    "巴士 please",
    "一个 apple",
    "chicken 饭",
    "我要搭 MRT",
  ];
  rows.forEach((text, i) => {
    const result = analyse(text, i);
    assert.equal(result.label, "Possible code-switching", text);
    assert.equal(result.switches, 1);
    assert.deepEqual(
      result.comparisons.map((r) => r.matched),
      [false, false, true],
    );
  });
  assert.equal(analyse("我要ＨＯＴ茶", 0).switches, 2);
  assert.equal(analyse("我要ＨＯＴ茶", 0).comparisons[2].matched, true);
  assert.deepEqual(
    analyse("巴士", 2).tokens.map((t) => t.text),
    ["巴士"],
  );
  assert.ok(analyse("蘋果", 3).comparisons[1].matched);
  assert.ok(analyse("Hot tea lah", 0).comparisons[0].matched);
});

test("leave unknowns, negation, contradictions and incomplete requests open", () => {
  for (const text of [
    "不要热茶",
    "我不要热茶",
    "not hot tea",
    "hot tea or coffee",
    "hot cold tea",
    "hot teacher",
    "tea",
    "热",
    "hello 世界",
    "お茶",
    "teh",
    "hot 茶吗？",
    "123",
    "茶 🍵",
    "",
  ]) {
    assert.ok(
      analyse(text, 0).comparisons.every((r) => !r.matched),
      text,
    );
  }
  assert.equal(analyse("hot ??? 茶", 0).switches, 0);
  assert.equal(analyse("苹果派", 3).label, "Uncertain");
});
