import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { randomUUID } from "node:crypto";

if (process.env.LINGUA_TEST_WAV)
  test.use({
    launchOptions: {
      args: [
        "--use-fake-device-for-media-stream",
        "--use-fake-ui-for-media-stream",
        "--use-file-for-fake-audio-capture=" +
          process.env.LINGUA_TEST_WAV +
          "%noloop",
      ],
    },
  });
test.use({ channel: process.platform === "win32" ? "msedge" : undefined });
const base = "http://127.0.0.1:3000/";

test("keyboard access, preferences and local account lifecycle", async ({
  page,
}) => {
  const button = (name) => page.getByRole("button", { name, exact: true });
  const username = "demo-" + randomUUID().slice(0, 8);
  const password = randomUUID();
  await page.goto(base);
  await page.keyboard.press("Tab");
  await expect(page.getByText("Skip to content")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(button("New account")).toBeVisible();
  await page.getByLabel("Larger text").check();
  await page.getByLabel("High contrast").check();
  await button("Save preferences").click();
  await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
  const settings = () =>
    page.getByRole("link", { name: "Settings", exact: true }).click();
  await settings();
  await button("New account").click();
  const fill = async () => {
    await page.getByLabel("Username").fill(username);
    await page.getByLabel("Password", { exact: true }).fill(password);
  };
  await fill();
  await button("Create account").click();
  await button("Sign out").click();
  await expect(page.getByText("Get started")).toBeVisible();
  await settings();
  await fill();
  await button("Sign in").click();
  await expect(button("Sign out")).toBeVisible();
  await expect(page.getByLabel("Larger text")).toBeChecked();
  await expect(page.getByLabel("High contrast")).toBeChecked();
  page.once("dialog", (dialog) => dialog.accept());
  await button("Delete account").click();
  await expect(page.getByText("Get started")).toBeVisible();
});

test("small screen and accessibility checks on every view", async ({
  page,
}) => {
  test.setTimeout(90000);
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(base + "#settings");
  await expect(page.getByText("Local account")).toBeVisible();
  for (const view of [
    "Home",
    "Dashboard",
    "Practice",
    "Analytics",
    "AAC",
    "Research Lab",
    "Knowledge",
    "Academy",
    "Languages",
    "Onboarding",
    "Settings",
  ]) {
    await page.goto(base + "#" + view.toLowerCase().replace(" ", "-"));
    await expect(page).toHaveTitle(view + " · LINGUA");
    await expect(page.locator("h1")).toBeVisible();
    expect
      .soft(
        await page.evaluate(() => document.documentElement.scrollWidth),
        view,
      )
      .toBeLessThanOrEqual(320);
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    expect
      .soft(
        violations.map((v) => [v.id, v.nodes.map((n) => n.target)]),
        view,
      )
      .toEqual([]);
  }
});

test("text works after microphone denial", async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator.mediaDevices, "getUserMedia", {
      value: () => Promise.reject(new Error("denied")),
    }),
  );
  await page.goto(base + "#research-lab");
  await page.getByLabel(/Allow one recording/).check();
  await page.getByRole("button", { name: "Record", exact: true }).click();
  await expect(page.getByText(/Microphone unavailable/)).toBeVisible();
  await page.getByRole("button", { name: "Analyse text" }).click();
  await expect(page.getByText(/4 tokens/)).toBeVisible();
});

test.describe("optional public speech fixture", () => {
  test.skip(
    !process.env.LINGUA_TEST_WAV,
    "Set LINGUA_TEST_WAV to the public sample",
  );
  test("record, review, correct and clear", async ({ page }) => {
    await page.goto(base + "#research-lab");
    await page.getByLabel(/Allow one recording/).check();
    await page.getByRole("button", { name: "Record", exact: true }).click();
    await expect(page.getByText(/Recording · 3 s/)).toBeVisible({
      timeout: 10000,
    });
    await page.getByText("Stop recording").click();
    await page.getByText(/Analyse recording/).click();
    await expect(page.getByText("What the recognizer guessed")).toBeVisible({
      timeout: 15000,
    });
    await expect(page.locator("#sample")).toHaveValue("go forward ten meters");
    await page.getByText("Pitch and sound timing").click();
    await expect(page.getByText(/Quiet intervals ·/)).toBeVisible();
    await expect(page.getByText("What the software found")).toHaveCount(0);
    await page.locator("#sample").fill("Go forward ten metres");
    await expect(
      page.getByRole("paragraph").filter({ hasText: "go forward ten meters" }),
    ).toBeVisible();
    await page.getByText("Confirm words and analyse").click();
    await expect(page.getByText(/Estimated words per minute/)).toBeVisible();
    await page.getByText("Clear and discard").click();
    await expect(page.locator("#sample")).toHaveValue("");
  });
});

