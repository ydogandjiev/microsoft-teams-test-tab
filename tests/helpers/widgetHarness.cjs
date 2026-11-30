const { readFileSync } = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const ts = require("typescript");

function createHarness({ sdk = {}, delay, search = true } = {}) {
  const elements = new Map();
  const timers = [];
  const errors = [];
  class Element {
    constructor(tagName = "div") {
      this.tagName = tagName.toUpperCase();
      this.children = [];
      this.dataset = {};
      this.style = {};
      this.listeners = {};
      this.value = "";
      this.checked = false;
      this.open = false;
      this.hidden = false;
      this.valid = true;
      this.validationReports = 0;
      this.classes = new Set();
      this.classList = { add: (...names) => names.forEach((name) => this.classes.add(name)) };
    }
    set id(value) { this._id = value; elements.set(value, this); }
    get id() { return this._id; }
    appendChild(child) { return this.insertBefore(child, null); }
    insertBefore(child, next) {
      child.remove?.();
      const index = next ? this.children.indexOf(next) : this.children.length;
      this.children.splice(index, 0, child);
      child.parentElement = this;
      return child;
    }
    remove() {
      if (this.parentElement) {
        const siblings = this.parentElement.children;
        siblings.splice(siblings.indexOf(this), 1);
        this.parentElement = null;
      }
    }
    setAttribute(name, value) { if (name === "id") this.id = value; else this[name] = value; }
    addEventListener(name, callback) { this.listeners[name] = callback; }
    get valueAsNumber() { return Number(this.value); }
    setCustomValidity(message) { this.valid = !message; }
    reportValidity() { this.validationReports++; return this.valid; }
    getBoundingClientRect() { return { x: 10, y: 20, width: 100, height: 40 }; }
    querySelector(selector) {
      for (const child of this.children) {
        if (selector.startsWith(".") && child.classes?.has(selector.slice(1))) return child;
        const nested = child.querySelector?.(selector);
        if (nested) return nested;
      }
      return null;
    }
  }
  class MessagePort {}
  const body = new Element("body");
  const documentElement = new Element("html");
  const storage = new Map();
  const location = { href: "https://example.test/custom/index.html", reloads: 0, reload() { this.reloads++; } };
  const searchInput = new Element("input");
  if (search) searchInput.id = "searchInput";
  const delayInput = delay === undefined ? undefined : new Element("input");
  if (delayInput) { delayInput.id = "apiDelayInput"; delayInput.value = delay; }
  const context = vm.createContext({
    console: { error: (...args) => errors.push(args), log() {} },
    Error,
    URL,
    Blob,
    MessagePort,
    HTMLInputElement: Element,
    HTMLTextAreaElement: Element,
    localStorage: {
      getItem: (key) => storage.get(key) || null,
      setItem: (key, value) => storage.set(key, value),
      removeItem: (key) => storage.delete(key),
    },
    document: {
      body,
      documentElement,
      addEventListener() {},
      createElement: (tag) => new Element(tag),
      createTextNode: (text) => ({ textContent: text }),
      getElementById: (id) => elements.get(id) || null,
      getElementsByClassName: (name) => [...elements.values()].filter((element) => element.classes.has(name)),
      querySelectorAll: (selector) => selector === "body > .moduleContainer"
        ? body.children.filter((child) => child.classes.has("moduleContainer")) : [],
    },
    window: { location },
    setTimeout: (callback, milliseconds) => timers.push({ callback, milliseconds }),
  });
  const modules = new Map();
  function load(name) {
    if (modules.has(name)) return modules.get(name);
    const exports = {};
    modules.set(name, exports);
    const requireModule = (request) => {
      if (request === "@microsoft/teams-js") return sdk;
      if (request === "./utils") return load("utils");
      if (request === "./apiWidgets") return load("apiWidgets");
      if (request === "./theme") return load("theme");
      if (request === "./jsonUtils") return { renderJson() {} };
      throw new Error(`Unexpected import ${request}`);
    };
    const source = ts.transpileModule(
      readFileSync(path.join(__dirname, "../../src", `${name}.ts`), "utf8"),
      { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2017 } }
    ).outputText;
    vm.runInContext(`(function(exports, require) {\n${source}\n})`, context)(exports, requireModule);
    return exports;
  }
  const utils = load("utils");
  body.appendChild(utils.container);
  return {
    ...utils,
    elements, timers, errors, body, storage, location, searchInput, delayInput, Element, MessagePort,
    load,
    click: (name) => elements.get(`button-${name}`).listeners.click(),
    output: (name) => elements.get(`textarea-${name}`).value,
    section: (name) => utils.container.children.find((child) => child.dataset.namespace === name),
    filter: (text) => { searchInput.value = text; searchInput.listeners.input(); },
  };
}

module.exports = { createHarness };
