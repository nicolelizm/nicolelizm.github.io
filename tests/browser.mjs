import { chromium } from "playwright-core";
import { AxeBuilder } from "@axe-core/playwright";
import assert from "node:assert/strict";
import { readdirSync, mkdirSync } from "node:fs";
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
});
const errors = [];
const baseURL = "http://127.0.0.1:3000";
const context = await browser.newContext({ baseURL, reducedMotion: "reduce" });
const page = await context.newPage();
page.setDefaultTimeout(3500);
page.on("pageerror", (e) => errors.push(e.message));
page.on("response", (r) => {
  if (r.status() >= 400) errors.push(r.url());
});
const goto = async (path) => {
  await page.goto(path);
  await page.evaluate(() => document.fonts.ready);
};
const click = (s) => page.locator(s).first().click();
const output = process.env.SHOTS || "/tmp/nem-shots";
mkdirSync(output, { recursive: true });
const shot = (name) =>
  page.screenshot({ path: output + "/" + name + ".png", fullPage: true });
async function axe(label, tags = ["wcag2a", "wcag2aa", "wcag21aa"]) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(tags)
    .analyze();
  for (const v of violations)
    errors.push([label, v.id, v.nodes[0].target, v.nodes[0].failureSummary]);
}
try {
  const urls = readdirSync("dist", { recursive: true })
    .filter((f) => f.endsWith(".html"))
    .map((f) => "/" + f.replace(/index.html$/, ""));
  const links = new Set();
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of urls) {
      await goto(path);
      if (
        await page.evaluate(
          () => document.documentElement.scrollWidth > innerWidth,
        )
      )
        errors.push([width, path, "overflow"]);
      if (width === 1440) {
        for (const url of await page
          .locator("a[href],link[rel=icon],img")
          .evaluateAll((nodes) => nodes.map((n) => n.href || n.src)))
          if (url.startsWith(baseURL)) links.add(url);
        if (!path.includes("original")) await axe(path);
      }
      if (path === "/experience/") {
        await click("#expand");
        assert.equal(await page.locator("#work details[open]").count(), 4);
      }
      if (
        [
          "/",
          "/experience/",
          "/projects/",
          "/resume/",
          "/projects/assignment-tracker/",
          "/playground/",
        ].includes(path)
      )
        await shot(
          width + "-" + (path.split("/").filter(Boolean).pop() || "home"),
        );
    }
    await goto("/");
    assert.match(
      await page
        .locator("h1")
        .evaluate((el) => getComputedStyle(el).fontFamily),
      /Source Serif/,
    );
    assert(
      await page.evaluate(
        () => matchMedia("(prefers-reduced-motion: reduce)").matches,
      ),
    );
    await page.keyboard.press("Tab");
    assert.equal(await page.locator(":focus").innerText(), "Skip to content");
    if (width === 390) {
      await click("#menu");
      assert(await page.locator("nav").isVisible());
      await page.keyboard.press("Escape");
    }
    await click("header [data-settings]");
    await shot(width + "-appearance");
    await axe("settings");
    for (const theme of await page
      .locator("[name=theme] option")
      .allTextContents()) {
      await page.selectOption("[name=theme]", theme);
      await page.keyboard.press("Escape");
      await axe(theme, ["wcag2aa"]);
      await click("header [data-settings]");
    }
    await page.reload();
    assert.equal(
      await page.locator("html").getAttribute("data-theme"),
      "Technical",
    );
    await click("header [data-settings]");
    await click("#prefs button");
    await page.keyboard.press("Escape");
  }
  for (const url of links) {
    const r = await context.request.get(url);
    if (!r.ok()) errors.push(url);
    const hash = new URL(url).hash;
    if (hash && !(await r.text()).includes('id="' + hash.slice(1) + '"'))
      errors.push(url);
  }
  console.log(urls.length, "pages", links.size, "internal targets");
  await page.setViewportSize({ width: 320, height: 760 });
  await goto("/");
  await click("header [data-settings]");
  for (const name of [
    "large",
    "contrast",
    "motion",
    "plain",
    "native",
    "readable",
  ])
    await page.check("[name=" + name + "]");
  await page.keyboard.press("Escape");
  assert(await page.locator(".hero img").isHidden());
  await axe("high contrast");
  for (const route of [
    "/",
    "/about/",
    "/projects/assignment-tracker/",
    "/playground/",
    "/skills/",
  ]) {
    await goto(route);
    if (
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      )
    )
      errors.push(["large", route]);
  }
  await click("header [data-settings]");
  await click("#prefs button");
  await page.keyboard.press("Escape");
  await page.setViewportSize({ width: 390, height: 900 });
  await goto("/projects/");
  await click("[data-filter=Featured]");
  assert.equal(await page.locator(".card:visible").count(), 4);
  await goto("/skills/");
  await click("[data-filter=AI]");
  assert.equal(await page.locator("[data-categories]:visible").count(), 2);
  await goto("/projects/assignment-tracker/");
  const summary = () => page.locator("output").innerText();
  assert.match(await summary(), /12h remaining · 40%/);
  await page.locator("#tasks select").first().selectOption("1");
  assert.match(await summary(), /9h remaining · 55%/);
  await click("#sort");
  await click("[data-tab=Database]");
  assert.match(await summary(), /8h estimated/);
  await goto("/resume/");
  assert.equal(await page.locator("[data-view]").count(), 4);
  for (const [label, slug] of [["All", "all"], ["Backend", "backend"], ["Integration", "integration"], ["Data", "data"]]) {
    await page.getByRole("button", { name: label, exact: true }).click();
    assert.equal(await page.locator("[data-version]:visible").count(), 1);
    const link = page.locator("[data-version]:visible a[download]");
    const href = await link.getAttribute("href");
    assert.equal(href, "/resumes/nicole-mccormack-resume-" + slug + ".pdf");
    const response = await context.request.get(href);
    assert(response.ok());
    assert.equal((await response.body()).subarray(0, 5).toString(), "%PDF-");
  }
  await goto("/playground/");
  await click("#launch");
  const command = async (cmd) => {
    await page.fill("#cmd", cmd);
    await page.keyboard.press("Enter");
  };
  await command("open //example.com");
  await command("meow");
  assert.match(await page.innerText("#log"), /Command not found[\s\S]*meow/);
  await page.keyboard.press("ArrowUp");
  assert.equal(await page.inputValue("#cmd"), "meow");
  await command("clear");
  assert.equal(await page.innerText("#log"), "");
  await command("theme");
  assert(await page.locator("dialog").isVisible());
  await page.keyboard.press("Escape");
  await command("cd about");
  await page.waitForURL("**/about/");
  assert.match(await page.locator("main").ariaSnapshot(), /signature/);
} finally {
  await browser.close();
  console.log(JSON.stringify(errors.slice(0, 12)));
  assert.equal(errors.length, 0);
}
