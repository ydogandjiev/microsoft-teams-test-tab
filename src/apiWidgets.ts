import * as teams from "@microsoft/teams-js";
import { addModule } from "./utils";
import { moduleConfig } from "./moduleConfig.interface";

type Output = (value: unknown) => void;
interface LifecycleHandlers {
  beforeSuspend: () => Promise<void>;
  onResume: (context: teams.ResumeContext) => void;
}

// Keep newer widgets discoverable without requiring an upgrade of the bundled SDK.
const sdk: typeof teams & {
  app: typeof teams.app & {
    registerOnContextChangeHandler?: (handler: (context: teams.app.Context) => void) => void;
  };
  mouseRelay?: {
    isSupported: () => boolean;
    enableMouseRelayCapability: () => Promise<void>;
    disableMouseRelayCapability: () => void;
  };
  shortcutRelay?: {
    isSupported: () => boolean;
    enableShortcutRelayCapability: () => Promise<void>;
  };
} = teams;

const sdkUnavailable = "Unavailable in the bundled TeamsJS SDK. Upgrade TeamsJS to enable this widget.";
const firstParty = "Internal API. Requires a Microsoft-owned app (isMicrosoftOwned: true).";
const dialogFrame = "Run inside a URL dialog opened by this app.";

function widget(config: Omit<moduleConfig, "initializedRequired" | "hasOutput">) {
  addModule({
    ...config,
    initializedRequired: true,
    hasOutput: true,
  });
}

function jsonInput<T>(name: string, value: T) {
  return { type: "object", name, defaultValue: JSON.stringify(value, null, 2) };
}

function textInput(name: string, value = "") {
  return { type: "string", name, defaultValue: value };
}

async function report(output: Output, result: unknown, voidMessage = "Completed") {
  const value = await result;
  output(value === undefined ? voidMessage : value);
}

function listen(output: Output, register: (handler: Output) => void) {
  output("Handler registered; waiting for an event.");
  register((value) => output({ receivedAt: new Date().toISOString(), value }));
}

async function channelIdOrCurrent(value: string) {
  if (value.trim()) {
    return value.trim();
  }
  const context = await teams.app.getContext();
  if (!context.channel?.id) {
    throw new Error("Enter a channel ID, or run this widget from a channel tab.");
  }
  return context.channel.id;
}

async function appIdOrCurrent(value: string) {
  if (value.trim()) {
    return new teams.AppId(value.trim());
  }
  const context = await teams.app.getContext();
  if (!context.app.appId) {
    throw new Error("The current app ID is unavailable. Enter an app ID.");
  }
  return context.app.appId;
}