test("complete a mixed round with support and a break", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(base + "#practice");
  const hit = (name) => page.getByRole("button", { name, exact: true }).click();
  await hit("Start session");
  await hit("Choose");
  await hit("Type");
  await page.locator("#answer").fill("a mug");
  await hit("Show hint");
  await hit("Pause");
  await hit("Resume");
  await expect(page.locator("#answer")).toHaveValue("a mug");
  await hit("Check answer");
  await expect(page.getByText(/That works too/)).toBeVisible();
  await hit("Continue");
  await hit("Apple");
  await hit("Continue");
  await hit("Skip");
  await hit("Continue");
  await page.locator("#answer").fill("Tea");
  await hit("Check answer");
  await hit("Continue");
  await expect(
    page.getByText("Word options shown", { exact: false }),
  ).toBeVisible();
  await expect(page.getByText("Everyday request · Partial")).toBeVisible();
  await expect(page.getByText("Reading · Skipped")).toBeVisible();
  await page.getByRole("link", { name: "Analytics", exact: true }).click();
  await expect(page.getByText("Session summary")).toBeVisible();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);
});
test("listen and select with the written alternative available", async ({
  page,
}) => {
  await page.goto(base + "#practice");
  await page.getByLabel(/Understanding messages/).check();
  const hit = (name) => page.getByRole("button", { name, exact: true }).click();
  await hit("Start session");
  await hit("Apple");
  await hit("Continue");
  await expect(page.getByText("Forward", { exact: true })).toHaveCount(0);
  await page.locator("audio").evaluate((a) => a.play());
  await hit("Forward");
  await expect(page.getByText("That matches the example.")).toBeVisible();
});
test.describe("exercise recording", () => {
  test.skip(!process.env.LINGUA_TEST_WAV, "Public recording required");
  test("unconfirmed speech can remain uncertain", async ({ page }) => {
    await page.goto(base + "#practice");
    const hit = (name) =>
      page.getByRole("button", { name, exact: true }).click();
    await hit("Start session");
    await hit("Speak");
    await page.getByLabel(/Allow one recording/).check();
    await hit("Record");
    await expect(page.getByText(/Recording · 3 s/)).toBeVisible({
      timeout: 10000,
    });
    await hit("Stop recording");
    await page.getByText(/Analyse recording/).click();
    await hit("Leave uncertain");
    await expect(page.getByText(/Left open/)).toBeVisible();
  });
});

test("full practice covers all eight activities including written support", async ({
  page,
}) => {
  await page.goto(base + "#practice");
  const hit = (name) => page.getByRole("button", { name, exact: true }).click();
  await page.getByLabel(/Full practice/).check();
  await hit("Start session");
  for (const word of [
    "Cup",
    "Key",
    "Apple",
    "Toothbrush",
    "Forward",
    "Library",
    "Toothpaste",
    "Tea without sugar",
  ]) {
    if (word === "Forward") await hit("Read the instruction");
    await hit("Choose");
    await hit(word);
    await expect(page.getByText("That matches the example.")).toBeVisible();
    await hit("Continue");
  }
  await expect(page.locator(".note")).toHaveCount(8);
  await expect(page.getByText(/Written instruction/)).toBeVisible();
  await expect(
    page.getByText("Matches with support").locator("..").locator("dd"),
  ).toHaveText("5");
});

