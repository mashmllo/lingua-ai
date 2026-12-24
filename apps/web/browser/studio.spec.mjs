import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { randomUUID } from "node:crypto";

test.use({ channel: process.platform === "win32" ? "msedge" : undefined });
const base = "http://127.0.0.1:3000/";

test("keyboard access, preferences and local account lifecycle", async ({page}) => {
  const button = name => page.getByRole("button",{name,exact:true});
  const username = "demo-" + randomUUID().slice(0,8);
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
  await expect(page.getByRole("heading",{name:"Dashboard"})).toBeVisible();
  const settings = () => page.getByRole("link",{name:"Settings",exact:true}).click();
  await settings();
  await button("New account").click();
  const fill = async () => {
    await page.getByLabel("Username").fill(username);
    await page.getByLabel("Password",{exact:true}).fill(password);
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
  page.once("dialog",dialog=>dialog.accept());
  await button("Delete account").click();
  await expect(page.getByText("Get started")).toBeVisible();
});

test("small screen and accessibility checks on every view", async ({page})=>{
  test.setTimeout(90000);
  await page.setViewportSize({width:320,height:800});
  await page.goto(base+"#settings");
  await expect(page.getByText("Local account")).toBeVisible();
  for(const view of ["Home","Dashboard","Practice","Analytics","AAC","Research Lab","Knowledge","Academy","Onboarding","Settings"]){
    await page.goto(base+"#"+view.toLowerCase().replace(" ","-"));
    await expect(page).toHaveTitle(view+" · LINGUA");
    await expect(page.locator("h1")).toBeVisible();
    expect.soft(await page.evaluate(()=>document.documentElement.scrollWidth),view).toBeLessThanOrEqual(320);
    const {violations}=await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21aa","wcag22aa"]).analyze();
    expect.soft(violations.map(v=>[v.id,v.nodes.map(n=>n.target)]),view).toEqual([]);
  }
});
