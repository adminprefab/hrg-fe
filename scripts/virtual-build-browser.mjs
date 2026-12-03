// Requires Playwright. All non-read requests are intercepted, even against production.
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium, devices } = require(process.env.HRG_PLAYWRIGHT_PACKAGE || "playwright");
const base = new URL(process.argv[2] || "http://127.0.0.1:4179").origin;
const launch = {
  headless: true,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
  ...(process.env.HRG_CHROMIUM_PATH ? { executablePath: process.env.HRG_CHROMIUM_PATH } : {}),
  ...(process.env.HRG_BROWSER_PROXY ? { proxy: { server: process.env.HRG_BROWSER_PROXY, bypass: "localhost,127.0.0.1" } } : {}),
};
const browser = await chromium.launch(launch);
const attach = async (context, mock) => {
  await context.addInitScript(() => {
    window.qaMeta = [];
    window.fbq = (...args) => window.qaMeta.push(args);
  });
  await context.route("**/*", async (route) => {
    const { origin, pathname, hostname } = new URL(route.request().url());
    const method = route.request().method();
    if (method === "POST" && /\/entities\/Lead\/?$/i.test(pathname)) {
      mock.leads.push(route.request().postDataJSON());
      return route.fulfill({
        status: mock.fail ? 422 : 200,
        headers: { "access-control-allow-origin": "*" },
        json: { id: "qa-never-sent" },
      });
    }
    if (method === "POST" && hostname === "api.emailjs.com") {
      mock.email.push(route.request().postDataJSON());
      return route.fulfill({ status: 200, headers: { "access-control-allow-origin": "*" }, body: "OK" });
    }
    if (method === "OPTIONS") return route.fulfill({ status: 204, headers: {
      "access-control-allow-origin": "*",
      "access-control-allow-methods": "GET, POST, OPTIONS",
      "access-control-allow-headers": route.request().headers()["access-control-request-headers"] || "*",
    }});
    if (!["GET", "HEAD"].includes(method) || origin !== base) return route.abort();
    return route.continue();
  });
};
const ready = (locator) => locator.waitFor({ state: "visible", timeout: 15000 });
const evalMeta = (page) => page.evaluate(() => window.qaMeta.filter(e => e[0] === "track" && e[1] === "Lead"));
const mock = () => ({ leads: [], email: [], fail: false });
const pageAt = (page, path) => page.goto(new URL(path, base).href, { waitUntil: "domcontentloaded" });
async function checkHomeBuilder(page, traffic, device) {
  await pageAt(page, "/?utm_source=qa");
  const builder = page.locator("#build");
  await page.locator(".hrg-hero").getByRole("link", {name: "Build my project"}).click();
  assert.equal(await page.locator(".hrg-hero").getByRole("link", {name: "Preview in 3D"}).getAttribute("href"), "#virtual-build");
  const choice = device === "phone" ? "Materials only" : "Turnkey planning";
  const compactHeight = await builder.evaluate(el => Math.round(el.getBoundingClientRect().height));
  assert(compactHeight < await page.evaluate(() => innerHeight), "unopened builder fits on one screen");
  assert.equal(await builder.getByLabel("Property address").isVisible(), false);
  await builder.getByRole("button", {name: new RegExp(choice)}).click();
  await ready(builder.getByLabel("Property address"));
  assert.equal(new URL(page.url()).searchParams.get("utm_source"), "qa");
  await builder.getByLabel("City", {exact: true}).fill("Test City");
  await builder.getByLabel("ZIP", {exact: true}).fill("90001");
  await builder.getByRole("button", {name: "800", exact: true}).click();
  await builder.getByRole("link", {name: "Continue to plumbing"}).click();
  await builder.getByRole("button", {name: "No", exact: true}).click();
  await builder.getByRole("link", {name: "Continue to services"}).click();
  assert.equal(await builder.getByRole("button", {name: "Flat", exact: true}).isVisible(), device === "desktop");
  await builder.getByRole("link", {name: "View project budget"}).click();
  await page.goBack();
  await ready(builder.getByRole("link", {name: "View project budget"}));
  await page.goForward();
  await ready(builder.getByRole("link", {name: "Proceed with my project"}));
  const budget = device === "phone" ? "$127,600" : "$235,600";
  assert.equal(await builder.locator(".hrg-builder-toolbar strong").innerText(), budget);
  await builder.locator("summary").click();
  await builder.getByRole("navigation", {name: "Edit project answers"}).getByRole("link", {name: "Property and size"}).click();
  assert.equal(await builder.getByLabel("City", {exact: true}).inputValue(), "Test City");
  assert.equal(await builder.getByLabel("Project size in square feet").inputValue(), "800");
  await page.locator(".hrg-hero").getByRole("link", {name: "Preview in 3D"}).click();
  await ready(builder.locator("#virtual-build").getByText("800 sq. ft.", {exact: true}));
  await builder.locator(".hrg-builder-toolbar > a").click();
  await builder.getByRole("link", {name: "Proceed with my project"}).click();
  const review = builder.locator("#proceed");
  await review.getByLabel("Name", {exact: true}).fill("Synthetic Homepage Test");
  await review.getByLabel("Email", {exact: true}).fill("home-test@example.invalid");
  await review.getByLabel("Phone", {exact: true}).fill("2025550101");
  const leadsBefore = traffic.leads.length;
  const emailsBefore = traffic.email.length;
  await review.getByRole("button", {name: "Schedule project review"}).click();
  await ready(review.getByText("Your project is in review."));
  assert.equal(traffic.leads.length, leadsBefore + 1);
  assert.equal(traffic.leads.at(-1).scope_site_work, device === "desktop");
  assert.equal(traffic.leads.at(-1).expected_budget, Number(budget.replace(/[^0-9]/g, "")));
  if (emailsBefore || traffic.email.length || process.env.HRG_EXPECT_TEST_EMAIL === "1") {
    assert.equal(traffic.email.length, emailsBefore + 1);
    assert.equal(traffic.email.at(-1).template_params.expected_budget, budget);
  }
  assert.equal((await evalMeta(page)).length, 1);
  console.log(device + " homepage: " + compactHeight + "px unopened, " + choice + ", edits, history, budget and intercepted conversion passed");
}