export function initializeApiWidgets(lifecycle: LifecycleHandlers) {
  widget({
    name: "app.notifyExpectedFailure",
    description: "Reports an expected initialization failure to the host. This may change the host's loading/error UI.",
    inputs: [jsonInput<teams.app.IExpectedFailureRequest>("request", {
      reason: teams.app.ExpectedFailureReason.Other,
      message: "Expected failure from the SDK playground",
    })],
    action: (request: teams.app.IExpectedFailureRequest, output: Output) =>
      report(output, teams.app.notifyExpectedFailure(request), "Notification sent (no host acknowledgement)."),
  });

  widget({
    name: "app.registerHostToAppPerformanceMetricsHandler",
    description: "Register, then run another API to inspect host-to-app message timing.",
    action: (output: Output) => listen(output, teams.app.registerHostToAppPerformanceMetricsHandler),
  });

  widget({
    name: "app.registerOnContextChangeHandler",
    description: "Internal API. Observe context updates while the tab remains mounted.",
    unavailableReason: sdk.app.registerOnContextChangeHandler ? undefined : sdkUnavailable,
    action: (output: Output) => listen(output, sdk.app.registerOnContextChangeHandler),
  });

  widget({
    name: "app.lifecycle.registerBeforeSuspendOrTerminateHandler",
    description: "Requires host tab caching. Preserves this app's existing context-save and reload-on-unload behavior.",
    action: (output: Output) => {
      teams.app.lifecycle.registerBeforeSuspendOrTerminateHandler(async () => {
        try {
          await lifecycle.beforeSuspend();
          output({ event: "beforeSuspendOrTerminate", receivedAt: new Date().toISOString() });
        } catch (error) {
          console.error("Unable to prepare the tab for suspension.", error);
          output(error);
        }
      });
      output("Handler registered; navigate away to exercise suspension or termination.");
    },
  });

  widget({
    name: "app.lifecycle.registerOnResumeHandler",
    description: "Requires host tab caching. Preserves re-navigation and the app's normal load notifications.",
    action: (output: Output) => {
      teams.app.lifecycle.registerOnResumeHandler((context) => {
        output({ event: "resume", entityId: context.entityId, contentUrl: context.contentUrl.href });
        lifecycle.onResume(context);
      });
      output("Handler registered; return to this tab after it has been suspended.");
    },
  });

  widget({
    name: "appInstallDialog.openAppInstallDialog",
    isSupported: teams.appInstallDialog.isSupported,
    inputs: [textInput("appId (blank = current app)")],
    action: async (appId: string, output: Output) =>
      report(output, teams.appInstallDialog.openAppInstallDialog({ appId: (await appIdOrCurrent(appId)).toString() })),
  });

  widget({
    name: "chat.openChat",
    isSupported: teams.chat.isSupported,
    inputs: [jsonInput<teams.chat.OpenSingleChatRequest>("request", { user: "", message: "Hello from the SDK playground" })],
    action: (request: teams.chat.OpenSingleChatRequest, output: Output) => report(output, teams.chat.openChat(request)),
  });

  const urlDialog: teams.UrlDialogInfo = {
    url: new URL("frame.html?displayname=Dialog", window.location.href).href,
    title: "SDK playground dialog",
    size: { width: 600, height: 600 },
  };
  const adaptiveDialog: teams.AdaptiveCardDialogInfo = {
    title: "SDK playground Adaptive Card",
    size: { width: 500, height: 400 },
    card: JSON.stringify({
      type: "AdaptiveCard",
      version: "1.5",
      body: [
        { type: "TextBlock", text: "SDK playground dialog" },
        { type: "Input.Text", id: "message", placeholder: "Enter a result" },
      ],
      actions: [{ type: "Action.Submit", title: "Submit" }],
    }),
  };

  widget({
    name: "dialog.url.open",
    isSupported: teams.dialog.url.isSupported,
    description: "Opens this playground as a dialog. Use the child dialog's messaging and submit widgets; results appear here.",
    inputs: [jsonInput("dialogInfo", urlDialog)],
    action: (info: teams.UrlDialogInfo, output: Output) => {
      output("Opening dialog; waiting for a message or submission.");
      teams.dialog.url.open(info,
        (result) => output({ event: "submit", ...result }),
        (message: unknown) => output({ event: "messageFromDialog", message }));
    },
  });

  widget({
    name: "dialog.url.submit",
    isSupported: teams.dialog.url.isSupported,
    description: `${dialogFrame} Closes it and returns a result to the opener.`,
    inputs: [
      jsonInput("result", { message: "Hello from the dialog" }),
      jsonInput<string[]>("appIds (empty = opener)", []),
    ],
    action: (result: object, appIds: string[], output: Output) =>
      report(output, teams.dialog.url.submit(result, appIds.length ? appIds : undefined), "Submission sent."),
  });

  widget({
    name: "dialog.url.bot.open",
    isSupported: teams.dialog.url.bot.isSupported,
    description: "Requires a valid completionBotId for the bot that receives the submitted result.",
    inputs: [jsonInput<teams.BotUrlDialogInfo>("dialogInfo", { ...urlDialog, completionBotId: "" })],
    action: (info: teams.BotUrlDialogInfo, output: Output) => {
      output("Opening bot dialog; waiting for a message or submission.");
      teams.dialog.url.bot.open(info,
        (result) => output({ event: "submit", ...result }),
        (message: unknown) => output({ event: "messageFromDialog", message }));
    },
  });

  widget({
    name: "dialog.adaptiveCard.open",
    isSupported: teams.dialog.adaptiveCard.isSupported,
    inputs: [jsonInput("dialogInfo", adaptiveDialog)],
    action: (info: teams.AdaptiveCardDialogInfo, output: Output) => {
      output("Opening Adaptive Card; waiting for submission.");
      teams.dialog.adaptiveCard.open(info, output);
    },
  });

  widget({
    name: "dialog.adaptiveCard.bot.open",
    isSupported: teams.dialog.adaptiveCard.bot.isSupported,
    description: "Requires a valid completionBotId for the bot that receives the submitted result.",
    inputs: [jsonInput<teams.BotAdaptiveCardDialogInfo>("dialogInfo", { ...adaptiveDialog, completionBotId: "" })],
    action: (info: teams.BotAdaptiveCardDialogInfo, output: Output) => {
      output("Opening bot Adaptive Card; waiting for submission.");
      teams.dialog.adaptiveCard.bot.open(info, output);
    },
  });

  widget({
    name: "dialog.update.resize",
    isSupported: teams.dialog.update.isSupported,
    description: dialogFrame,
    inputs: [jsonInput<teams.DialogSize>("size", { width: 700, height: 600 })],
    action: (size: teams.DialogSize, output: Output) =>
      report(output, teams.dialog.update.resize(size), "Resize requested (no host acknowledgement)."),
  });

  widget({
    name: "dialog.url.parentCommunication.registerOnMessageFromParent",
    isSupported: teams.dialog.url.parentCommunication.isSupported,
    description: `${dialogFrame} Register before sending a message from the opener.`,
    action: (output: Output) => listen(output, teams.dialog.url.parentCommunication.registerOnMessageFromParent),
  });

  widget({
    name: "dialog.url.parentCommunication.sendMessageToDialog",
    isSupported: teams.dialog.url.parentCommunication.isSupported,
    description: "Run in the opener after opening a URL dialog and registering its parent-message handler.",
    inputs: [jsonInput("message", { message: "Hello from the opener" })],
    action: (message: object, output: Output) => report(output,
      teams.dialog.url.parentCommunication.sendMessageToDialog(message), "Message sent (no host acknowledgement)."),
  });

  widget({
    name: "dialog.url.parentCommunication.sendMessageToParentFromDialog",
    isSupported: teams.dialog.url.parentCommunication.isSupported,
    description: `${dialogFrame} The message appears in the opener's dialog.url.open output.`,
    inputs: [jsonInput("message", { message: "Hello from the dialog" })],
    action: (message: object, output: Output) => report(output,
      teams.dialog.url.parentCommunication.sendMessageToParentFromDialog(message), "Message sent (no host acknowledgement)."),
  });

  widget({
    name: "geoLocation.getCurrentLocation",
    isSupported: teams.geoLocation.isSupported,
    description: "Requires the host's location feature and the user's location permission.",
    action: (output: Output) => report(output, teams.geoLocation.getCurrentLocation()),
  });

  widget({
    name: "geoLocation.hasPermission",
    isSupported: teams.geoLocation.isSupported,
    action: (output: Output) => report(output, teams.geoLocation.hasPermission()),
  });

  widget({
    name: "geoLocation.map.chooseLocation",
    isSupported: teams.geoLocation.map.isSupported,
    action: (output: Output) => report(output, teams.geoLocation.map.chooseLocation()),
  });

  widget({
    name: "geoLocation.map.showLocation",
    isSupported: teams.geoLocation.map.isSupported,
    description: "Paste a location returned by chooseLocation or getCurrentLocation.",
    inputs: [jsonInput<teams.geoLocation.Location>("location", { latitude: 0, longitude: 0 })],
    action: (location: teams.geoLocation.Location, output: Output) => report(output, teams.geoLocation.map.showLocation(location)),
  });

  widget({
    name: "media.hasPermission",
    description: "Checks media permission using the host permission service.",
    action: (output: Output) => report(output, teams.media.hasPermission()),
  });

  widget({
    name: "pages.currentApp.navigateTo",
    isSupported: teams.pages.currentApp.isSupported,
    inputs: [jsonInput<teams.pages.currentApp.NavigateWithinAppParams>("params", { pageId: "", subPageId: "" })],
    action: (params: teams.pages.currentApp.NavigateWithinAppParams, output: Output) =>
      report(output, teams.pages.currentApp.navigateTo(params)),
  });

  widget({
    name: "pages.currentApp.navigateToDefaultPage",
    isSupported: teams.pages.currentApp.isSupported,
    action: (output: Output) => report(output, teams.pages.currentApp.navigateToDefaultPage()),
  });

  widget({
    name: "pages.tabs.navigateToTab",
    isSupported: teams.pages.tabs.isSupported,
    description: "Paste a TabInstance from the existing getTabInstances widget.",
    inputs: [jsonInput<teams.TabInstance>("tabInstance", { tabName: "", entityId: "", channelId: "", teamId: "" })],
    action: (tab: teams.TabInstance, output: Output) => report(output, teams.pages.tabs.navigateToTab(tab)),
  });

  widget({
    name: "profile.showProfile",
    isSupported: teams.profile.isSupported,
    description: "Leave the UPN blank to show the current user's profile. The card is anchored to this widget's button.",
    inputs: [textInput("userPrincipalName (blank = current user)")],
    action: async (upn: string, output: Output) => {
      const identifiers = upn.trim() ? { Upn: upn.trim() } : { AadObjectId: (await teams.app.getContext()).user?.id };
      if (!identifiers.Upn && !identifiers.AadObjectId) {
        throw new Error("The current user ID is unavailable. Enter a user principal name.");
      }
      const target = document.getElementById("button-profile.showProfile");
      await report(output, teams.profile.showProfile({
        persona: { identifiers },
        targetElementBoundingRect: target.getBoundingClientRect(),
        triggerType: "Press",
      }));
    },
  });

  widget({
    name: "search.unregisterHandlers",
    isSupported: teams.search.isSupported,
    description: "Clears the handlers installed by search.registerHandlers. Search requires SearchQuery.Read.User in the manifest.",
    action: (output: Output) => report(output, teams.search.unregisterHandlers(), "Search handlers unregistered."),
  });

  widget({
    name: "mouseRelay.enableMouseRelayCapability",
    description: "Desktop only. Relays mouse navigation buttons to the host.",
    isSupported: sdk.mouseRelay?.isSupported,
    unavailableReason: sdk.mouseRelay?.enableMouseRelayCapability ? undefined : sdkUnavailable,
    action: (output: Output) => report(output, sdk.mouseRelay.enableMouseRelayCapability(), "Mouse relay enabled."),
  });

  widget({
    name: "mouseRelay.disableMouseRelayCapability",
    description: "Desktop only. Stops relaying mouse navigation buttons.",
    isSupported: sdk.mouseRelay?.isSupported,
    unavailableReason: sdk.mouseRelay?.disableMouseRelayCapability ? undefined : sdkUnavailable,
    action: (output: Output) => report(output, sdk.mouseRelay.disableMouseRelayCapability(), "Mouse relay disabled."),
  });

  widget({
    name: "shortcutRelay.enableShortcutRelayCapability",
    description: "Relays host keyboard shortcuts while focus is inside the tab.",
    isSupported: sdk.shortcutRelay?.isSupported,
    unavailableReason: sdk.shortcutRelay?.enableShortcutRelayCapability ? undefined : sdkUnavailable,
    action: (output: Output) => report(output, sdk.shortcutRelay.enableShortcutRelayCapability(), "Keyboard shortcut relay enabled."),
  });

  widget({
    name: "logs.registerGetLogHandler",
    isSupported: teams.logs.isSupported,
    description: `${firstParty} Requires enableLoggingAPIs. Register, then collect diagnostic logs through Teams.`,
    inputs: [textInput("log content", "SDK playground diagnostic log")],
    action: (content: string, output: Output) => {
      teams.logs.registerGetLogHandler(() => {
        output({ event: "log.request", returnedCharacters: content.length, receivedAt: new Date().toISOString() });
        return content;
      });
      output("Log handler registered; waiting for the host to request logs.");
    },
  });

  widget({
    name: "messageChannels.telemetry.getTelemetryPort",
    isSupported: teams.messageChannels.telemetry.isSupported,
    description: `${firstParty} Requests the host telemetry MessagePort without sending test telemetry or closing the SDK-cached port.`,
    action: async (output: Output) => {
      const port = await teams.messageChannels.telemetry.getTelemetryPort();
      output({ receivedMessagePort: port instanceof MessagePort });
    },
  });

  widget({
    name: "store.openFullStore",
    isSupported: teams.store.isSupported,
    description: `${firstParty} Opens the Teams app store, not marketplace.`,
    inputs: [jsonInput<teams.store.OpenFullStoreParams>("params", {})],
    action: (params: teams.store.OpenFullStoreParams, output: Output) => report(output, teams.store.openFullStore(params)),
  });

  widget({
    name: "store.openAppDetail",
    isSupported: teams.store.isSupported,
    description: firstParty,
    inputs: [textInput("appId (blank = current app)")],
    action: async (appId: string, output: Output) =>
      report(output, teams.store.openAppDetail({ appId: await appIdOrCurrent(appId) })),
  });

  widget({
    name: "store.openInContextStore",
    isSupported: teams.store.isSupported,
    description: firstParty,
    inputs: [
      jsonInput<Omit<teams.store.OpenInContextStoreParams, "filteredOutAppIds">>("params", {
        appCapability: "Tab",
        installationScope: "Personal",
      }),
      jsonInput<string[]>("filteredOutAppIds", []),
    ],
    action: (params: Omit<teams.store.OpenInContextStoreParams, "filteredOutAppIds">, appIds: string[], output: Output) =>
      report(output, teams.store.openInContextStore({ ...params, filteredOutAppIds: appIds.map((id) => new teams.AppId(id)) })),
  });

  widget({
    name: "store.openSpecificStore",
    isSupported: teams.store.isSupported,
    description: firstParty,
    inputs: [jsonInput<teams.store.OpenSpecificStoreParams>("params", { collectionId: "" })],
    action: (params: teams.store.OpenSpecificStoreParams, output: Output) => report(output, teams.store.openSpecificStore(params)),
  });

  widget({
    name: "files.getExternalProviders",
    description: `${firstParty} Provider availability depends on host and tenant settings.`,
    inputs: [{ type: "boolean", name: "excludeAddedProviders", defaultValue: false }],
    action: (exclude: boolean, output: Output) => new Promise<void>((resolve, reject) => {
      teams.files.getExternalProviders(exclude, (error, providers) => {
        if (error) {
          reject(error);
        } else {
          output(providers);
          resolve();
        }
      });
    }),
  });

  const channelInput = () => textInput("channelId (blank = current channel)");
  widget({
    name: "files.getCloudStorageFolders",
    description: `${firstParty} Returns channel folders to use in the contents and deletion widgets.`,
    inputs: [channelInput()],
    action: async (channelId: string, output: Output) => {
      const id = await channelIdOrCurrent(channelId);
      return new Promise<void>((resolve, reject) => {
        teams.files.getCloudStorageFolders(id, (error, folders) => {
          if (error) {
            reject(error);
          } else {
            output(folders);
            resolve();
          }
        });
      });
    },
  });

  const folder: teams.files.CloudStorageFolder = {
    id: "",
    title: "",
    folderId: "",
    providerType: teams.files.CloudStorageProviderType.Sharepoint,
    providerCode: teams.files.CloudStorageProvider.SharePoint,
    ownerDisplayName: "",
  };
  widget({
    name: "files.getCloudStorageFolderContents",
    description: `${firstParty} Paste a folder returned by getCloudStorageFolders, or a subdirectory returned here.`,
    inputs: [jsonInput("folder", folder), textInput("providerCode", teams.files.CloudStorageProvider.SharePoint)],
    action: (value: teams.files.CloudStorageFolder | teams.files.CloudStorageFolderItem,
      provider: teams.files.CloudStorageProvider, output: Output) => new Promise<void>((resolve, reject) => {
      teams.files.getCloudStorageFolderContents(value, provider, (error, items) => {
        if (error) {
          reject(error);
        } else {
          output(items);
          resolve();
        }
      });
    }),
  });

  widget({
    name: "files.addCloudStorageFolder",
    description: `${firstParty} Opens the host flow to add a cloud-storage folder to the selected channel.`,
    inputs: [channelInput()],
    action: async (channelId: string, output: Output) => {
      const id = await channelIdOrCurrent(channelId);
      return new Promise<void>((resolve, reject) => {
        teams.files.addCloudStorageFolder(id, (error, isFolderAdded, folders) => {
          if (error) {
            reject(error);
          } else {
            output({ isFolderAdded, folders });
            resolve();
          }
        });
      });
    },
  });

  widget({
    name: "files.deleteCloudStorageFolder",
    description: `${firstParty} Removes a folder association from the channel. Paste a folder returned by getCloudStorageFolders.`,
    inputs: [
      channelInput(),
      jsonInput("folderToDelete", folder),
      { type: "boolean", name: "Confirm removal from the channel", defaultValue: false },
    ],
    action: async (channelId: string, value: teams.files.CloudStorageFolder, confirmed: boolean, output: Output) => {
      if (!confirmed) {
        throw new Error("Confirm removal from the channel before deleting the folder association.");
      }
      const id = await channelIdOrCurrent(channelId);
      return new Promise<void>((resolve, reject) => {
        teams.files.deleteCloudStorageFolder(id, value, (error, isFolderDeleted) => {
          if (error) {
            reject(error);
          } else {
            output({ isFolderDeleted });
            resolve();
          }
        });
      });
    },
  });

  widget({
    name: "files.openCloudStorageFile",
    description: `${firstParty} Paste a file returned by getCloudStorageFolderContents. No host acknowledgement is available.`,
    inputs: [
      jsonInput<teams.files.CloudStorageFolderItem>("file", {
        id: "", title: "", isSubdirectory: false, type: "", lastModifiedTime: "", size: 0, objectUrl: "",
      }),
      textInput("providerCode", teams.files.CloudStorageProvider.SharePoint),
      textInput("fileOpenPreference (web or inline)", teams.FileOpenPreference.Web),
    ],
    action: (file: teams.files.CloudStorageFolderItem, provider: teams.files.CloudStorageProvider,
      preference: string, output: Output) => {
      if (preference !== teams.FileOpenPreference.Web && preference !== teams.FileOpenPreference.Inline) {
        throw new Error("fileOpenPreference must be web or inline.");
      }
      teams.files.openCloudStorageFile(file, provider, preference);
      output("Open-file request sent (no host acknowledgement).");
    },
  });

  widget({
    name: "registerUserSettingsChangeHandler",
    namespace: "app",
    description: "Internal API. Register, then change the Teams theme or file-open preference.",
    inputs: [jsonInput<teams.UserSettingTypes[]>("settingTypes", [
      teams.UserSettingTypes.theme,
      teams.UserSettingTypes.fileOpenPreference,
    ])],
    action: (settingTypes: teams.UserSettingTypes[], output: Output) => {
      teams.registerUserSettingsChangeHandler(settingTypes, (settingType, value: unknown) => {
        output({ settingType, value, receivedAt: new Date().toISOString() });
      });
      output("User-settings handler registered; waiting for a change.");
    },
  });
}
