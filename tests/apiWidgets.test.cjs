const assert = require("node:assert/strict");
const { test } = require("node:test");
const teams = require("@microsoft/teams-js");
const { createHarness } = require("./helpers/widgetHarness.cjs");

const supported = (namespace, overrides = {}) => ({ ...namespace, isSupported: () => true, ...overrides });

function createWidgets(overrides = {}, lifecycle = { beforeSuspend: async () => {}, onResume() {} }) {
  const harness = createHarness({ sdk: { ...teams, ...overrides } });
  harness.load("apiWidgets").initializeApiWidgets(lifecycle);
  return harness;
}

test("SDK-missing APIs remain discoverable but disabled with an upgrade explanation", () => {
  const harness = createWidgets();
  for (const name of [
    "app.registerOnContextChangeHandler",
    "mouseRelay.enableMouseRelayCapability",
    "mouseRelay.disableMouseRelayCapability",
    "shortcutRelay.enableShortcutRelayCapability",
  ]) {
    const button = harness.elements.get(`button-${name}`);
    assert.equal(button.disabled, true);
    assert.match(button.title, /Upgrade TeamsJS/);
    assert.ok(harness.elements.get(`textarea-${name}`));
  }
});

test("the full playground renders legacy and new widgets together and preserves lifecycle context saving", async () => {
  let suspend;
  const context = {
    app: {
      theme: "default",
      appId: Object.assign(new teams.AppId("11111111-1111-4111-8111-111111111111"), {
        appIdAsString: "11111111-1111-4111-8111-111111111111",
      }),
    },
  };
  const harness = createHarness({
    sdk: {
      ...teams,
      app: {
        ...teams.app,
        initialize: async () => {},
        notifyAppLoaded() {},
        notifySuccess: async () => {},
        notifyFailure: (request) => { throw new Error(request.message); },
        registerOnThemeChangeHandler() {},
        getContext: async () => context,
        lifecycle: {
          ...teams.app.lifecycle,
          registerBeforeSuspendOrTerminateHandler: (handler) => { suspend = handler; },
        },
      },
      teamsCore: { ...teams.teamsCore, registerBeforeUnloadHandler() {}, registerOnLoadHandler() {} },
    },
  });
  const modal = new harness.Element();
  modal.id = "myModal";
  const close = new harness.Element();
  close.id = "close";
  close.classList.add("close");
  const cacheToggle = new harness.Element("button");
  cacheToggle.id = "cache-mode-toggle";
  harness.load("app").renderPage(new URLSearchParams(), "Playground");
  await Promise.resolve();
  await Promise.resolve();
  assert.ok(harness.elements.get("button-app.getContext"));
  assert.ok(harness.elements.get("button-getContext"));
  assert.ok(harness.elements.get("button-store.openFullStore"));
  assert.ok(harness.elements.get("button-registerUserSettingsChangeHandler"));
  assert.ok(harness.container.children.every((child) => child.tagName === "DETAILS"));
  assert.equal(harness.errors.length, 0);
  await harness.click("app.lifecycle.registerBeforeSuspendOrTerminateHandler");
  await suspend();
  assert.equal(JSON.parse(harness.storage.get("app-context")).app.theme, "default");
  cacheToggle.onclick();
  let acknowledged = false;
  suspend().then(() => { acknowledged = true; });
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(harness.location.reloads, 1);
  assert.equal(harness.storage.get("isUnloading"), "true");
  assert.equal(acknowledged, false, "reload-on-unload must wait for the reloaded page's acknowledgement");
});

test("URL dialog workflow uses editable defaults and displays child messages and submissions", async () => {
  let submitHandler;
  let messageHandler;
  const calls = [];
  const harness = createWidgets({
    dialog: {
      ...teams.dialog,
      url: supported(teams.dialog.url, {
        open: (info, submit, message) => {
          calls.push(info);
          submitHandler = submit;
          messageHandler = message;
        },
        submit: (result, appIds) => calls.push({ result, appIds }),
        parentCommunication: supported(teams.dialog.url.parentCommunication, {
          sendMessageToDialog: (message) => messageHandler(message),
        }),
      }),
    },
  });
  await harness.click("dialog.url.open");
  assert.equal(calls[0].url, "https://example.test/custom/frame.html?displayname=Dialog");
  await harness.click("dialog.url.parentCommunication.sendMessageToDialog");
  assert.equal(JSON.parse(harness.output("dialog.url.open")).message.message, "Hello from the opener");
  submitHandler({ result: { value: "submitted" } });
  assert.equal(JSON.parse(harness.output("dialog.url.open")).result.value, "submitted");
  harness.elements.get("input-dialog.url.submit-1").value = '["another-app"]';
  await harness.click("dialog.url.submit");
  assert.equal(calls[1].result.message, "Hello from the dialog");
  assert.equal(calls[1].appIds[0], "another-app");
});