try {
  for (const [name, options] of [["desktop", { viewport: {width: 1440,height: 950} }], ["phone", devices["iPhone 13"]]]) {
    const context = await browser.newContext(options);
    const traffic = mock();
    await attach(context, traffic);
    const page = await context.newPage();
    page.setDefaultTimeout(12000);
    const errors = [];
    page.on("pageerror", err => errors.push(err.message));
    await pageAt(page, "/");
    const entry = page.getByRole("link", { name: /preview|virtual build/i }).filter({ hasNotText: /project review/i });
    const homepageLinks = await entry.evaluateAll(links => links.map(link => link.getAttribute("href")));
    assert(homepageLinks.includes("/project-builder#virtual-build"), "homepage Virtual Build link");
    await page.locator('a[href="/project-builder#virtual-build"]').first().click();
    await page.waitForURL("**/project-builder#virtual-build");
    const section = page.locator("#virtual-build");
    await ready(section.getByText("Design it. Visualize it. Build it."));
    assert.equal(await section.locator("canvas").count(), 0, "no renderer before consent to open preview");
    await section.getByRole("button", { name: "Try an 800 sq. ft. example" }).click();
    await ready(section.locator("canvas"));
    assert.equal(await page.getByLabel("Project size in square feet").inputValue(), "800");
    const estimate = (await section.getByText("Preliminary budget").locator("..").innerText()).match(/\$[\d,]+/)?.[0];
    assert.equal(estimate, "$127,600");
    assert.match(await page.locator("#proceed").innerText(), /\$127,600/);
    const imageBefore = await section.locator("canvas").screenshot();
    await section.getByRole("button", { name: "Aerial", exact: true }).click();
    assert.notDeepEqual(await section.locator("canvas").screenshot(), imageBefore, "camera preset changes the drawing");
    const viewBefore = await section.locator("canvas").screenshot();
    const bounds = await section.locator("canvas").boundingBox();
    if (name === "desktop") {
      await page.mouse.move(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2);
      await page.mouse.down();
      await page.mouse.move(bounds.x + bounds.width / 2 + 70, bounds.y + bounds.height / 2, {steps: 5});
      await page.mouse.up();
    } else {
      const touch = await context.newCDPSession(page);
      const x = Math.round(bounds.x + bounds.width / 2), y = Math.round(bounds.y + bounds.height / 2);
      await touch.send("Input.dispatchTouchEvent", {type:"touchStart",touchPoints:[{x,y}]});
      for (let dx=10;dx<=60;dx+=10) await touch.send("Input.dispatchTouchEvent", {type:"touchMove",touchPoints:[{x:x+dx,y}]});
      await touch.send("Input.dispatchTouchEvent", {type:"touchEnd",touchPoints:[]});
      await touch.detach();
    }
    assert.notDeepEqual(await section.locator("canvas").screenshot(), viewBefore, "drag changes the viewpoint");
    await section.getByLabel("Bedrooms", { exact: true }).selectOption("3");
    await section.getByLabel("Bathrooms", { exact: true }).selectOption("2");
    await section.getByLabel("Stories", { exact: true }).selectOption("2");
    await section.getByLabel("Architectural style").selectOption("farmhouse");
    await section.getByLabel("Exterior finish").selectOption("timber");
    await page.getByLabel("Project size in square feet").fill("1600");
    assert.match(await section.getByRole("list", {name:"Concept selections"}).innerText(), /1,600 sq ft[\s\S]*3 bed[\s\S]*2 bath[\s\S]*2 stories/i);
    await section.getByRole("button", { name: "Floor plan", exact: true }).click();
    await ready(section.getByRole("img", {name:/Level 1 conceptual space diagram/i}));
    await section.getByRole("button", { name: "Level 2", exact: true }).click();
    await ready(section.getByRole("img", {name:/Level 2 conceptual space diagram/i}));
    await section.getByLabel("Configuration").selectOption("two-residence");
    await ready(section.getByText(/A floor plan isn’t available/));
    await section.getByRole("button", { name: "3D model", exact: true }).click();
    await ready(section.locator("canvas"));
    assert.match(await section.getByRole("list", {name:"Concept selections"}).innerText(), /Two detached volumes/i);
    await page.locator("#build").getByText("Will your project include plumbing?").locator("xpath=../..").getByRole("button", {name:"No",exact:true}).click();
    assert.equal(await section.getByLabel("Bathrooms", { exact: true }).inputValue(), "0");
    assert(await section.getByLabel("Bathrooms", { exact: true }).isDisabled());
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), "mobile/desktop horizontal layout");
    assert.equal(traffic.leads.length,0,"no lead without clicking submit");
    assert.equal((await evalMeta(page)).length,0,"no Meta lead event on preview");
    const proceed = page.locator("#proceed");
    await section.getByRole("link", {name:"Continue to project review"}).click();
    assert.equal(new URL(page.url()).hash, "#proceed");
    await proceed.getByRole("button", {name:"Schedule project review"}).click();
    await ready(proceed.getByText(/Please add the property address/));
    if (name === "desktop") {
      // Fake input is intercepted in the browser. No real CRM, email, Meta, or upload side effects.
      await page.getByLabel("Property address").fill("1 Synthetic Test Way");
      await proceed.getByLabel("Name",{exact:true}).fill("Automated QA");
      await proceed.getByLabel("Email",{exact:true}).fill("qa@example.invalid");
      await proceed.getByLabel("Phone",{exact:true}).fill("2025550100");
      traffic.fail = true;
      await proceed.getByRole("button", {name:"Schedule project review"}).click();
      await ready(proceed.getByRole("alert").filter({hasText:/Something went wrong/}));
      assert.equal((await evalMeta(page)).length,0);
      traffic.fail = false;
      const leadCount = traffic.leads.length;
      await proceed.getByRole("button", {name:"Schedule project review"}).click();
      await ready(proceed.getByText(/in review/));
      assert.equal(traffic.leads.length,leadCount+1);
      assert.equal(traffic.leads.at(-1).final_sf,1600);
      assert.equal(traffic.leads.at(-1).plumbing,"No");
      assert.equal((await evalMeta(page)).length,1);
      if (traffic.email.length) {
        assert.match(traffic.email.at(-1).template_params.details,/Two residences; 3 bed, 0 bath, 2 stories; Farmhouse; Natural timber/);
      }
      console.log("Intercepted lead failure/success, one Meta conversion on success, email payload", traffic.email.length ? "verified" : "not configured here");
    }
    await pageAt(page, "/references");
    await ready(page.locator('a[href="/project-builder#virtual-build"]').first());
    const oldPhoto = await page.locator("#portfolio img").first().getAttribute("src");
    await page.getByRole("button",{name:"Next photo stop"}).click();
    assert.notEqual(await page.locator("#portfolio img").first().getAttribute("src"),oldPhoto);
    await checkHomeBuilder(page, traffic, name);
    assert.deepEqual(errors, []);
    console.log(name + ": homepage entry, model, orbit, view, options, estimate, diagram, portfolio and layout passed");
    await context.close();
  }
  const context = await browser.newContext();
  await attach(context, mock());
  await context.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function(type, ...args) {
      return String(type).startsWith("webgl") ? null : original.call(this, type, ...args);
    };
  });
  const page = await context.newPage();
  await pageAt(page, "/project-builder#virtual-build");
  await page.getByRole("button", {name:/Try an 800/}).click();
  await ready(page.getByText(/3D isn’t available/));
  await ready(page.getByRole("img",{name:/conceptual space diagram/i}));
  await ready(page.getByRole("link",{name:"Continue to project review"}));
  console.log("WebGL-disabled fallback passed");
  await context.close();
} finally {
  await browser.close();
}