test("coach adapts after confirmation and recovers without storing drafts", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(base + "#practice");
  const hit = (name) => page.getByRole("button", { name, exact: true }).click();
  const answer = async (word) => {
    await page.locator("#answer").fill(word);
    await hit("Check answer");
  };
  await hit("Start coach");
  await answer("a mug");
  await page.reload();
  await hit("Resume coach");
  await expect(page.getByText(/That works too/)).toBeVisible();
  await hit("Continue");
  await answer("key");
  await hit("Continue");
  await expect(page.getByText(/Two matches without extra help/)).toBeVisible();
  await answer("Tea");
  await hit("Continue");
  await expect(page.getByText(/Level 1/)).toBeVisible();
  await hit("Give me a clue");
  await page.locator("#answer").fill("private draft");
  await page.reload();
  await hit("Resume coach");
  await expect(page.locator("#answer")).toHaveValue("");
  await expect(page.getByText("It has bristles.")).toBeVisible();
  await hit("Pause");
  await hit("Resume");
  await answer("toothbrush");
  await hit("Continue");
  await expect(page.getByText("Coach round complete")).toBeVisible();
  await expect(page.locator(".note")).toHaveCount(4);
  await expect(
    page.getByText("Matches with support").locator("..").locator("dd"),
  ).toHaveText("1");
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);
  await hit("Start next round");
  await expect(page.getByText("Word finding", { exact: true })).toBeVisible();
  await page.goto(base + "#analytics");
  await expect(page.getByText(/Latest round/)).toBeVisible();
  page.once("dialog", (d) => d.accept());
  await hit("Clear coach progress");
  await page.goto(base + "#practice");
  await expect(page.getByText("Start coach")).toBeVisible();
});

test("coach keeps the level after skipped and uncertain responses", async ({
  page,
}) => {
  await page.goto(base + "#practice");
  const hit = (name) => page.getByRole("button", { name, exact: true }).click();
  await page.getByLabel("Understand a message").check();
  await hit("Start coach");
  await hit("Apple");
  await hit("Continue");
  await hit("Toothpaste");
  await hit("Continue");
  await hit("Skip");
  await hit("Continue");
  await expect(page.getByText(/Level 2/)).toBeVisible();
  await hit("Type");
  await page.locator("#answer").fill("another phrase");
  await hit("Check answer");
  await hit("Continue");
  await expect(page.getByText(/at level 2/)).toBeVisible();
  await page.goto(base + "#settings");
  await hit("Delete guest session");
  await expect(page.getByText("Get started")).toBeVisible();
  await page.goto(base + "#analytics");
  await expect(page.getByText("Fixed practice")).toBeVisible();
  await expect(page.getByText("Coach progress")).toHaveCount(0);
});

test("Connect repairs a request and keeps the independent draft", async ({
  page,
}) => {
  await page.goto(base + "#aac");
  const board = page.frameLocator('iframe[title="Communication board"]');
  const box = board.getByLabel("Edit your message");
  const tile = (name) => board.getByRole("button", { name, exact: true });
  await tile("I want").click();
  await tile("I want water").click();
  await page.getByText("Practise a conversation").click();
  await tile("Tea").click();
  await tile("Send to partner").click();
  await expect(page.getByText(/Hot or iced/)).toBeVisible();
  await box.fill("hot please");
  await tile("Send to partner").click();
  await expect(page.getByText(/Both details matched/)).toBeVisible();
  await page.getByText("Next situation").click();
  await expect(page.getByText("Find a blue shirt.")).toBeVisible();
  await page.getByText("My board", { exact: true }).click();
  await expect(box).toHaveValue("I want water");
  await board.getByText("Customise my board").click();
  await tile("Pin message").click();
  await tile("Save pins on device").click();
  await page.reload();
  await expect(board.locator("#saved")).toContainText("I want water");
  await expect(box).toHaveValue("");
  await board.getByText("Customise my board").click();
  await tile("Erase all pins").click();
  await page.reload();
  await expect(board.locator("#saved")).toBeEmpty();
});
test("downloaded Connect works offline", async ({ page, context }, info) => {
  const { pathToFileURL } = await import("node:url");
  await page.goto(base + "#aac");
  const pending = page.waitForEvent("download");
  await page.getByText("Download offline board").click();
  const file = info.outputPath("offline.html");
  await (await pending).saveAs(file);
  await context.setOffline(true);
  await page.goto(pathToFileURL(file).href);
  await page.getByLabel("Vocabulary").selectOption("zh-SG");
  await page.getByText("水", { exact: false }).first().click();
  await expect(page.getByLabel("Edit your message")).toHaveValue("水");
  await page.getByText("Clear", { exact: true }).click();
  await page.getByLabel("Vocabulary").selectOption("ms-SG");
  await page.getByRole("button", { name: "Air", exact: true }).click();
  await expect(page.getByLabel("Edit your message")).toHaveValue("Air");
});

