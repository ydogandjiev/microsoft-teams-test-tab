const assert = require("node:assert/strict");
const { test } = require("node:test");
const { createHarness } = require("./helpers/widgetHarness.cjs");

function createWidget(config, delay) {
  const harness = createHarness({ delay });
  harness.addModule({ name: "test", initializedRequired: true, ...config });
  return {
    ...harness,
    click: () => harness.click("test"),
  };
}

test("action waits five seconds and retains click-time delay and arguments", async () => {
  const calls = [];
  const widget = createWidget({
    inputs: [{ name: "argument", type: "string" }],
    action: (value) => calls.push(value),
  }, "5");
  const input = widget.elements.get("input-test-0");
  input.value = "original";
  const pending = widget.click();
  assert.deepEqual(calls, []);
  assert.equal(widget.timers[0].milliseconds, 5000);
  widget.delayInput.value = "10";
  input.value = "changed";
  widget.timers[0].callback();
  await pending;
  assert.deepEqual(calls, ["original"]);
});

test("onClick waits for a fractional delay and still writes its result", async () => {
  let calls = 0;
  const widget = createWidget({
    hasOutput: true,
    onClick: async () => { calls++; return "result"; },
  }, "0.5");
  const pending = widget.click();
  assert.equal(calls, 0);
  assert.equal(widget.timers[0].milliseconds, 500);
  widget.timers[0].callback();
  await pending;
  assert.equal(calls, 1);
  assert.equal(widget.elements.get("textarea-test").value, "result");
});

test("zero delay and pages without a delay control invoke synchronously", async () => {
  for (const delay of ["0", undefined]) {
    let calls = 0;
    const widget = createWidget({ action: () => calls++ }, delay);
    const pending = widget.click();
    assert.equal(calls, 1);
    assert.equal(widget.timers.length, 0);
    await pending;
  }
});

test("invalid delay reports validation and does not invoke or schedule the API", async () => {
  let calls = 0;
  const widget = createWidget({ action: () => calls++ }, "-1");
  widget.delayInput.valid = false;
  await widget.click();
  assert.equal(widget.delayInput.validationReports, 1);
  assert.equal(calls, 0);
  assert.equal(widget.timers.length, 0);
});

test("groups modern and legacy widgets together and filters collapsed namespaces", () => {
  const harness = createHarness();
  for (const name of ["pages.currentApp.navigateTo", "navigateToTab", "app.getContext"]) {
    harness.addModule({ name, initializedRequired: true });
  }
  const pages = harness.section("pages");
  assert.equal(pages.open, false);
  assert.equal(pages.children[1].children.length, 2);
  harness.filterHandler();
  harness.filter("  NAVIGATETOTAB  ");
  assert.equal(pages.open, true);
  assert.equal(pages.hidden, false);
  assert.equal(pages.children[1].children[0].hidden, true);
  assert.equal(harness.section("app").hidden, true);
  harness.addModule({ name: "pages.getConfig", initializedRequired: true });
  assert.equal(pages.children[1].children[2].hidden, true, "late widgets respect the active filter");
  harness.filter("pages");
  assert.equal(pages.children[1].children[0].hidden, false);
  assert.equal(pages.children[1].children[1].hidden, false);
  harness.filter("");
  assert.equal(pages.open, false, "clearing search restores the collapsed state");
  assert.equal(harness.section("app").open, true);
});

test("includes static browser cards in collapsible filtered sections without recreating them", () => {
  const harness = createHarness();
  const grid = new harness.Element();
  grid.classList.add("moduleContainer");
  const card = new harness.Element();
  const title = new harness.Element();
  title.classList.add("sectionTitle");
  title.textContent = "Download";
  card.appendChild(title);
  grid.appendChild(card);
  harness.body.appendChild(grid);
  harness.filterHandler();
  const browser = harness.section("Browser and page");
  assert.equal(browser.children[1].children[0], card);
  assert.equal(harness.body.children.includes(grid), false);
  harness.filter("download");
  assert.equal(browser.open, true);
  assert.equal(card.hidden, false);
  harness.filter("not-a-widget");
  assert.equal(browser.hidden, true);
});

test("shows defaults, rejects invalid JSON visibly, and retains input for correction", async () => {
  let called = false;
  const harness = createWidget({
    inputs: [
      { type: "object", name: "request", defaultValue: '{"value":1}' },
      { type: "string", name: "message", defaultValue: "hello" },
    ],
    action: () => { called = true; },
  });
  const input = harness.elements.get("input-test-0");
  assert.equal(input.value, '{"value":1}');
  assert.equal(harness.elements.get("input-test-1").value, "hello");
  input.value = "{invalid";
  await harness.click();
  assert.equal(called, false);
  assert.equal(input.validationReports, 1);
  assert.equal(input.value, "{invalid");
  input.value = '{"value":2}';
  await harness.click();
  assert.equal(called, true);
  assert.equal(input.valid, true);
});

test("unsupported capabilities do not invoke APIs and rejected requests display their error", async () => {
  let called = false;
  const unsupported = createWidget({
    hasOutput: true,
    isSupported: () => false,
    action: () => { called = true; },
  });
  await unsupported.click();
  assert.equal(called, false);
  assert.match(unsupported.output("test"), /not supported/);
  const rejected = createWidget({
    hasOutput: true,
    action: async () => { throw new Error("Permission denied"); },
  });
  await rejected.click();
  assert.equal(JSON.parse(rejected.output("test")).message, "Permission denied");
  assert.equal(rejected.errors.length, 1);
});