test("store requests convert app IDs to SDK AppId values and resolve a blank ID from context", async () => {
  const calls = [];
  const appId = new teams.AppId("11111111-1111-4111-8111-111111111111");
  const harness = createWidgets({
    app: { ...teams.app, getContext: async () => ({ app: { appId } }) },
    store: supported(teams.store, {
      openAppDetail: async (params) => calls.push(params),
      openInContextStore: async (params) => calls.push(params),
    }),
    appInstallDialog: supported(teams.appInstallDialog, {
      openAppInstallDialog: async (params) => calls.push(params),
    }),
  });
  await harness.click("store.openAppDetail");
  assert.equal(calls[0].appId, appId);
  harness.elements.get("input-store.openInContextStore-1").value = '["22222222-2222-4222-8222-222222222222"]';
  await harness.click("store.openInContextStore");
  assert.equal(calls[1].filteredOutAppIds[0].toString(), "22222222-2222-4222-8222-222222222222");
  assert.ok(calls[1].filteredOutAppIds[0] instanceof teams.AppId);
  await harness.click("appInstallDialog.openAppInstallDialog");
  assert.equal(calls[2].appId, appId.toString());
});

test("file workflows use channel context, surface callback errors, and require deletion confirmation", async () => {
  let deleted = 0;
  let fetchedChannel;
  const harness = createWidgets({
    app: { ...teams.app, getContext: async () => ({ channel: { id: "current-channel" } }) },
    files: {
      ...teams.files,
      getCloudStorageFolders: (channel, callback) => {
        fetchedChannel = channel;
        callback({ errorCode: 1000, message: "Permission denied" });
      },
      deleteCloudStorageFolder: (channel, folder, callback) => {
        assert.equal(channel, "current-channel");
        assert.equal(folder.folderId, "folder-id");
        deleted++;
        callback(null, true);
      },
    },
  });
  await harness.click("files.getCloudStorageFolders");
  assert.equal(fetchedChannel, "current-channel");
  assert.equal(JSON.parse(harness.output("files.getCloudStorageFolders")).message, "Permission denied");
  await harness.click("files.deleteCloudStorageFolder");
  assert.equal(deleted, 0);
  assert.match(harness.output("files.deleteCloudStorageFolder"), /Confirm removal/);
  harness.elements.get("input-files.deleteCloudStorageFolder-1").value = '{"folderId":"folder-id"}';
  harness.elements.get("input-files.deleteCloudStorageFolder-2").checked = true;
  await harness.click("files.deleteCloudStorageFolder");
  assert.equal(deleted, 1);
  assert.equal(JSON.parse(harness.output("files.deleteCloudStorageFolder")).isFolderDeleted, true);
});

test("profile requests use the current user and a real button anchor rather than a JSON rectangle", async () => {
  let request;
  const harness = createWidgets({
    app: { ...teams.app, getContext: async () => ({ user: { id: "current-user" } }) },
    profile: supported(teams.profile, { showProfile: async (value) => { request = value; } }),
  });
  await harness.click("profile.showProfile");
  assert.equal(request.persona.identifiers.AadObjectId, "current-user");
  assert.equal(request.targetElementBoundingRect.x, 10);
  assert.equal(request.triggerType, "Press");
});

test("lifecycle widgets retain the app's suspension and resume behavior", async () => {
  let beforeSuspend;
  let onResume;
  const calls = [];
  const harness = createWidgets({
    app: {
      ...teams.app,
      lifecycle: {
        registerBeforeSuspendOrTerminateHandler: (handler) => { beforeSuspend = handler; },
        registerOnResumeHandler: (handler) => { onResume = handler; },
      },
    },
  }, {
    beforeSuspend: async () => calls.push("save context"),
    onResume: (context) => calls.push(context.contentUrl.href),
  });
  await harness.click("app.lifecycle.registerBeforeSuspendOrTerminateHandler");
  await harness.click("app.lifecycle.registerOnResumeHandler");
  await beforeSuspend();
  assert.equal(calls[0], "save context");
  onResume({ entityId: "page", contentUrl: new URL("https://example.test/page") });
  assert.equal(calls[1], "https://example.test/page");
  assert.equal(JSON.parse(harness.output("app.lifecycle.registerOnResumeHandler")).event, "resume");
});

test("host-requested logging returns the entered content and telemetry only acquires its port", async () => {
  let getLogs;
  let port;
  const harness = createWidgets({
    logs: supported(teams.logs, { registerGetLogHandler: (handler) => { getLogs = handler; } }),
    messageChannels: {
      ...teams.messageChannels,
      telemetry: supported(teams.messageChannels.telemetry, { getTelemetryPort: async () => port }),
    },
  });
  harness.elements.get("input-logs.registerGetLogHandler-0").value = "diagnostic content";
  await harness.click("logs.registerGetLogHandler");
  assert.equal(getLogs(), "diagnostic content");
  assert.equal(JSON.parse(harness.output("logs.registerGetLogHandler")).event, "log.request");
  port = new harness.MessagePort();
  await harness.click("messageChannels.telemetry.getTelemetryPort");
  assert.equal(JSON.parse(harness.output("messageChannels.telemetry.getTelemetryPort")).receivedMessagePort, true);
});