test("Connect only sends reviewed speech", async ({ page }) => {
  test.skip(!process.env.LINGUA_TEST_WAV, "Public recording required");
  await page.goto(base + "#aac");
  const hit = (name) => page.getByRole("button", { name, exact: true }).click();
  await hit("Practise a conversation");
  await hit("Use microphone");
  await page.getByLabel(/Allow one recording/).check();
  await hit("Record");
  await expect(page.getByText(/Recording · 3 s/)).toBeVisible({
    timeout: 10000,
  });
  await hit("Stop recording");
  await page.getByText(/Analyse recording/).click();
  await page.getByLabel(/Check or correct/).fill("tea hot");
  await expect(page.getByText(/Both details matched/)).toHaveCount(0);
  await hit("Confirm my answer");
  await expect(page.getByText(/Both details matched/)).toBeVisible();
});

test("Connect never selects a remote voice", async ({ page }) => {
  await page.goto(base + "connect.html");
  await page.evaluate(() => {
    const synth = window.speechSynthesis;
    synth.getVoices = () => [{ lang: "en-US", localService: false }];
    synth.speak = () => (document.body.dataset.spoke = "yes");
  });
  await page.getByLabel("Edit your message").fill("Tea");
  await page.getByRole("button", { name: "Speak" }).click();
  await expect(page.getByRole("status").first()).toContainText(
    "No matching local voice",
  );
  await expect(page.locator("body")).not.toHaveAttribute("data-spoke", "yes");
});

test("Knowledge distinguishes outcomes, cites sources and abstains", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(base + "#knowledge");
  await page.getByRole("button", { name: "Everyday communication" }).click();
  await expect(page.getByText(/Mixed findings/)).toBeVisible();
  await expect(page.locator(".finding")).toHaveCount(3);
  const query = page.getByLabel("Research question or keywords");
  await query.fill("Does computer practice improve conversation?");
  await query.press("Enter");
  await expect(page.locator(".finding")).toHaveCount(1);
  await expect(page.getByText(/did not show/)).toBeVisible();
  await page.getByText("Study details and citation").click();
  await expect(page.getByText(/doi:10.1016/)).toBeVisible();
  await expect(page.getByRole("link", { name: /View PubMed/ })).toHaveAttribute(
    "href",
    "https://pubmed.ncbi.nlm.nih.gov/31397288/",
  );
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);
  await query.fill("aphasia in toddlers");
  await query.press("Enter");
  await expect(page.getByText(/Insufficient evidence/)).toBeVisible();
  await expect(page.locator(".finding")).toHaveCount(0);
});

test("Languages keeps the reply across prompts and remembers the starting language", async ({
  page,
}) => {
  await page.goto(base + "#settings");
  await page.getByLabel("Mandarin · 华语").check();
  await page.getByRole("button", { name: "Save preferences" }).click();
  await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
  await page.reload();
  await page.getByRole("link", { name: "Languages", exact: true }).click();
  const button = (name) => page.getByRole("button", { name, exact: true });
  await expect(page.getByText("请点一杯热茶。")).toBeVisible();
  await button("Try a mixed example").click();
  await button("Singapore English").click();
  await expect(page.locator("#reply")).toHaveValue("我要 hot tea");
  await button("Compare reply").click();
  await expect(
    page.getByRole("heading", { name: "Possible code-switching" }),
  ).toBeVisible();
  await expect(page.getByText("Details matched")).toHaveCount(1);
  await page.locator("#reply").fill("不要热茶");
  await expect(page.getByText("Details matched")).toHaveCount(0);
  await button("Compare reply").click();
  await expect(page.getByText("Left open", { exact: true })).toHaveCount(3);
  await button("Next activity").click();
  await expect(page.locator("#reply")).toHaveValue("");
  await button("Show hint").click();
  await expect(page.getByText(/shuǐ/)).toBeVisible();
});

test("Languages refuses remote dictation and waits for a confirmed draft", async ({
  page,
}) => {
  await page.addInitScript(() => {
    window.SpeechRecognition = class {
      static available = async ({ processLocally }) =>
        processLocally && window.hasPack ? "available" : "unavailable";
      processLocally = false;
      start() {
        window.voiceStarted = this.processLocally ? this.lang : "remote";
        this.onresult({ results: [[{ transcript: "我要热茶" }]] });
      }
      abort() {}
    };
  });
  await page.goto(base + "#languages");
  await page.getByRole("button", { name: "Mandarin · 华语" }).click();
  await page.getByText("Optional local speech input").click();
  const record = page.getByText("Allow one local recording");
  await record.click();
  await expect(page.getByText(/Local recognition unavailable/)).toBeVisible();
  expect(await page.evaluate(() => window.voiceStarted)).toBeUndefined();
  await page.evaluate(() => {
    window.hasPack = true;
  });
  await record.click();
  await expect(page.locator("#reply")).toHaveValue("我要热茶");
  expect(await page.evaluate(() => window.voiceStarted)).toBe("zh-SG");
  await expect(page.getByText("Details matched")).toHaveCount(0);
  await page.getByText("Compare reply").click();
  await expect(page.getByText("Details matched")).toHaveCount(2);
});

test("Academy tracks learning separately and supports review", async ({
  page,
}) => {
  await page.goto(base + "#academy");
  const button = (name) => page.getByRole("button", { name, exact: true });
  const radio = page.getByRole("radio");
  await radio.first().check();
  await expect(page.getByText("Take another look.")).toBeVisible();
  await expect(page.getByText("0 of 13 complete")).toBeVisible();
  const answers = [1, 0, 2, 1, 0, 2, 1, 0, 2, 1, 0, 2, 1];
  for (const [index, correct] of answers.entries()) {
    await radio.nth(correct).check();
    await expect(page.getByText("That fits the example.")).toBeVisible();
    await expect(
      page.getByText(index + 1 + " of 13 complete", { exact: true }),
    ).toBeVisible();
    if (index < 12) await button("Next lesson").click();
  }
  await expect(page.getByText(/completed all 13 lessons/)).toBeVisible();
  await page.getByRole("link", { name: "Practice", exact: true }).click();
  await page.getByRole("link", { name: "Academy", exact: true }).click();
  await expect(page.getByText("13 of 13 complete")).toBeVisible();
  await button("Reset lesson progress").click();
  await expect(page.getByText("0 of 13 complete")).toBeVisible();
});

test("Academy speech experiments work at phone width without recording", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(base + "#academy");
  const hit = (name) => page.getByRole("button", { name, exact: true }).click();
  const check = async () =>
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(320);
  await hit("Dysarthria");
  await expect(page.getByText(/3 of 5 words matched/)).toBeVisible();
  await hit("Listener 3");
  await expect(
    page.getByText(/4 of 5 words matched · 1 unclear/),
  ).toBeVisible();
  await check();
  await hit("Apraxia of speech");
  await hit("4 attempts");
  await expect(page.getByText(/different labels · 2, 3/)).toBeVisible();
  await check();
  await hit("Voice and pitch");
  await hit("Rising");
  await expect(page.getByText(/130 to 215 Hz/)).toBeVisible();
  await hit("Missing data");
  await expect(page.getByText(/Too few pitch estimates/)).toBeVisible();
  await check();
  await hit("Fluency and stuttering");
  await page.getByLabel(/2 · I /).selectOption("Repeated word");
  await expect(page.getByText("Repeated word · 1")).toBeVisible();
  await hit("Clear labels");
  await expect(page.getByText("Unmarked · 5")).toBeVisible();
  await check();
  await page.getByLabel("Explore a lesson").selectOption("11");
  await expect(
    page.getByRole("heading", { name: "Swallowing anatomy" }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: /record/i })).toHaveCount(0);
});
