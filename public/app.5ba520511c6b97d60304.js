/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	// The require scope
/******/ 	var __webpack_require__ = {};
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/global */
/******/ 	(() => {
/******/ 		__webpack_require__.g = (function() {
/******/ 			if (typeof globalThis === 'object') return globalThis;
/******/ 			try {
/******/ 				return this || new Function('return this')();
/******/ 			} catch (e) {
/******/ 				if (typeof window === 'object') return window;
/******/ 			}
/******/ 		})();
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/pages/appButton.js
var appButton_namespaceObject = {};
__webpack_require__.r(appButton_namespaceObject);
__webpack_require__.d(appButton_namespaceObject, {
  isSupported: () => (appButton_m),
  onClick: () => (appButton_i),
  onHoverEnter: () => (appButton_s),
  onHoverLeave: () => (appButton_u)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/pages/backStack.js
var backStack_namespaceObject = {};
__webpack_require__.r(backStack_namespaceObject);
__webpack_require__.d(backStack_namespaceObject, {
  _initialize: () => (backStack_m),
  isSupported: () => (backStack_k),
  navigateBack: () => (backStack_f),
  registerBackButtonHandler: () => (backStack_u),
  registerBackButtonHandlerHelper: () => (backStack_l)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/pages/config.js
var config_namespaceObject = {};
__webpack_require__.r(config_namespaceObject);
__webpack_require__.d(config_namespaceObject, {
  initialize: () => (config_h),
  isSupported: () => (config_O),
  registerChangeConfigHandler: () => (config_H),
  registerOnRemoveHandler: () => (config_j),
  registerOnRemoveHandlerHelper: () => (config_w),
  registerOnSaveHandler: () => (config_S),
  registerOnSaveHandlerHelper: () => (config_N),
  setConfig: () => (config_y),
  setValidityState: () => (config_d)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/pages/currentApp.js
var currentApp_namespaceObject = {};
__webpack_require__.r(currentApp_namespaceObject);
__webpack_require__.d(currentApp_namespaceObject, {
  isSupported: () => (currentApp_g),
  navigateTo: () => (currentApp_o),
  navigateToDefaultPage: () => (currentApp_p)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/pages/fullTrust.js
var fullTrust_namespaceObject = {};
__webpack_require__.r(fullTrust_namespaceObject);
__webpack_require__.d(fullTrust_namespaceObject, {
  enterFullscreen: () => (fullTrust_l),
  exitFullscreen: () => (fullTrust_u),
  isSupported: () => (fullTrust_p)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/pages/tabs.js
var tabs_namespaceObject = {};
__webpack_require__.r(tabs_namespaceObject);
__webpack_require__.d(tabs_namespaceObject, {
  getMruTabInstances: () => (tabs_u),
  getTabInstances: () => (tabs_i),
  isSupported: () => (tabs_m),
  navigateToTab: () => (tabs_p)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/pages/pages.js
var pages_namespaceObject = {};
__webpack_require__.r(pages_namespaceObject);
__webpack_require__.d(pages_namespaceObject, {
  EnterFocusType: () => (pages_A),
  ReturnFocusType: () => (pages_T),
  appButton: () => (appButton_namespaceObject),
  backStack: () => (backStack_namespaceObject),
  config: () => (config_namespaceObject),
  currentApp: () => (currentApp_namespaceObject),
  fullTrust: () => (fullTrust_namespaceObject),
  getConfig: () => (pages_S),
  initializeWithFrameContext: () => (pages_H),
  isSupported: () => (pages_z),
  navigateCrossDomain: () => (pages_D),
  navigateToApp: () => (pages_G),
  registerFocusEnterHandler: () => (pages_N),
  registerFullScreenHandler: () => (pages_R),
  returnFocus: () => (pages_w),
  setCurrentFrame: () => (pages_b),
  shareDeepLink: () => (pages_E),
  tabs: () => (tabs_namespaceObject)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/dialog/update.js
var update_namespaceObject = {};
__webpack_require__.r(update_namespaceObject);
__webpack_require__.d(update_namespaceObject, {
  isSupported: () => (update_p),
  resize: () => (update_n)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/dialog/url/bot.js
var bot_namespaceObject = {};
__webpack_require__.r(bot_namespaceObject);
__webpack_require__.d(bot_namespaceObject, {
  isSupported: () => (bot_e),
  open: () => (bot_l)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/dialog/url/parentCommunication.js
var parentCommunication_namespaceObject = {};
__webpack_require__.r(parentCommunication_namespaceObject);
__webpack_require__.d(parentCommunication_namespaceObject, {
  isSupported: () => (parentCommunication_p),
  registerOnMessageFromParent: () => (parentCommunication_u),
  sendMessageToDialog: () => (parentCommunication_g),
  sendMessageToParentFromDialog: () => (parentCommunication_d)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/dialog/url/url.js
var url_namespaceObject = {};
__webpack_require__.r(url_namespaceObject);
__webpack_require__.d(url_namespaceObject, {
  bot: () => (bot_namespaceObject),
  getDialogInfoFromBotUrlDialogInfo: () => (url_c),
  getDialogInfoFromUrlDialogInfo: () => (url_f),
  isSupported: () => (url_u),
  open: () => (url_a),
  parentCommunication: () => (parentCommunication_namespaceObject),
  submit: () => (url_p)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/dialog/adaptiveCard/bot.js
var adaptiveCard_bot_namespaceObject = {};
__webpack_require__.r(adaptiveCard_bot_namespaceObject);
__webpack_require__.d(adaptiveCard_bot_namespaceObject, {
  isSupported: () => (adaptiveCard_bot_l),
  open: () => (bot_p)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/dialog/adaptiveCard/adaptiveCard.js
var adaptiveCard_namespaceObject = {};
__webpack_require__.r(adaptiveCard_namespaceObject);
__webpack_require__.d(adaptiveCard_namespaceObject, {
  bot: () => (adaptiveCard_bot_namespaceObject),
  isSupported: () => (adaptiveCard_f),
  open: () => (adaptiveCard_l)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/dialog/dialog.js
var dialog_namespaceObject = {};
__webpack_require__.r(dialog_namespaceObject);
__webpack_require__.d(dialog_namespaceObject, {
  adaptiveCard: () => (adaptiveCard_namespaceObject),
  initialize: () => (dialog_p),
  isSupported: () => (dialog_l),
  update: () => (update_namespaceObject),
  url: () => (url_namespaceObject)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/menus.js
var menus_namespaceObject = {};
__webpack_require__.r(menus_namespaceObject);
__webpack_require__.d(menus_namespaceObject, {
  DisplayMode: () => (menus_u),
  MenuItem: () => (menus_a),
  MenuListType: () => (menus_m),
  initialize: () => (menus_p),
  isSupported: () => (menus_P),
  setNavBarMenu: () => (menus_M),
  setUpViews: () => (menus_d),
  showActionMenu: () => (menus_v)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/app/lifecycle.js
var lifecycle_namespaceObject = {};
__webpack_require__.r(lifecycle_namespaceObject);
__webpack_require__.d(lifecycle_namespaceObject, {
  registerBeforeSuspendOrTerminateHandler: () => (lifecycle_i),
  registerOnResumeHandler: () => (lifecycle_a)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/messageChannels/telemetry.js
var messageChannels_telemetry_namespaceObject = {};
__webpack_require__.r(messageChannels_telemetry_namespaceObject);
__webpack_require__.d(messageChannels_telemetry_namespaceObject, {
  _clearTelemetryPort: () => (telemetry_a),
  getTelemetryPort: () => (telemetry_p),
  isSupported: () => (messageChannels_telemetry_u)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/messageChannels/dataLayer.js
var dataLayer_namespaceObject = {};
__webpack_require__.r(dataLayer_namespaceObject);
__webpack_require__.d(dataLayer_namespaceObject, {
  _clearDataLayerPort: () => (dataLayer_u),
  getDataLayerPort: () => (dataLayer_m),
  isSupported: () => (dataLayer_p)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/app/app.js
var app_namespaceObject = {};
__webpack_require__.r(app_namespaceObject);
__webpack_require__.d(app_namespaceObject, {
  ExpectedFailureReason: () => (app_b),
  FailedReason: () => (app_O),
  Messages: () => (app_N),
  _initialize: () => (app_A),
  _uninitialize: () => (app_z),
  getContext: () => (app_D),
  getFrameContext: () => (app_x),
  initialize: () => (app_L),
  isInitialized: () => (app_F),
  lifecycle: () => (lifecycle_namespaceObject),
  notifyAppLoaded: () => (app_k),
  notifyExpectedFailure: () => (app_E),
  notifyFailure: () => (app_V),
  notifySuccess: () => (app_U),
  openLink: () => (app_W),
  registerHostToAppPerformanceMetricsHandler: () => (app_M),
  registerOnThemeChangeHandler: () => (app_H)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/teamsAPIs.js
var teamsAPIs_namespaceObject = {};
__webpack_require__.r(teamsAPIs_namespaceObject);
__webpack_require__.d(teamsAPIs_namespaceObject, {
  enablePrintCapability: () => (teamsAPIs_m),
  isSupported: () => (teamsAPIs_j),
  print: () => (teamsAPIs_f),
  registerBeforeUnloadHandler: () => (teamsAPIs_u),
  registerBeforeUnloadHandlerHelper: () => (teamsAPIs_c),
  registerOnLoadHandler: () => (teamsAPIs_p),
  registerOnLoadHandlerHelper: () => (teamsAPIs_d)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/authentication.js
var authentication_namespaceObject = {};
__webpack_require__.r(authentication_namespaceObject);
__webpack_require__.d(authentication_namespaceObject, {
  DataResidency: () => (authentication_v),
  authenticate: () => (authentication_k),
  getAuthToken: () => (authentication_p),
  getUser: () => (authentication_C),
  notifyFailure: () => (authentication_g),
  notifySuccess: () => (authentication_w),
  registerAuthenticationHandlers: () => (authentication_b)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/tasks.js
var tasks_namespaceObject = {};
__webpack_require__.r(tasks_namespaceObject);
__webpack_require__.d(tasks_namespaceObject, {
  getDefaultSizeIfNotProvided: () => (tasks_g),
  startTask: () => (tasks_c),
  submitTask: () => (tasks_f),
  updateTask: () => (tasks_p)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/notifications.js
var notifications_namespaceObject = {};
__webpack_require__.r(notifications_namespaceObject);
__webpack_require__.d(notifications_namespaceObject, {
  isSupported: () => (notifications_c),
  showNotification: () => (notifications_m)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/conversations.js
var conversations_namespaceObject = {};
__webpack_require__.r(conversations_namespaceObject);
__webpack_require__.d(conversations_namespaceObject, {
  closeConversation: () => (conversations_m),
  getChatMembers: () => (conversations_u),
  isSupported: () => (conversations_C),
  openConversation: () => (conversations_d)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/teams/fullTrust/joinedTeams.js
var joinedTeams_namespaceObject = {};
__webpack_require__.r(joinedTeams_namespaceObject);
__webpack_require__.d(joinedTeams_namespaceObject, {
  getUserJoinedTeams: () => (joinedTeams_p),
  isSupported: () => (joinedTeams_u)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/media.js
var media_namespaceObject = {};
__webpack_require__.r(media_namespaceObject);
__webpack_require__.d(media_namespaceObject, {
  CameraStartMode: () => (media_),
  File: () => (media_U),
  FileFormat: () => (media_S),
  ImageOutputFormats: () => (media_F),
  ImageUriType: () => (media_j),
  Media: () => (media_x),
  MediaControllerEvent: () => (media_N),
  MediaType: () => (media_V),
  Source: () => (media_B),
  VideoController: () => (media_J),
  captureImage: () => (media_G),
  hasPermission: () => (media_q),
  requestPermission: () => (media_H),
  scanBarCode: () => (media_Q),
  selectMedia: () => (media_$),
  viewImages: () => (media_K)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/location.js
var location_namespaceObject = {};
__webpack_require__.r(location_namespaceObject);
__webpack_require__.d(location_namespaceObject, {
  getLocation: () => (location_s),
  isSupported: () => (location_m),
  showLocation: () => (location_f)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/geoLocation/map.js
var map_namespaceObject = {};
__webpack_require__.r(map_namespaceObject);
__webpack_require__.d(map_namespaceObject, {
  chooseLocation: () => (map_a),
  isSupported: () => (map_m),
  showLocation: () => (map_c)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/geoLocation/geoLocation.js
var geoLocation_namespaceObject = {};
__webpack_require__.r(geoLocation_namespaceObject);
__webpack_require__.d(geoLocation_namespaceObject, {
  getCurrentLocation: () => (geoLocation_c),
  hasPermission: () => (geoLocation_p),
  isSupported: () => (geoLocation_u),
  map: () => (map_namespaceObject),
  requestPermission: () => (geoLocation_f)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/webStorage.js
var webStorage_namespaceObject = {};
__webpack_require__.r(webStorage_namespaceObject);
__webpack_require__.d(webStorage_namespaceObject, {
  isSupported: () => (webStorage_u),
  isWebStorageClearedOnUserLogOut: () => (webStorage_a)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/hostEntity/hostEntity.js
var hostEntity_namespaceObject = {};
__webpack_require__.r(hostEntity_namespaceObject);
__webpack_require__.d(hostEntity_namespaceObject, {
  AppTypes: () => (hostEntity_o),
  isSupported: () => (hostEntity_i),
  tab: () => (tab_namespaceObject)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/hostEntity/tab.js
var tab_namespaceObject = {};
__webpack_require__.r(tab_namespaceObject);
__webpack_require__.d(tab_namespaceObject, {
  addAndConfigure: () => (tab_f),
  getAll: () => (tab_m),
  isSupported: () => (tab_y),
  reconfigure: () => (tab_b),
  remove: () => (tab_w),
  rename: () => (tab_T)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/call.js
var call_namespaceObject = {};
__webpack_require__.r(call_namespaceObject);
__webpack_require__.d(call_namespaceObject, {
  CallModalities: () => (call_m),
  isSupported: () => (call_u),
  startCall: () => (call_c)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/meeting/appShareButton.js
var appShareButton_namespaceObject = {};
__webpack_require__.r(appShareButton_namespaceObject);
__webpack_require__.d(appShareButton_namespaceObject, {
  setOptions: () => (appShareButton_i)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/meeting/meeting.js
var meeting_namespaceObject = {};
__webpack_require__.r(meeting_namespaceObject);
__webpack_require__.d(meeting_namespaceObject, {
  CallType: () => (meeting_C),
  EventActionSource: () => (meeting_f),
  MeetingReactionType: () => (meeting_p),
  MeetingType: () => (meeting_h),
  SharingProtocol: () => (meeting_S),
  appShareButton: () => (appShareButton_namespaceObject),
  getAppContentStageSharingCapabilities: () => (meeting_j),
  getAppContentStageSharingState: () => (meeting_T),
  getAuthenticationTokenForAnonymousUser: () => (meeting_H),
  getIncomingClientAudioState: () => (meeting_b),
  getLiveStreamState: () => (meeting_k),
  getMeetingDetails: () => (meeting_w),
  getMeetingDetailsVerbose: () => (meeting_v),
  joinMeeting: () => (meeting_R),
  registerLiveStreamChangedHandler: () => (meeting_E),
  registerMeetingReactionReceivedHandler: () => (meeting_O),
  registerRaiseHandStateChangedHandler: () => (meeting_y),
  registerSpeakingStateChangeHandler: () => (meeting_D),
  requestAppAudioHandling: () => (meeting_I),
  requestStartLiveStreaming: () => (meeting_),
  requestStopLiveStreaming: () => (meeting_M),
  shareAppContentToStage: () => (meeting_P),
  stopSharingAppContentToStage: () => (meeting_q),
  toggleIncomingClientAudio: () => (meeting_A),
  updateMicState: () => (meeting_U)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/monetization.js
var monetization_namespaceObject = {};
__webpack_require__.r(monetization_namespaceObject);
__webpack_require__.d(monetization_namespaceObject, {
  isSupported: () => (monetization_s),
  openPurchaseExperience: () => (monetization_p)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/people.js
var people_namespaceObject = {};
__webpack_require__.r(people_namespaceObject);
__webpack_require__.d(people_namespaceObject, {
  isSupported: () => (people_u),
  selectPeople: () => (people_a)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/sharing/history.js
var history_namespaceObject = {};
__webpack_require__.r(history_namespaceObject);
__webpack_require__.d(history_namespaceObject, {
  getContent: () => (history_m),
  isSupported: () => (history_l)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/sharing/sharing.js
var sharing_namespaceObject = {};
__webpack_require__.r(sharing_namespaceObject);
__webpack_require__.d(sharing_namespaceObject, {
  SharingAPIMessages: () => (sharing_c),
  history: () => (history_namespaceObject),
  isSupported: () => (sharing_h),
  shareWebContent: () => (sharing_f)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/stageView/self.js
var self_namespaceObject = {};
__webpack_require__.r(self_namespaceObject);
__webpack_require__.d(self_namespaceObject, {
  close: () => (self_s),
  isSupported: () => (self_m)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/stageView/stageView.js
var stageView_namespaceObject = {};
__webpack_require__.r(stageView_namespaceObject);
__webpack_require__.d(stageView_namespaceObject, {
  StageViewOpenMode: () => (stageView_a),
  isSupported: () => (stageView_s),
  open: () => (stageView_m),
  self: () => (self_namespaceObject)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/appEntity.js
var appEntity_namespaceObject = {};
__webpack_require__.r(appEntity_namespaceObject);
__webpack_require__.d(appEntity_namespaceObject, {
  isSupported: () => (appEntity_l),
  selectAppEntity: () => (appEntity_o)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/chat.js
var chat_namespaceObject = {};
__webpack_require__.r(chat_namespaceObject);
__webpack_require__.d(chat_namespaceObject, {
  isSupported: () => (chat_u),
  openChat: () => (chat_a),
  openGroupChat: () => (chat_c)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/externalAppAuthentication.js
var externalAppAuthentication_namespaceObject = {};
__webpack_require__.r(externalAppAuthentication_namespaceObject);
__webpack_require__.d(externalAppAuthentication_namespaceObject, {
  ActionExecuteInvokeRequestType: () => (externalAppAuthentication_m),
  ActionExecuteResponseHandler: () => (externalAppAuthentication_x),
  InvokeErrorCode: () => (externalAppAuthentication_A),
  InvokeResponseType: () => (externalAppAuthentication_R),
  OriginalRequestType: () => (externalAppAuthentication_d),
  SerializableActionExecuteInvokeRequest: () => (externalAppAuthentication_p),
  authenticateAndResendRequest: () => (externalAppAuthentication_g),
  authenticateWithOauth2: () => (externalAppAuthentication_q),
  authenticateWithPowerPlatformConnectorPlugins: () => (externalAppAuthentication_S),
  authenticateWithSSO: () => (externalAppAuthentication_I),
  authenticateWithSSOAndResendRequest: () => (externalAppAuthentication_y),
  isActionExecuteResponse: () => (externalAppAuthentication_f),
  isInvokeError: () => (externalAppAuthentication_w),
  isSupported: () => (externalAppAuthentication_j),
  validateActionExecuteInvokeRequest: () => (externalAppAuthentication_v)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/externalAppCardActions.js
var externalAppCardActions_namespaceObject = {};
__webpack_require__.r(externalAppCardActions_namespaceObject);
__webpack_require__.d(externalAppCardActions_namespaceObject, {
  ActionOpenUrlErrorCode: () => (externalAppCardActions_s),
  ActionOpenUrlType: () => (externalAppCardActions_c),
  isSupported: () => (externalAppCardActions_A),
  processActionOpenUrl: () => (externalAppCardActions_l),
  processActionSubmit: () => (externalAppCardActions_a)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/clipboard.js
var clipboard_namespaceObject = {};
__webpack_require__.r(clipboard_namespaceObject);
__webpack_require__.d(clipboard_namespaceObject, {
  isSupported: () => (clipboard_u),
  read: () => (clipboard_d),
  write: () => (clipboard_c)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/teams/fullTrust/fullTrust.js
var fullTrust_fullTrust_namespaceObject = {};
__webpack_require__.r(fullTrust_fullTrust_namespaceObject);
__webpack_require__.d(fullTrust_fullTrust_namespaceObject, {
  getConfigSetting: () => (fullTrust_m),
  isSupported: () => (fullTrust_s),
  joinedTeams: () => (joinedTeams_namespaceObject)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/teams/teams.js
var teams_namespaceObject = {};
__webpack_require__.r(teams_namespaceObject);
__webpack_require__.d(teams_namespaceObject, {
  ChannelType: () => (teams_i),
  fullTrust: () => (fullTrust_fullTrust_namespaceObject),
  getTeamChannels: () => (teams_m),
  isSupported: () => (teams_f),
  refreshSiteUrl: () => (teams_s)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/externalAppAuthenticationForCEA.js
var externalAppAuthenticationForCEA_namespaceObject = {};
__webpack_require__.r(externalAppAuthenticationForCEA_namespaceObject);
__webpack_require__.d(externalAppAuthenticationForCEA_namespaceObject, {
  authenticateAndResendRequest: () => (externalAppAuthenticationForCEA_x),
  authenticateWithOauth: () => (externalAppAuthenticationForCEA_f),
  authenticateWithSSO: () => (externalAppAuthenticationForCEA_d),
  authenticateWithSSOAndResendRequest: () => (externalAppAuthenticationForCEA_E),
  isSupported: () => (externalAppAuthenticationForCEA_v),
  validateInput: () => (externalAppAuthenticationForCEA_w)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/externalAppCardActionsForCEA.js
var externalAppCardActionsForCEA_namespaceObject = {};
__webpack_require__.r(externalAppCardActionsForCEA_namespaceObject);
__webpack_require__.d(externalAppCardActionsForCEA_namespaceObject, {
  isSupported: () => (externalAppCardActionsForCEA_A),
  processActionOpenUrl: () => (externalAppCardActionsForCEA_l),
  processActionSubmit: () => (externalAppCardActionsForCEA_m)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/search.js
var search_namespaceObject = {};
__webpack_require__.r(search_namespaceObject);
__webpack_require__.d(search_namespaceObject, {
  closeSearch: () => (search_g),
  isSupported: () => (search_d),
  registerHandlers: () => (search_f),
  unregisterHandlers: () => (search_p)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/nestedAppAuth.js
var nestedAppAuth_namespaceObject = {};
__webpack_require__.r(nestedAppAuth_namespaceObject);
__webpack_require__.d(nestedAppAuth_namespaceObject, {
  addNAATrustedOrigins: () => (nestedAppAuth_A),
  canParentManageNAATrustedOrigins: () => (nestedAppAuth_h),
  deleteNAATrustedOrigins: () => (nestedAppAuth_v),
  getParentOrigin: () => (nestedAppAuth_m),
  isDeeplyNestedAuthSupported: () => (nestedAppAuth_f),
  isNAAChannelRecommended: () => (nestedAppAuth_c)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/externalAppCardActionsForDA.js
var externalAppCardActionsForDA_namespaceObject = {};
__webpack_require__.r(externalAppCardActionsForDA_namespaceObject);
__webpack_require__.d(externalAppCardActionsForDA_namespaceObject, {
  SerializableActionOpenUrlDialogInfo: () => (externalAppCardActionsForDA_a),
  isSupported: () => (externalAppCardActionsForDA_u),
  processActionOpenUrlDialog: () => (externalAppCardActionsForDA_m)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/logs.js
var logs_namespaceObject = {};
__webpack_require__.r(logs_namespaceObject);
__webpack_require__.d(logs_namespaceObject, {
  isSupported: () => (logs_p),
  registerGetLogHandler: () => (logs_l)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/copilot/customTelemetry.js
var customTelemetry_namespaceObject = {};
__webpack_require__.r(customTelemetry_namespaceObject);
__webpack_require__.d(customTelemetry_namespaceObject, {
  isSupported: () => (customTelemetry_l),
  sendCustomTelemetryData: () => (customTelemetry_p)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/copilot/eligibility.js
var eligibility_namespaceObject = {};
__webpack_require__.r(eligibility_namespaceObject);
__webpack_require__.d(eligibility_namespaceObject, {
  getEligibilityInfo: () => (eligibility_u),
  isSupported: () => (eligibility_p)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/copilot/copilot.js
var copilot_namespaceObject = {};
__webpack_require__.r(copilot_namespaceObject);
__webpack_require__.d(copilot_namespaceObject, {
  customTelemetry: () => (customTelemetry_namespaceObject),
  eligibility: () => (eligibility_namespaceObject)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/externalAppCommands.js
var externalAppCommands_namespaceObject = {};
__webpack_require__.r(externalAppCommands_namespaceObject);
__webpack_require__.d(externalAppCommands_namespaceObject, {
  isSupported: () => (externalAppCommands_l),
  processActionCommand: () => (externalAppCommands_s)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/files.js
var files_namespaceObject = {};
__webpack_require__.r(files_namespaceObject);
__webpack_require__.d(files_namespaceObject, {
  CloudStorageProvider: () => (files_a),
  CloudStorageProviderFileAction: () => (files_g),
  CloudStorageProviderType: () => (files_s),
  DocumentLibraryAccessType: () => (files_f),
  FileDownloadStatus: () => (files_u),
  SpecialDocumentLibraryType: () => (files_c),
  addCloudStorageFolder: () => (files_C),
  addCloudStorageProvider: () => (files_E),
  addCloudStorageProviderFile: () => (files_D),
  copyMoveFiles: () => (files_p),
  deleteCloudStorageFolder: () => (files_w),
  deleteCloudStorageProviderFile: () => (files_A),
  downloadCloudStorageProviderFile: () => (files_N),
  getCloudStorageFolderContents: () => (files_v),
  getCloudStorageFolders: () => (files_S),
  getExternalProviders: () => (files_h),
  getFileDownloads: () => (files_m),
  openCloudStorageFile: () => (files_F),
  openDownloadFolder: () => (files_b),
  registerCloudStorageProviderContentChangeHandler: () => (files_M),
  registerCloudStorageProviderListChangeHandler: () => (files_L),
  removeCloudStorageProvider: () => (files_P),
  renameCloudStorageProviderFile: () => (files_I),
  uploadCloudStorageProviderFile: () => (files_y)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/meetingRoom.js
var meetingRoom_namespaceObject = {};
__webpack_require__.r(meetingRoom_namespaceObject);
__webpack_require__.d(meetingRoom_namespaceObject, {
  getPairedMeetingRoomInfo: () => (meetingRoom_a),
  isSupported: () => (meetingRoom_l),
  registerMeetingRoomCapabilitiesUpdateHandler: () => (meetingRoom_s),
  registerMeetingRoomStatesUpdateHandler: () => (meetingRoom_d),
  sendCommandToPairedMeetingRoom: () => (meetingRoom_g)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/messageChannels/messageChannels.js
var messageChannels_namespaceObject = {};
__webpack_require__.r(messageChannels_namespaceObject);
__webpack_require__.d(messageChannels_namespaceObject, {
  dataLayer: () => (dataLayer_namespaceObject),
  isSupported: () => (messageChannels_s),
  telemetry: () => (messageChannels_telemetry_namespaceObject)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/nestedAppAuth/nestedAppAuthBridge.js
var nestedAppAuthBridge_namespaceObject = {};
__webpack_require__.r(nestedAppAuthBridge_namespaceObject);
__webpack_require__.d(nestedAppAuthBridge_namespaceObject, {
  initialize: () => (nestedAppAuthBridge_i),
  version: () => (nestedAppAuthBridge_t)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/otherAppStateChange.js
var otherAppStateChange_namespaceObject = {};
__webpack_require__.r(otherAppStateChange_namespaceObject);
__webpack_require__.d(otherAppStateChange_namespaceObject, {
  isSupported: () => (otherAppStateChange_A),
  notifyInstallCompleted: () => (otherAppStateChange_h),
  registerAppInstallationHandler: () => (otherAppStateChange_a),
  unregisterAppInstallationHandler: () => (otherAppStateChange_f)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/remoteCamera.js
var remoteCamera_namespaceObject = {};
__webpack_require__.r(remoteCamera_namespaceObject);
__webpack_require__.d(remoteCamera_namespaceObject, {
  ControlCommand: () => (remoteCamera_i),
  ErrorReason: () => (remoteCamera_C),
  SessionTerminatedReason: () => (remoteCamera_s),
  getCapableParticipants: () => (remoteCamera_d),
  isSupported: () => (remoteCamera_b),
  registerOnCapableParticipantsChangeHandler: () => (remoteCamera_h),
  registerOnDeviceStateChangeHandler: () => (remoteCamera_E),
  registerOnErrorHandler: () => (remoteCamera_w),
  registerOnSessionStatusChangeHandler: () => (remoteCamera_p),
  requestControl: () => (remoteCamera_c),
  sendControlCommand: () => (remoteCamera_u),
  terminateSession: () => (remoteCamera_f)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/videoEffects.js
var videoEffects_namespaceObject = {};
__webpack_require__.r(videoEffects_namespaceObject);
__webpack_require__.d(videoEffects_namespaceObject, {
  EffectChangeType: () => (videoEffects_E),
  EffectFailureReason: () => (videoEffects_g),
  VideoFrameFormat: () => (videoEffects_F),
  isSupported: () => (videoEffects_b),
  notifySelectedVideoEffectChanged: () => (videoEffects_P),
  registerForVideoEffect: () => (videoEffects_w),
  registerForVideoFrame: () => (videoEffects_h)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/videoEffectsEx.js
var videoEffectsEx_namespaceObject = {};
__webpack_require__.r(videoEffectsEx_namespaceObject);
__webpack_require__.d(videoEffectsEx_namespaceObject, {
  ErrorLevel: () => (videoEffectsEx_F),
  frameProcessingTimeoutInMs: () => (videoEffectsEx_p),
  isSupported: () => (videoEffectsEx_x),
  notifyFatalError: () => (videoEffectsEx_H),
  notifySelectedVideoEffectChanged: () => (videoEffectsEx_P),
  registerForVideoEffect: () => (videoEffectsEx_w),
  registerForVideoFrame: () => (videoEffectsEx_g),
  updatePersonalizedEffects: () => (videoEffectsEx_V)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/store.js
var store_namespaceObject = {};
__webpack_require__.r(store_namespaceObject);
__webpack_require__.d(store_namespaceObject, {
  isSupported: () => (store_m),
  openAppDetail: () => (store_d),
  openFullStore: () => (store_c),
  openInContextStore: () => (store_f),
  openSpecificStore: () => (store_a)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/liveShareHost.js
var liveShareHost_namespaceObject = {};
__webpack_require__.r(liveShareHost_namespaceObject);
__webpack_require__.d(liveShareHost_namespaceObject, {
  ContainerState: () => (liveShareHost_s),
  LiveShareHost: () => (liveShareHost_l),
  UserMeetingRole: () => (liveShareHost_a),
  isSupported: () => (liveShareHost_d)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/appInstallDialog.js
var appInstallDialog_namespaceObject = {};
__webpack_require__.r(appInstallDialog_namespaceObject);
__webpack_require__.d(appInstallDialog_namespaceObject, {
  isSupported: () => (appInstallDialog_s),
  openAppInstallDialog: () => (appInstallDialog_p)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/barCode.js
var barCode_namespaceObject = {};
__webpack_require__.r(barCode_namespaceObject);
__webpack_require__.d(barCode_namespaceObject, {
  hasPermission: () => (barCode_p),
  isSupported: () => (barCode_d),
  requestPermission: () => (barCode_u),
  scanBarCode: () => (barCode_f)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/secondaryBrowser.js
var secondaryBrowser_namespaceObject = {};
__webpack_require__.r(secondaryBrowser_namespaceObject);
__webpack_require__.d(secondaryBrowser_namespaceObject, {
  isSupported: () => (secondaryBrowser_l),
  open: () => (secondaryBrowser_a)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/calendar.js
var calendar_namespaceObject = {};
__webpack_require__.r(calendar_namespaceObject);
__webpack_require__.d(calendar_namespaceObject, {
  composeMeeting: () => (calendar_a),
  isSupported: () => (calendar_s),
  openCalendarItem: () => (calendar_m)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/mail/handoff.js
var handoff_namespaceObject = {};
__webpack_require__.r(handoff_namespaceObject);
__webpack_require__.d(handoff_namespaceObject, {
  composeMailWithHandoff: () => (handoff_m),
  isSupported: () => (handoff_f)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/mail/mail.js
var mail_namespaceObject = {};
__webpack_require__.r(mail_namespaceObject);
__webpack_require__.d(mail_namespaceObject, {
  ComposeMailType: () => (mail_a),
  composeMail: () => (mail_p),
  handoff: () => (handoff_namespaceObject),
  isSupported: () => (mail_l),
  openMailItem: () => (mail_m)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/profile.js
var profile_namespaceObject = {};
__webpack_require__.r(profile_namespaceObject);
__webpack_require__.d(profile_namespaceObject, {
  isSupported: () => (profile_l),
  showProfile: () => (profile_s)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/visualMedia/image.js
var image_namespaceObject = {};
__webpack_require__.r(image_namespaceObject);
__webpack_require__.d(image_namespaceObject, {
  captureImages: () => (image_l),
  isSupported: () => (image_d),
  retrieveImages: () => (image_p)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/visualMedia/visualMedia.js
var visualMedia_namespaceObject = {};
__webpack_require__.r(visualMedia_namespaceObject);
__webpack_require__.d(visualMedia_namespaceObject, {
  CameraRestriction: () => (visualMedia_f),
  Source: () => (visualMedia_l),
  hasPermission: () => (visualMedia_c),
  image: () => (image_namespaceObject),
  requestPermission: () => (visualMedia_p)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/appInitialization.js
var appInitialization_namespaceObject = {};
__webpack_require__.r(appInitialization_namespaceObject);
__webpack_require__.d(appInitialization_namespaceObject, {
  ExpectedFailureReason: () => (app_b),
  FailedReason: () => (app_O),
  Messages: () => (app_N),
  notifyAppLoaded: () => (appInitialization_s),
  notifyExpectedFailure: () => (appInitialization_c),
  notifyFailure: () => (appInitialization_m),
  notifySuccess: () => (appInitialization_f)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/thirdPartyCloudStorage.js
var thirdPartyCloudStorage_namespaceObject = {};
__webpack_require__.r(thirdPartyCloudStorage_namespaceObject);
__webpack_require__.d(thirdPartyCloudStorage_namespaceObject, {
  getDragAndDropFiles: () => (thirdPartyCloudStorage_g),
  isSupported: () => (thirdPartyCloudStorage_C)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/settings.js
var settings_namespaceObject = {};
__webpack_require__.r(settings_namespaceObject);
__webpack_require__.d(settings_namespaceObject, {
  getSettings: () => (settings_f),
  registerOnRemoveHandler: () => (settings_j),
  registerOnSaveHandler: () => (settings_u),
  setSettings: () => (settings_p),
  setValidityState: () => (settings_c)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/marketplace.js
var marketplace_namespaceObject = {};
__webpack_require__.r(marketplace_namespaceObject);
__webpack_require__.d(marketplace_namespaceObject, {
  CartStatus: () => (marketplace_f),
  Intent: () => (marketplace_p),
  addOrUpdateCartItems: () => (marketplace_v),
  cartVersion: () => (marketplace_u),
  getCart: () => (marketplace_I),
  isSupported: () => (marketplace_h),
  removeCartItems: () => (marketplace_C),
  updateCartStatus: () => (marketplace_k)
});

// NAMESPACE OBJECT: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/index.js
var src_namespaceObject = {};
__webpack_require__.r(src_namespaceObject);
__webpack_require__.d(src_namespaceObject, {
  ActionObjectType: () => (e),
  AppId: () => (appId_i),
  ChannelType: () => (r),
  ChildAppWindow: () => (appWindow_p),
  DialogDimension: () => (constants_t),
  EduType: () => (N),
  EmailAddress: () => (emailAddress_r),
  ErrorCode: () => (E),
  FileOpenPreference: () => (n),
  FrameContexts: () => (constants_a),
  HostClientType: () => (constants_o),
  HostName: () => (s),
  LiveShareHost: () => (liveShareHost_l),
  NotificationTypes: () => (interfaces_e),
  ParentAppWindow: () => (appWindow_m),
  SecondaryM365ContentIdName: () => (t),
  TaskModuleDimension: () => (constants_t),
  TeamType: () => (i),
  UUID: () => (uuidObject_n),
  UserSettingTypes: () => (private_interfaces_i),
  UserTeamRole: () => (constants_n),
  ValidatedSafeString: () => (validatedSafeString_i),
  ViewerActionTypes: () => (interfaces_t),
  activateChildProxyingCommunication: () => (featureFlags_i),
  app: () => (app_namespaceObject),
  appEntity: () => (appEntity_namespaceObject),
  appInitialization: () => (appInitialization_namespaceObject),
  appInstallDialog: () => (appInstallDialog_namespaceObject),
  authentication: () => (authentication_namespaceObject),
  barCode: () => (barCode_namespaceObject),
  calendar: () => (calendar_namespaceObject),
  call: () => (call_namespaceObject),
  chat: () => (chat_namespaceObject),
  clipboard: () => (clipboard_namespaceObject),
  conversations: () => (conversations_namespaceObject),
  copilot: () => (copilot_namespaceObject),
  dialog: () => (dialog_namespaceObject),
  enablePrintCapability: () => (publicAPIs_k),
  executeDeepLink: () => (publicAPIs_M),
  externalAppAuthentication: () => (externalAppAuthentication_namespaceObject),
  externalAppAuthenticationForCEA: () => (externalAppAuthenticationForCEA_namespaceObject),
  externalAppCardActions: () => (externalAppCardActions_namespaceObject),
  externalAppCardActionsForCEA: () => (externalAppCardActionsForCEA_namespaceObject),
  externalAppCardActionsForDA: () => (externalAppCardActionsForDA_namespaceObject),
  externalAppCommands: () => (externalAppCommands_namespaceObject),
  files: () => (files_namespaceObject),
  geoLocation: () => (geoLocation_namespaceObject),
  getAdaptiveCardSchemaVersion: () => (adaptiveCards_r),
  getContext: () => (publicAPIs_E),
  getCurrentFeatureFlagsState: () => (featureFlags_c),
  getMruTabInstances: () => (publicAPIs_D),
  getTabInstances: () => (publicAPIs_z),
  hostEntity: () => (hostEntity_namespaceObject),
  initialize: () => (publicAPIs_B),
  initializeWithFrameContext: () => (publicAPIs_q),
  liveShare: () => (liveShareHost_namespaceObject),
  location: () => (location_namespaceObject),
  logs: () => (logs_namespaceObject),
  mail: () => (mail_namespaceObject),
  marketplace: () => (marketplace_namespaceObject),
  media: () => (media_namespaceObject),
  meeting: () => (meeting_namespaceObject),
  meetingRoom: () => (meetingRoom_namespaceObject),
  menus: () => (menus_namespaceObject),
  messageChannels: () => (messageChannels_namespaceObject),
  monetization: () => (monetization_namespaceObject),
  navigateBack: () => (navigation_f),
  navigateCrossDomain: () => (navigation_u),
  navigateToTab: () => (navigation_l),
  nestedAppAuth: () => (nestedAppAuth_namespaceObject),
  nestedAppAuthBridge: () => (nestedAppAuthBridge_namespaceObject),
  notifications: () => (notifications_namespaceObject),
  openFilePreview: () => (privateAPIs_w),
  otherAppStateChange: () => (otherAppStateChange_namespaceObject),
  overwriteFeatureFlagsState: () => (featureFlags_e),
  pages: () => (pages_namespaceObject),
  people: () => (people_namespaceObject),
  print: () => (publicAPIs_v),
  profile: () => (profile_namespaceObject),
  registerAppButtonClickHandler: () => (publicAPIs_I),
  registerAppButtonHoverEnterHandler: () => (publicAPIs_S),
  registerAppButtonHoverLeaveHandler: () => (publicAPIs_y),
  registerBackButtonHandler: () => (publicAPIs_A),
  registerBeforeUnloadHandler: () => (publicAPIs_T),
  registerChangeSettingsHandler: () => (publicAPIs_W),
  registerCustomHandler: () => (privateAPIs_d),
  registerFocusEnterHandler: () => (publicAPIs_U),
  registerFullScreenHandler: () => (publicAPIs_P),
  registerOnLoadHandler: () => (publicAPIs_F),
  registerOnThemeChangeHandler: () => (publicAPIs_L),
  registerUserSettingsChangeHandler: () => (privateAPIs_f),
  remoteCamera: () => (remoteCamera_namespaceObject),
  returnFocus: () => (navigation_g),
  search: () => (search_namespaceObject),
  secondaryBrowser: () => (secondaryBrowser_namespaceObject),
  sendCustomEvent: () => (privateAPIs_u),
  sendCustomMessage: () => (privateAPIs_c),
  setFeatureFlagsState: () => (featureFlags_r),
  setFrameContext: () => (publicAPIs_V),
  settings: () => (settings_namespaceObject),
  shareDeepLink: () => (publicAPIs_O),
  sharing: () => (sharing_namespaceObject),
  stageView: () => (stageView_namespaceObject),
  store: () => (store_namespaceObject),
  tasks: () => (tasks_namespaceObject),
  teams: () => (teams_namespaceObject),
  teamsCore: () => (teamsAPIs_namespaceObject),
  thirdPartyCloudStorage: () => (thirdPartyCloudStorage_namespaceObject),
  uploadCustomApp: () => (privateAPIs_p),
  version: () => (version_o),
  videoEffects: () => (videoEffects_namespaceObject),
  videoEffectsEx: () => (videoEffectsEx_namespaceObject),
  visualMedia: () => (visualMedia_namespaceObject),
  webStorage: () => (webStorage_namespaceObject)
});

;// CONCATENATED MODULE: ./src/jsonUtils.ts
function renderJson(parent, value, appendComma = false) {
    if (Array.isArray(value)) {
        parent.appendChild(renderSymbol('['));
        if (value.length > 0) {
            parent.appendChild(renderArrayContent(value));
        }
        parent.appendChild(renderSymbol(']'));
    }
    else if (typeof value === 'object' && value !== null) {
        parent.appendChild(renderSymbol('{'));
        if (Object.keys(value).length > 0) {
            parent.appendChild(renderObjectContent(value));
        }
        parent.appendChild(renderSymbol('}'));
    }
    else {
        parent.appendChild(renderSimpleType(value, 'json-object-value'));
    }
    if (appendComma) {
        parent.appendChild(renderSymbol(','));
    }
}
function renderSimpleType(value, className = '') {
    const element = document.createElement('span');
    element.className = className;
    switch (typeof value) {
        case 'string':
            element.innerText = `"${value}"`;
            break;
        case 'number':
        case 'boolean':
            element.innerText = value.toString();
            break;
        case 'undefined':
            element.innerText = 'undefined';
        case 'object':
            if (value === null) {
                element.innerText = 'null';
            }
        default:
            element.innerText = value.toString();
    }
    return element;
}
function renderSymbol(symbol, className = '') {
    const element = document.createElement('span');
    element.className = className;
    element.innerText = symbol;
    return element;
}
function renderObjectContent(object) {
    const element = document.createElement('div');
    element.className = 'json-object-content';
    Object.keys(object).forEach((key, index) => {
        const value = object[key];
        const appendComma = index < Object.keys(object).length - 1;
        element.appendChild(renderKeyValuePair(key, value, appendComma));
    });
    return element;
}
function renderKeyValuePair(key, value, appendComma) {
    const element = document.createElement('div');
    element.className = 'json-object-key-value';
    element.appendChild(renderObjectKey(key));
    renderJson(element, value, appendComma);
    return element;
}
function renderObjectKey(name) {
    const element = document.createElement('span');
    element.className = 'json-object-key-wrapper';
    const elementInner = document.createElement('span');
    elementInner.className = 'json-object-key';
    elementInner.innerText = name;
    element.appendChild(elementInner);
    element.appendChild(renderSymbol(':'));
    return element;
}
function renderArrayContent(array) {
    const element = document.createElement('div');
    element.className = 'json-array-content';
    array.forEach((item, index) => {
        const appendComma = index < array.length - 1;
        element.appendChild(renderArrayItem(item, appendComma));
    });
    return element;
}
function renderArrayItem(value, appendComma) {
    const element = document.createElement('div');
    element.className = 'json-array-item';
    renderJson(element, value, appendComma);
    return element;
}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/interfaces.js
var n,e,t,E,O,R,o,T,N,_;function interfaces_i(n){return void 0!==(null==n?void 0:n.errorCode)}!function(n){n.Inline="inline",n.Desktop="desktop",n.Web="web"}(n||(n={})),function(n){n.M365Content="m365content"}(e||(e={})),function(n){n.DriveId="driveId",n.GroupId="groupId",n.SiteId="siteId",n.UserId="userId"}(t||(t={})),function(n){n[n.NOT_SUPPORTED_ON_PLATFORM=100]="NOT_SUPPORTED_ON_PLATFORM",n[n.INTERNAL_ERROR=500]="INTERNAL_ERROR",n[n.NOT_SUPPORTED_IN_CURRENT_CONTEXT=501]="NOT_SUPPORTED_IN_CURRENT_CONTEXT",n[n.PERMISSION_DENIED=1e3]="PERMISSION_DENIED",n[n.NETWORK_ERROR=2e3]="NETWORK_ERROR",n[n.NO_HW_SUPPORT=3e3]="NO_HW_SUPPORT",n[n.INVALID_ARGUMENTS=4e3]="INVALID_ARGUMENTS",n[n.UNAUTHORIZED_USER_OPERATION=5e3]="UNAUTHORIZED_USER_OPERATION",n[n.INSUFFICIENT_RESOURCES=6e3]="INSUFFICIENT_RESOURCES",n[n.THROTTLE=7e3]="THROTTLE",n[n.USER_ABORT=8e3]="USER_ABORT",n[n.OPERATION_TIMED_OUT=8001]="OPERATION_TIMED_OUT",n[n.OLD_PLATFORM=9e3]="OLD_PLATFORM",n[n.FILE_NOT_FOUND=404]="FILE_NOT_FOUND",n[n.SIZE_EXCEEDED=1e4]="SIZE_EXCEEDED"}(E||(E={})),function(n){n.GeoLocation="geolocation",n.Media="media"}(O||(O={})),function(n){n.BCAIS="bcais",n.BCWAF="bcwaf",n.BCWBF="bcwbf"}(R||(R={})),function(n){n.Faculty="faculty",n.Student="student",n.Other="other"}(o||(o={})),function(n){n.Adult="adult",n.MinorNoParentalConsentRequired="minorNoParentalConsentRequired",n.MinorWithoutParentalConsent="minorWithoutParentalConsent",n.MinorWithParentalConsent="minorWithParentalConsent",n.NonAdult="nonAdult"}(T||(T={})),function(n){n.HigherEducation="higherEducation",n.K12="k12",n.Other="other"}(N||(N={})),function(n){n.TextPlain="text/plain",n.TextHtml="text/html",n.ImagePNG="image/png",n.ImageJPEG="image/jpeg"}(_||(_={}));

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/constants.js
var constants_o,s,constants_a,i,constants_n,constants_t,r;!function(e){e.desktop="desktop",e.web="web",e.android="android",e.ios="ios",e.ipados="ipados",e.macos="macos",e.visionOS="visionOS",e.rigel="rigel",e.surfaceHub="surfaceHub",e.teamsRoomsWindows="teamsRoomsWindows",e.teamsRoomsAndroid="teamsRoomsAndroid",e.teamsPhones="teamsPhones",e.teamsDisplays="teamsDisplays"}(constants_o||(constants_o={})),function(e){e.office="Office",e.outlook="Outlook",e.outlookWin32="OutlookWin32",e.orange="Orange",e.places="Places",e.teams="Teams",e.teamsModern="TeamsModern"}(s||(s={})),function(e){e.settings="settings",e.content="content",e.authentication="authentication",e.remove="remove",e.task="task",e.sidePanel="sidePanel",e.stage="stage",e.meetingStage="meetingStage"}(constants_a||(constants_a={})),function(e){e[e.Standard=0]="Standard",e[e.Edu=1]="Edu",e[e.Class=2]="Class",e[e.Plc=3]="Plc",e[e.Staff=4]="Staff"}(i||(i={})),function(e){e[e.Admin=0]="Admin",e[e.User=1]="User",e[e.Guest=2]="Guest"}(constants_n||(constants_n={})),function(e){e.Large="large",e.Medium="medium",e.Small="small"}(constants_t||(constants_t={})),function(e){e.Regular="Regular",e.Private="Private",e.Shared="Shared"}(r||(r={}));const constants_m={errorCode:E.NOT_SUPPORTED_ON_PLATFORM},d={majorVersion:1,minorVersion:5},u={adaptiveCardSchemaVersion:{majorVersion:1,minorVersion:5}},l=new Error("Invalid input count: Must supply a valid image count (limit of 10)."),c=new Error("Invalid response: Received more images than the specified max limit in the response.");

;// CONCATENATED MODULE: ./src/utils.ts
var __awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};


let inputs = {};
const LocalStorageContextKey = "app-context";
const LocalStorageUnloadKey = "isUnloading";
let appCacheMode = "Normal";
let container = document.createElement("div");
container.classList.add("widgetSections");
const sections = new Map();
let filtering = false;
const legacyNamespaces = {
    getContext: "app",
    registerOnThemeChangeHandler: "app",
    registerUserSettingsChangeHandler: "app",
    getTabInstances: "pages",
    getMRUTabInstances: "pages",
    navigateCrossDomain: "pages",
    registerChangeSettingsHandler: "pages",
    registerAppButtonClickHandler: "pages",
    registerAppButtonHoverEnterHandler: "pages",
    registerAppButtonHoverLeaveHandler: "pages",
    shareDeepLink: "pages",
    executeDeepLink: "app",
    navigateToApp: "pages",
    authentication_externalBrowser: "authentication",
    "downloadFile ShowNotificationOnly": "files",
    enablePrintCapability: "teamsCore",
    openFilePreview: "files",
    getChatMembers: "conversations",
    getUserJoinedTeams: "teams",
    readyToUnload: "app",
    "add states": "pages",
    registerBackButtonHandler: "pages",
    navigateBack: "pages",
    returnFocus: "pages",
    captureImage: "media",
    selectMedia: "media",
    getMedia: "media",
    viewImagesWithId: "media",
    viewImagesWithUrls: "media",
    getLocation: "geoLocation",
    showLocation: "geoLocation",
    getIncomingClientAudioState: "meeting",
    toggleIncomingClientAudio: "meeting",
    setFrameContext: "pages",
    navigateToTab: "pages",
    closeStageView: "stageView",
    setNavBarMenu: "menus",
    sendCustomMessage: "SDK messaging",
};
function getNamespace(name) {
    if (legacyNamespaces[name]) {
        return legacyNamespaces[name];
    }
    if (name.startsWith("settings.")) {
        return "pages";
    }
    if (name.startsWith("task.") || name.includes("Window") || name.includes("parent message")) {
        return "tasks";
    }
    if (name.startsWith("ExternalAppAuthentication.")) {
        return name.endsWith("ForCEA") ? "externalAppAuthenticationForCEA" : "externalAppAuthentication";
    }
    if (name.startsWith("ExternalAppCardActions.")) {
        return name.endsWith("ForCEA") ? "externalAppCardActionsForCEA"
            : name.endsWith("ForDA") ? "externalAppCardActionsForDA" : "externalAppCardActions";
    }
    return name.includes(".") ? name.split(".")[0] : "Browser and page";
}
function getSection(namespace) {
    let section = sections.get(namespace);
    if (!section) {
        const element = document.createElement("details");
        element.classList.add("namespaceSection");
        element.dataset.namespace = namespace;
        element.open = namespace === "app";
        const summary = document.createElement("summary");
        const title = document.createElement("span");
        title.textContent = namespace;
        const count = document.createElement("span");
        count.classList.add("widgetCount");
        summary.appendChild(title);
        summary.appendChild(count);
        element.appendChild(summary);
        const grid = document.createElement("div");
        grid.classList.add("moduleContainer");
        element.appendChild(grid);
        const next = Array.from(container.children).find((child) => child.dataset.namespace.localeCompare(namespace) > 0);
        container.insertBefore(element, next || null);
        section = { element, grid, count, openBeforeFilter: element.open };
        sections.set(namespace, section);
    }
    return section;
}
function appendWidget(element, name, namespace) {
    element.dataset.widgetName = name;
    const section = getSection(namespace);
    section.grid.appendChild(element);
    section.count.textContent = `${section.grid.children.length} widgets`;
    if (filtering) {
        const searchInput = document.getElementById("searchInput");
        filterWidgets(searchInput.value);
    }
}
function filterWidgets(query) {
    const search = query.trim().toLowerCase();
    sections.forEach((section, namespace) => {
        if (search && !filtering) {
            section.openBeforeFilter = section.element.open;
        }
        let visible = 0;
        Array.from(section.grid.children).forEach((widget) => {
            widget.hidden = !namespace.toLowerCase().includes(search) &&
                !widget.dataset.widgetName.toLowerCase().includes(search);
            if (!widget.hidden) {
                visible++;
            }
        });
        section.element.hidden = visible === 0;
        section.count.textContent = search
            ? `${visible} / ${section.grid.children.length} widgets`
            : `${section.grid.children.length} widgets`;
        if (search) {
            section.element.open = visible > 0;
        }
        else if (filtering) {
            section.element.open = section.openBeforeFilter;
        }
    });
    filtering = !!search;
}
function formatOutput(result) {
    if (result instanceof Error) {
        return JSON.stringify(Object.assign(Object.assign({}, result), { name: result.name, message: result.message }), null, 2);
    }
    return typeof result === "string" ? result : JSON.stringify(result, null, 2);
}
function addModule(config) {
    var element = document.createElement("div");
    var button = createButton({
        displayName: config.name,
        id: config.name,
    });
    element.appendChild(button);
    element.appendChild(document.createElement("br"));
    if (config.description) {
        const description = document.createElement("p");
        description.classList.add("widgetDescription");
        description.textContent = config.description;
        element.appendChild(description);
    }
    let supportStatus;
    if (config.isSupported || config.unavailableReason) {
        const support = document.createElement("div");
        support.classList.add("widgetSupport");
        supportStatus = document.createElement("span");
        supportStatus.setAttribute("role", "status");
        supportStatus.textContent = config.unavailableReason || "Support not checked";
        support.appendChild(supportStatus);
        if (config.unavailableReason) {
            button.disabled = true;
            button.title = config.unavailableReason;
        }
        else {
            const checkSupport = createButton({
                displayName: "Check support",
                id: `support-${config.name}`,
                ariaLabel: `Check support for ${config.name}`,
                onClick: () => {
                    try {
                        supportStatus.textContent = config.isSupported() ? "Supported" : "Not supported by this host";
                    }
                    catch (error) {
                        supportStatus.textContent = formatOutput(error);
                    }
                },
            });
            support.appendChild(checkSupport);
        }
        element.appendChild(support);
    }
    if (config.inputs) {
        element.appendChild(document.createElement("br"));
        for (var i = 0; i < config.inputs.length; i++) {
            var label = document.createElement("label");
            label.appendChild(document.createTextNode(config.inputs[i].name + ":"));
            label.setAttribute("for", "input-" + config.name + "-" + i);
            element.appendChild(label);
            element.appendChild(document.createElement("br"));
            let input;
            let valueGetter;
            const defaultInputValue = config.inputs[i].defaultValue;
            switch (config.inputs[i].type) {
                case "string":
                    input = document.createElement("input");
                    valueGetter = function () {
                        return input.value;
                    };
                    break;
                case "boolean":
                    input = document.createElement("input");
                    input.type = "checkbox";
                    if (defaultInputValue) {
                        input.checked = defaultInputValue;
                    }
                    valueGetter = function () {
                        return input.checked;
                    };
                    break;
                case "object":
                    input = document.createElement("textarea");
                    valueGetter = function () {
                        input.style.backgroundColor = "";
                        input.setCustomValidity("");
                        try {
                            return JSON.parse(input.value);
                        }
                        catch (e) {
                            input.style.backgroundColor = "var(--invalid-background)";
                            input.setCustomValidity("Enter valid JSON before running this widget.");
                            input.reportValidity();
                            return null;
                        }
                    };
                    break;
            }
            if (defaultInputValue !== undefined && config.inputs[i].type !== "boolean") {
                input.value = defaultInputValue;
            }
            config.inputs[i].valueGetter = valueGetter;
            input.setAttribute("aria-label", "input-" + config.name);
            input.id = "input-" + config.name + "-" + i;
            element.appendChild(input);
            inputs[input.id] = input;
            element.appendChild(document.createElement("br"));
        }
    }
    if (config.hasOutput) {
        var label = document.createElement("label");
        element.appendChild(document.createElement("br"));
        label.appendChild(document.createTextNode("Output:"));
        label.setAttribute("id", "outputHeader-" + config.name);
        label.setAttribute("for", "textarea-" + config.name);
        label.classList.add("area-label");
        element.appendChild(label);
        element.appendChild(document.createElement("br"));
        var textarea = document.createElement("textarea");
        textarea.setAttribute("aria-label", "textarea-" + config.name);
        textarea.id = "textarea-" + config.name;
        element.appendChild(textarea);
    }
    if (config.hasSelectMedia) {
        var label = document.createElement("label");
        element.appendChild(document.createElement("br"));
        label.appendChild(document.createTextNode("SelectMediaOutput:"));
        element.appendChild(label);
        element.appendChild(document.createElement("br"));
        var image = document.createElement("img");
        image.id = "image-" + config.name;
        image.height = 30;
        image.width = 20;
        element.appendChild(image);
        element.appendChild(document.createElement("br"));
        var image1 = document.createElement("img");
        image1.id = "image-1" + config.name;
        image1.height = 30;
        image1.width = 20;
        element.appendChild(image1);
        element.appendChild(document.createElement("br"));
        var image2 = document.createElement("img");
        image2.id = "image-2" + config.name;
        image2.height = 30;
        image2.width = 20;
        element.appendChild(image2);
        element.appendChild(document.createElement("br"));
        var image3 = document.createElement("img");
        image3.id = "image-3" + config.name;
        image3.height = 30;
        image3.width = 20;
        element.appendChild(image3);
        element.appendChild(document.createElement("br"));
        var image4 = document.createElement("img");
        image4.id = "image-4" + config.name;
        image4.height = 30;
        image4.width = 20;
        element.appendChild(image4);
        element.appendChild(document.createElement("br"));
        var image5 = document.createElement("img");
        image5.id = "image-5" + config.name;
        image5.height = 30;
        image5.width = 20;
        element.appendChild(image5);
        element.appendChild(document.createElement("br"));
        var image6 = document.createElement("img");
        image6.id = "image-6" + config.name;
        image6.height = 30;
        image6.width = 20;
        element.appendChild(image6);
        element.appendChild(document.createElement("br"));
        var image7 = document.createElement("img");
        image7.id = "image-7" + config.name;
        image7.height = 30;
        image7.width = 20;
        element.appendChild(image7);
        element.appendChild(document.createElement("br"));
        var image8 = document.createElement("img");
        image8.id = "image-8" + config.name;
        image8.height = 30;
        image8.width = 20;
        element.appendChild(image8);
        element.appendChild(document.createElement("br"));
        var image9 = document.createElement("img");
        image9.id = "image-9" + config.name;
        image9.height = 30;
        image9.width = 20;
        element.appendChild(image9);
    }
    if (config.hasGetMedia) {
        var label = document.createElement("label");
        element.appendChild(document.createElement("br"));
        label.appendChild(document.createTextNode("GetMedia (First selected):"));
        element.appendChild(label);
        element.appendChild(document.createElement("br"));
        var getMediaImage = document.createElement("img");
        getMediaImage.id = "image-getMediaImage" + config.name;
        getMediaImage.height = 200;
        getMediaImage.width = 150;
        element.appendChild(getMediaImage);
    }
    appendWidget(element, config.name, config.namespace || getNamespace(config.name));
    button.addEventListener("click", () => __awaiter(this, void 0, void 0, function* () {
        const delayInput = document.getElementById("apiDelayInput");
        let delaySeconds = 0;
        if (delayInput instanceof HTMLInputElement) {
            if (!delayInput.reportValidity()) {
                return;
            }
            delaySeconds = delayInput.valueAsNumber;
        }
        var args = [];
        if (config.inputs) {
            for (var i = 0; i < config.inputs.length; i++) {
                var inputValue = config.inputs[i].valueGetter();
                if (inputValue === null) {
                    return;
                }
                args.push(inputValue);
            }
        }
        if (config.hasSelectMedia) {
            args.push(function (result) {
                if (typeof result !== typeof []) {
                    alert("something went wrong");
                }
                if (result.length > 0 && result[0]) {
                    image.src = result[0];
                }
                else {
                    image.removeAttribute('src');
                }
                if (result.length > 1 && result[1]) {
                    image1.src = result[1];
                }
                else {
                    image1.removeAttribute('src');
                }
                if (result.length > 2 && result[2]) {
                    image2.src = result[2];
                }
                else {
                    image2.removeAttribute('src');
                }
                if (result.length > 3 && result[3]) {
                    image3.src = result[3];
                }
                else {
                    image3.removeAttribute('src');
                }
                if (result.length > 4 && result[4]) {
                    image4.src = result[4];
                }
                else {
                    image4.removeAttribute('src');
                }
                if (result.length > 5 && result[5]) {
                    image5.src = result[5];
                }
                else {
                    image5.removeAttribute('src');
                }
                if (result.length > 6 && result[6]) {
                    image6.src = result[6];
                }
                else {
                    image6.removeAttribute('src');
                }
                if (result.length > 7 && result[7]) {
                    image7.src = result[7];
                }
                else {
                    image7.removeAttribute('src');
                }
                if (result.length > 8 && result[8]) {
                    image8.src = result[8];
                }
                else {
                    image8.removeAttribute('src');
                }
                if (result.length > 9 && result[9]) {
                    image9.src = result[9];
                }
                else {
                    image9.removeAttribute('src');
                }
            });
        }
        if (config.hasGetMedia) {
            args.push(function (result) {
                if (typeof result !== "string") {
                    result = JSON.stringify(result);
                }
                getMediaImage.src = result;
            });
        }
        const output = (result) => {
            const text = formatOutput(result);
            if (!textarea) {
                return;
            }
            textarea.value = text;
            ["copy", "view"].forEach((buttonType) => {
                const button = document.getElementById(`button-${buttonType}-${config.name}`);
                if (text) {
                    if (button) {
                        button.style.display = "inline";
                    }
                    else {
                        const newButton = createButton({
                            displayName: buttonType,
                            id: `${buttonType}-${config.name}`,
                            ariaLabel: `${buttonType} ${config.name}`,
                            className: `${buttonType}-button`,
                            onClick: buttonType === "copy" ? copyText(config.name) : viewJson(config.name)
                        });
                        const outputHeader = document.getElementById(`outputHeader-${config.name}`);
                        outputHeader && outputHeader.appendChild(newButton);
                    }
                }
                else if (button) {
                    button.style.display = "none";
                }
            });
        };
        if (config.hasOutput) {
            args.push(output);
        }
        if (delaySeconds > 0) {
            yield new Promise((resolve) => setTimeout(resolve, delaySeconds * 1000));
        }
        try {
            if (config.unavailableReason) {
                throw new Error(config.unavailableReason);
            }
            if (config.isSupported) {
                const supported = config.isSupported();
                supportStatus.textContent = supported ? "Supported" : "Not supported by this host";
                if (!supported) {
                    throw new Error(`${config.name} is not supported by this host.`);
                }
            }
            if (config.onClick) {
                output(yield config.onClick.apply(null, args));
            }
            if (config.action) {
                yield config.action.apply(null, args);
            }
        }
        catch (error) {
            console.error(`microsoft-teams-test-tab:${config.name}:`, error);
            output(error);
        }
    }));
}
function restoreState() {
    var stateStr = localStorage.getItem("state");
    if (!stateStr) {
        return;
    }
    var state = JSON.parse(stateStr);
    for (var id in state) {
        if (!inputs[id]) {
            continue;
        }
        inputs[id].value = state[id];
    }
}
function saveState() {
    var state = {};
    for (var id in inputs) {
        state[id] = inputs[id].value;
    }
    localStorage.setItem("state", JSON.stringify(state));
}
function downloadHandler() {
    var input = document.querySelector("#image_uploads");
    var preview = document.querySelector(".fileUploadPreview");
    if (!input || !preview) {
        return;
    }
    input.addEventListener("change", updateImageDisplay);
    function updateImageDisplay() {
        while (preview.firstChild) {
            preview.removeChild(preview.firstChild);
        }
        var curFiles = input.files;
        if (curFiles.length === 0) {
            var para = document.createElement("p");
            para.textContent = "No files currently selected for upload";
            preview.appendChild(para);
        }
        else {
            var list = document.createElement("ol");
            preview.appendChild(list);
            for (var i = 0; i < curFiles.length; i++) {
                var listItem = document.createElement("li");
                var para = document.createElement("p");
                if (validFileType(curFiles[i])) {
                    para.textContent =
                        "File name " +
                            curFiles[i].name +
                            ", file size " +
                            returnFileSize(curFiles[i].size) +
                            ".";
                    var image = document.createElement("img");
                    image.src = window.URL.createObjectURL(curFiles[i]);
                    listItem.appendChild(image);
                    listItem.appendChild(para);
                }
                else {
                    para.textContent =
                        "File name " +
                            curFiles[i].name +
                            ": Not a valid file type. Update your selection.";
                    listItem.appendChild(para);
                }
                list.appendChild(listItem);
            }
        }
    }
    var fileTypes = ["image/jpeg", "image/pjpeg", "image/png"];
    function validFileType(file) {
        for (var i = 0; i < fileTypes.length; i++) {
            if (file.type === fileTypes[i]) {
                return true;
            }
        }
        return false;
    }
    function returnFileSize(number) {
        if (number < 1024) {
            return number + "bytes";
        }
        else if (number >= 1024 && number < 1048576) {
            return (number / 1024).toFixed(1) + "KB";
        }
        else if (number >= 1048576) {
            return (number / 1048576).toFixed(1) + "MB";
        }
    }
}
function filterHandler() {
    document.querySelectorAll("body > .moduleContainer").forEach((grid) => {
        Array.from(grid.children).forEach((widget) => {
            const title = widget.querySelector(".sectionTitle");
            appendWidget(widget, (title === null || title === void 0 ? void 0 : title.textContent) || "Page controls", "Browser and page");
        });
        grid.remove();
    });
    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
        searchInput.addEventListener("input", () => filterWidgets(searchInput.value));
        filterWidgets(searchInput.value);
    }
}
function initializeNavigation(searchParams) {
    const searchString = searchParams.toString();
    ["index", "page1", "page2"].forEach((page) => {
        const pageAnchor = document.getElementById(page);
        if (pageAnchor) {
            pageAnchor.href = `/${page}.html?${searchString}`;
        }
    });
}
function initializeDownloadLinks() {
    const csv = "Id,Value\n1,Hello world!\n";
    const data = new Blob([csv]);
    const downloadLink = document.getElementById("downloadLink");
    if (downloadLink) {
        downloadLink.href = URL.createObjectURL(data);
    }
    const downloadButton = document.getElementById("downloadButton");
    if (!downloadButton) {
        return;
    }
    downloadButton.onclick = () => {
        const csv = "Id, Value\n1,Hello world!\n";
        const data = new Blob([csv]);
        let downloadLink = document.getElementById("hiddenDownloadLink");
        if (downloadLink == null) {
            downloadLink = document.createElement('a');
            downloadLink.setAttribute('download', 'DownloadViaButton.csv');
            downloadLink.setAttribute('id', 'hiddenDownloadLink');
            document.body.appendChild(downloadLink);
        }
        downloadLink.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(data));
        downloadLink.href = URL.createObjectURL(data);
        downloadLink.style.display = 'none';
        downloadLink.click();
    };
}
function outputTabRenderedLocation(getContext) {
    if (isInTeams()) {
        getContext(outputTabRenderedLocationInTeams);
    }
    else {
        addPageSection(`Currently running outside of Microsoft Teams.`);
    }
    function isInTeams() {
        if ((window.parent === window.self && window.nativeInterface) ||
            window.name === "embedded-page-container" ||
            window.name === "extension-tab-frame") {
            return true;
        }
        return false;
    }
}
function initialieCacheToggleButton() {
    const cacheToggle = document.getElementById("cache-mode-toggle");
    if (!cacheToggle) {
        return;
    }
    cacheToggle.innerText = appCacheMode;
    cacheToggle.onclick = () => {
        appCacheMode = appCacheMode === "Normal" ? "ReloadOnUnload" : "Normal";
        cacheToggle.innerText = appCacheMode;
    };
}
function outputTabRenderedLocationInTeams(context) {
    var appLocation = 'unidentified location...';
    const perfData = window.performance;
    if (context.meetingId) {
        appLocation = 'Meeting';
    }
    else if (context.chatId) {
        appLocation = 'Chat';
    }
    else if (context.teamId && context.channelId) {
        appLocation = `${context.channelName} channel in ${context.teamName}`;
    }
    else {
        appLocation = 'Teams App';
    }
    if (isInConfig()) {
        appLocation = `${appLocation} (Config page)`;
    }
    else if (isInSidePanel()) {
        appLocation = `${appLocation} (Side Panel)`;
    }
    addPageSection(`Currently running in: ${appLocation}.  with time ${perfData.timing.navigationStart - context.userClickTime}`);
    function isInConfig() {
        return context.frameContext === constants_a.settings;
    }
    function isInSidePanel() {
        return context.frameContext === constants_a.sidePanel;
    }
}
;
function printRecentLocalStoredAppContext() {
    var storedContext = localStorage.getItem(LocalStorageContextKey);
    var contextContainer = document.getElementById("textarea-recentAppContext");
    if (!storedContext || !contextContainer) {
        return;
    }
    contextContainer.value = storedContext;
    ["copy", "view"].forEach((buttonType) => {
        const button = document.getElementById(`button-${buttonType}-recentAppContext`);
        if (storedContext) {
            if (button) {
                button.style.display = "inline";
            }
            else {
                const newButton = createButton({
                    displayName: buttonType,
                    id: `${buttonType}-recentAppContext`,
                    ariaLabel: `${buttonType} recent app context`,
                    className: `${buttonType}-button`,
                    onClick: buttonType === "copy" ? copyText("recentAppContext") : viewJson("recentAppContext")
                });
                const outputHeader = document.getElementById("outputHeader-recentAppContext");
                outputHeader && outputHeader.appendChild(newButton);
            }
        }
        else if (button) {
            button.style.display = "none";
        }
    });
}
;
function handleReloadOnUnload(sendCustomMessage) {
    const isReloading = localStorage.getItem(LocalStorageUnloadKey);
    if (isReloading === 'true') {
        console.log(`>>>>> Test tab app calling readyToUnload.`);
        localStorage.removeItem(LocalStorageUnloadKey);
        sendCustomMessage("readyToUnload");
    }
}
function addPageSection(content) {
    var element = document.createElement("div");
    var title = document.createElement("div");
    title.classList.add("sectionTitle");
    title.textContent = content;
    element.appendChild(title);
    appendWidget(element, content, "app");
}
function createButton(buttonProps) {
    const { displayName, id, ariaLabel, className, onClick } = buttonProps;
    const button = document.createElement("button");
    button.appendChild(document.createTextNode(displayName));
    button.setAttribute("aria-label", ariaLabel || displayName);
    button.id = "button-" + id;
    if (onClick) {
        button.onclick = onClick;
    }
    if (className) {
        button.classList.add(className);
    }
    return button;
}
function copyText(name) {
    return () => {
        const area = document.getElementById(`textarea-${name}`);
        if (!area) {
            return;
        }
        area.select();
        navigator.clipboard.writeText(area.value);
    };
}
function viewJson(name) {
    return () => {
        const area = document.getElementById(`textarea-${name}`);
        if (!area) {
            return;
        }
        area.select();
        renderJsonViewer(area.value, name);
    };
}
function renderJsonViewer(data, title) {
    const modal = document.getElementById("myModal");
    if (!modal) {
        return;
    }
    modal.style.display = "block";
    document.getElementById("errorMessage").style.display = "none";
    const jsonViewer = document.getElementById("jsonViewer");
    if (!jsonViewer) {
        return;
    }
    jsonViewer.innerHTML = "";
    const titleElement = document.createElement("h3");
    titleElement.textContent = title;
    jsonViewer.appendChild(titleElement);
    try {
        const json = JSON.parse(data);
        renderJson(jsonViewer, json);
    }
    catch (_a) {
        renderJson(jsonViewer, data.toString());
    }
}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/node_modules/.pnpm/@rollup_plugin-typescript@11.1.6_rollup@4.24.4_tslib@2.6.3_typescript@4.9.5/node_modules/tslib/tslib.es6.js
function tslib_es6_t(t,n){var e={};for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&n.indexOf(r)<0&&(e[r]=t[r]);if(null!=t&&"function"==typeof Object.getOwnPropertySymbols){var o=0;for(r=Object.getOwnPropertySymbols(t);o<r.length;o++)n.indexOf(r[o])<0&&Object.prototype.propertyIsEnumerable.call(t,r[o])&&(e[r[o]]=t[r[o]])}return e}function tslib_es6_n(t,n,e,r){return new(e||(e=Promise))((function(o,c){function p(t){try{u(r.next(t))}catch(t){c(t)}}function f(t){try{u(r.throw(t))}catch(t){c(t)}}function u(t){var n;t.done?o(t.value):(n=t.value,n instanceof e?n:new e((function(t){t(n)}))).then(p,f)}u((r=r.apply(t,n||[])).next())}))}"function"==typeof SuppressedError&&SuppressedError;

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/artifactsForCDN/validDomains.json.js
var validDomains_json_o=["teams.microsoft.com","teams.microsoft.us","gov.teams.microsoft.us","dod.teams.microsoft.us","int.teams.microsoft.com","outlook.office.com","outlook-sdf.office.com","outlook.office365.com","outlook-sdf.office365.com","outlook.live.com","outlook-sdf.live.com","teams.live.com","local.teams.live.com","local.teams.live.com:8080","local.teams.office.com","local.teams.office.com:8080","devspaces.skype.com","*.www.office.com","www.office.com","word.office.com","excel.office.com","powerpoint.office.com","www.officeppe.com","*.www.microsoft365.com","www.microsoft365.com","bing.com","edgeservices.bing.com","work.bing.com","www.bing.com","www.staging-bing-int.com","*.cloud.microsoft","*.m365.cloud.microsoft","chatuxmanager.svc.cloud.microsoft","copilot.microsoft.com","windows.msn.com","fa000000125.resources.office.net","fa000000129.resources.office.net","fa000000124.resources.office.net","fa000000128.resources.office.net","fa000000136.resources.office.net"],validDomains_json_c={validOrigins:validDomains_json_o};

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/internal/constants.js
const constants_i="2.0.1",constants_s="2.0.2",constants_e="2.0.3",internal_constants_n="2.0.4",internal_constants_o="2.0.1",a="1.9.0",constants_r="2.0.0",m="1.7.0",constants_l="1.8.0",constants_d="2.0.0",h="1.9.0",p=validDomains_json_o,constants_c=1500,f=new URL("https://res.cdn.office.net/teams-js/validDomains/json/validDomains.json"),j=/^https:\/\//,v="https",y="teams.microsoft.com",D="The library has not yet been initialized",constants_T="The runtime has not yet been initialized",b="The runtime version is not supported",constants_u="The call was not properly started";

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/_virtual/_polyfill-node.global.js
var _polyfill_node_global_e="undefined"!=typeof __webpack_require__.g?__webpack_require__.g:"undefined"!=typeof self?self:"undefined"!=typeof window?window:{};

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/_virtual/_polyfill-node.buffer.js
var _polyfill_node_buffer_r=[],_polyfill_node_buffer_e=[],_polyfill_node_buffer_n="undefined"!=typeof Uint8Array?Uint8Array:Array,_polyfill_node_buffer_i=!1;function _polyfill_node_buffer_o(){_polyfill_node_buffer_i=!0;for(var t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",n=0;n<64;++n)_polyfill_node_buffer_r[n]=t[n],_polyfill_node_buffer_e[t.charCodeAt(n)]=n;_polyfill_node_buffer_e["-".charCodeAt(0)]=62,_polyfill_node_buffer_e["_".charCodeAt(0)]=63}function _polyfill_node_buffer_u(t,e,n){for(var i,o,u=[],f=e;f<n;f+=3)i=(t[f]<<16)+(t[f+1]<<8)+t[f+2],u.push(_polyfill_node_buffer_r[(o=i)>>18&63]+_polyfill_node_buffer_r[o>>12&63]+_polyfill_node_buffer_r[o>>6&63]+_polyfill_node_buffer_r[63&o]);return u.join("")}function _polyfill_node_buffer_f(t){var e;_polyfill_node_buffer_i||_polyfill_node_buffer_o();for(var n=t.length,f=n%3,s="",h=[],a=16383,c=0,l=n-f;c<l;c+=a)h.push(_polyfill_node_buffer_u(t,c,c+a>l?l:c+a));return 1===f?(e=t[n-1],s+=_polyfill_node_buffer_r[e>>2],s+=_polyfill_node_buffer_r[e<<4&63],s+="=="):2===f&&(e=(t[n-2]<<8)+t[n-1],s+=_polyfill_node_buffer_r[e>>10],s+=_polyfill_node_buffer_r[e>>4&63],s+=_polyfill_node_buffer_r[e<<2&63],s+="="),h.push(s),h.join("")}function _polyfill_node_buffer_s(t,r,e,n,i){var o,u,f=8*i-n-1,s=(1<<f)-1,h=s>>1,a=-7,c=e?i-1:0,l=e?-1:1,p=t[r+c];for(c+=l,o=p&(1<<-a)-1,p>>=-a,a+=f;a>0;o=256*o+t[r+c],c+=l,a-=8);for(u=o&(1<<-a)-1,o>>=-a,a+=n;a>0;u=256*u+t[r+c],c+=l,a-=8);if(0===o)o=1-h;else{if(o===s)return u?NaN:1/0*(p?-1:1);u+=Math.pow(2,n),o-=h}return(p?-1:1)*u*Math.pow(2,o-n)}function _polyfill_node_buffer_h(t,r,e,n,i,o){var u,f,s,h=8*o-i-1,a=(1<<h)-1,c=a>>1,l=23===i?Math.pow(2,-24)-Math.pow(2,-77):0,p=n?0:o-1,g=n?1:-1,y=r<0||0===r&&1/r<0?1:0;for(r=Math.abs(r),isNaN(r)||r===1/0?(f=isNaN(r)?1:0,u=a):(u=Math.floor(Math.log(r)/Math.LN2),r*(s=Math.pow(2,-u))<1&&(u--,s*=2),(r+=u+c>=1?l/s:l*Math.pow(2,1-c))*s>=2&&(u++,s/=2),u+c>=a?(f=0,u=a):u+c>=1?(f=(r*s-1)*Math.pow(2,i),u+=c):(f=r*Math.pow(2,c-1)*Math.pow(2,i),u=0));i>=8;t[e+p]=255&f,p+=g,f/=256,i-=8);for(u=u<<i|f,h+=i;h>0;t[e+p]=255&u,p+=g,u/=256,h-=8);t[e+p-g]|=128*y}var _polyfill_node_buffer_a={}.toString,_polyfill_node_buffer_c=Array.isArray||function(t){return"[object Array]"==_polyfill_node_buffer_a.call(t)},_polyfill_node_buffer_l=50;function _polyfill_node_buffer_p(){return _polyfill_node_buffer_y.TYPED_ARRAY_SUPPORT?2147483647:1073741823}function g(t,r){if(_polyfill_node_buffer_p()<r)throw new RangeError("Invalid typed array length");return _polyfill_node_buffer_y.TYPED_ARRAY_SUPPORT?(t=new Uint8Array(r)).__proto__=_polyfill_node_buffer_y.prototype:(null===t&&(t=new _polyfill_node_buffer_y(r)),t.length=r),t}function _polyfill_node_buffer_y(t,r,e){if(!(_polyfill_node_buffer_y.TYPED_ARRAY_SUPPORT||this instanceof _polyfill_node_buffer_y))return new _polyfill_node_buffer_y(t,r,e);if("number"==typeof t){if("string"==typeof r)throw new Error("If encoding is specified then the first argument must be a string");return _polyfill_node_buffer_v(this,t)}return w(this,t,r,e)}function w(t,r,e,n){if("number"==typeof r)throw new TypeError('"value" argument must not be a number');return"undefined"!=typeof ArrayBuffer&&r instanceof ArrayBuffer?function(t,r,e,n){if(r.byteLength,e<0||r.byteLength<e)throw new RangeError("'offset' is out of bounds");if(r.byteLength<e+(n||0))throw new RangeError("'length' is out of bounds");r=void 0===e&&void 0===n?new Uint8Array(r):void 0===n?new Uint8Array(r,e):new Uint8Array(r,e,n);_polyfill_node_buffer_y.TYPED_ARRAY_SUPPORT?(t=r).__proto__=_polyfill_node_buffer_y.prototype:t=_polyfill_node_buffer_E(t,r);return t}(t,r,e,n):"string"==typeof r?function(t,r,e){"string"==typeof e&&""!==e||(e="utf8");if(!_polyfill_node_buffer_y.isEncoding(e))throw new TypeError('"encoding" must be a valid string encoding');var n=0|_polyfill_node_buffer_b(r,e);t=g(t,n);var i=t.write(r,e);i!==n&&(t=t.slice(0,i));return t}(t,r,e):function(t,r){if(_polyfill_node_buffer_R(r)){var e=0|A(r.length);return 0===(t=g(t,e)).length||r.copy(t,0,0,e),t}if(r){if("undefined"!=typeof ArrayBuffer&&r.buffer instanceof ArrayBuffer||"length"in r)return"number"!=typeof r.length||(n=r.length)!=n?g(t,0):_polyfill_node_buffer_E(t,r);if("Buffer"===r.type&&_polyfill_node_buffer_c(r.data))return _polyfill_node_buffer_E(t,r.data)}var n;throw new TypeError("First argument must be a string, Buffer, ArrayBuffer, Array, or array-like object.")}(t,r)}function _polyfill_node_buffer_d(t){if("number"!=typeof t)throw new TypeError('"size" argument must be a number');if(t<0)throw new RangeError('"size" argument must not be negative')}function _polyfill_node_buffer_v(t,r){if(_polyfill_node_buffer_d(r),t=g(t,r<0?0:0|A(r)),!_polyfill_node_buffer_y.TYPED_ARRAY_SUPPORT)for(var e=0;e<r;++e)t[e]=0;return t}function _polyfill_node_buffer_E(t,r){var e=r.length<0?0:0|A(r.length);t=g(t,e);for(var n=0;n<e;n+=1)t[n]=255&r[n];return t}function A(t){if(t>=_polyfill_node_buffer_p())throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x"+_polyfill_node_buffer_p().toString(16)+" bytes");return 0|t}function _polyfill_node_buffer_R(t){return!(null==t||!t._isBuffer)}function _polyfill_node_buffer_b(t,r){if(_polyfill_node_buffer_R(t))return t.length;if("undefined"!=typeof ArrayBuffer&&"function"==typeof ArrayBuffer.isView&&(ArrayBuffer.isView(t)||t instanceof ArrayBuffer))return t.byteLength;"string"!=typeof t&&(t=""+t);var e=t.length;if(0===e)return 0;for(var n=!1;;)switch(r){case"ascii":case"latin1":case"binary":return e;case"utf8":case"utf-8":case void 0:return K(t).length;case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return 2*e;case"hex":return e>>>1;case"base64":return Q(t).length;default:if(n)return K(t).length;r=(""+r).toLowerCase(),n=!0}}function _polyfill_node_buffer_m(t,r,e){var n=!1;if((void 0===r||r<0)&&(r=0),r>this.length)return"";if((void 0===e||e>this.length)&&(e=this.length),e<=0)return"";if((e>>>=0)<=(r>>>=0))return"";for(t||(t="utf8");;)switch(t){case"hex":return k(this,r,e);case"utf8":case"utf-8":return L(this,r,e);case"ascii":return _polyfill_node_buffer_D(this,r,e);case"latin1":case"binary":return x(this,r,e);case"base64":return _polyfill_node_buffer_O(this,r,e);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return _polyfill_node_buffer_N(this,r,e);default:if(n)throw new TypeError("Unknown encoding: "+t);t=(t+"").toLowerCase(),n=!0}}function _polyfill_node_buffer_(t,r,e){var n=t[r];t[r]=t[e],t[e]=n}function P(t,r,e,n,i){if(0===t.length)return-1;if("string"==typeof e?(n=e,e=0):e>2147483647?e=2147483647:e<-2147483648&&(e=-2147483648),e=+e,isNaN(e)&&(e=i?0:t.length-1),e<0&&(e=t.length+e),e>=t.length){if(i)return-1;e=t.length-1}else if(e<0){if(!i)return-1;e=0}if("string"==typeof r&&(r=_polyfill_node_buffer_y.from(r,n)),_polyfill_node_buffer_R(r))return 0===r.length?-1:_polyfill_node_buffer_T(t,r,e,n,i);if("number"==typeof r)return r&=255,_polyfill_node_buffer_y.TYPED_ARRAY_SUPPORT&&"function"==typeof Uint8Array.prototype.indexOf?i?Uint8Array.prototype.indexOf.call(t,r,e):Uint8Array.prototype.lastIndexOf.call(t,r,e):_polyfill_node_buffer_T(t,[r],e,n,i);throw new TypeError("val must be string, number or Buffer")}function _polyfill_node_buffer_T(t,r,e,n,i){var o,u=1,f=t.length,s=r.length;if(void 0!==n&&("ucs2"===(n=String(n).toLowerCase())||"ucs-2"===n||"utf16le"===n||"utf-16le"===n)){if(t.length<2||r.length<2)return-1;u=2,f/=2,s/=2,e/=2}function h(t,r){return 1===u?t[r]:t.readUInt16BE(r*u)}if(i){var a=-1;for(o=e;o<f;o++)if(h(t,o)===h(r,-1===a?0:o-a)){if(-1===a&&(a=o),o-a+1===s)return a*u}else-1!==a&&(o-=o-a),a=-1}else for(e+s>f&&(e=f-s),o=e;o>=0;o--){for(var c=!0,l=0;l<s;l++)if(h(t,o+l)!==h(r,l)){c=!1;break}if(c)return o}return-1}function U(t,r,e,n){e=Number(e)||0;var i=t.length-e;n?(n=Number(n))>i&&(n=i):n=i;var o=r.length;if(o%2!=0)throw new TypeError("Invalid hex string");n>o/2&&(n=o/2);for(var u=0;u<n;++u){var f=parseInt(r.substr(2*u,2),16);if(isNaN(f))return u;t[e+u]=f}return u}function B(t,r,e,n){return W(K(r,t.length-e),t,e,n)}function S(t,r,e,n){return W(function(t){for(var r=[],e=0;e<t.length;++e)r.push(255&t.charCodeAt(e));return r}(r),t,e,n)}function Y(t,r,e,n){return S(t,r,e,n)}function I(t,r,e,n){return W(Q(r),t,e,n)}function C(t,r,e,n){return W(function(t,r){for(var e,n,i,o=[],u=0;u<t.length&&!((r-=2)<0);++u)n=(e=t.charCodeAt(u))>>8,i=e%256,o.push(i),o.push(n);return o}(r,t.length-e),t,e,n)}function _polyfill_node_buffer_O(t,r,e){return 0===r&&e===t.length?_polyfill_node_buffer_f(t):_polyfill_node_buffer_f(t.slice(r,e))}function L(t,r,e){e=Math.min(t.length,e);for(var n=[],i=r;i<e;){var o,u,f,s,h=t[i],a=null,c=h>239?4:h>223?3:h>191?2:1;if(i+c<=e)switch(c){case 1:h<128&&(a=h);break;case 2:128==(192&(o=t[i+1]))&&(s=(31&h)<<6|63&o)>127&&(a=s);break;case 3:o=t[i+1],u=t[i+2],128==(192&o)&&128==(192&u)&&(s=(15&h)<<12|(63&o)<<6|63&u)>2047&&(s<55296||s>57343)&&(a=s);break;case 4:o=t[i+1],u=t[i+2],f=t[i+3],128==(192&o)&&128==(192&u)&&128==(192&f)&&(s=(15&h)<<18|(63&o)<<12|(63&u)<<6|63&f)>65535&&s<1114112&&(a=s)}null===a?(a=65533,c=1):a>65535&&(a-=65536,n.push(a>>>10&1023|55296),a=56320|1023&a),n.push(a),i+=c}return function(t){var r=t.length;if(r<=M)return String.fromCharCode.apply(String,t);var e="",n=0;for(;n<r;)e+=String.fromCharCode.apply(String,t.slice(n,n+=M));return e}(n)}_polyfill_node_buffer_y.TYPED_ARRAY_SUPPORT=void 0===_polyfill_node_global_e.TYPED_ARRAY_SUPPORT||_polyfill_node_global_e.TYPED_ARRAY_SUPPORT,_polyfill_node_buffer_p(),_polyfill_node_buffer_y.poolSize=8192,_polyfill_node_buffer_y._augment=function(t){return t.__proto__=_polyfill_node_buffer_y.prototype,t},_polyfill_node_buffer_y.from=function(t,r,e){return w(null,t,r,e)},_polyfill_node_buffer_y.TYPED_ARRAY_SUPPORT&&(_polyfill_node_buffer_y.prototype.__proto__=Uint8Array.prototype,_polyfill_node_buffer_y.__proto__=Uint8Array,"undefined"!=typeof Symbol&&Symbol.species&&_polyfill_node_buffer_y[Symbol.species]),_polyfill_node_buffer_y.alloc=function(t,r,e){return function(t,r,e,n){return _polyfill_node_buffer_d(r),r<=0?g(t,r):void 0!==e?"string"==typeof n?g(t,r).fill(e,n):g(t,r).fill(e):g(t,r)}(null,t,r,e)},_polyfill_node_buffer_y.allocUnsafe=function(t){return _polyfill_node_buffer_v(null,t)},_polyfill_node_buffer_y.allocUnsafeSlow=function(t){return _polyfill_node_buffer_v(null,t)},_polyfill_node_buffer_y.isBuffer=X,_polyfill_node_buffer_y.compare=function(t,r){if(!_polyfill_node_buffer_R(t)||!_polyfill_node_buffer_R(r))throw new TypeError("Arguments must be Buffers");if(t===r)return 0;for(var e=t.length,n=r.length,i=0,o=Math.min(e,n);i<o;++i)if(t[i]!==r[i]){e=t[i],n=r[i];break}return e<n?-1:n<e?1:0},_polyfill_node_buffer_y.isEncoding=function(t){switch(String(t).toLowerCase()){case"hex":case"utf8":case"utf-8":case"ascii":case"latin1":case"binary":case"base64":case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return!0;default:return!1}},_polyfill_node_buffer_y.concat=function(t,r){if(!_polyfill_node_buffer_c(t))throw new TypeError('"list" argument must be an Array of Buffers');if(0===t.length)return _polyfill_node_buffer_y.alloc(0);var e;if(void 0===r)for(r=0,e=0;e<t.length;++e)r+=t[e].length;var n=_polyfill_node_buffer_y.allocUnsafe(r),i=0;for(e=0;e<t.length;++e){var o=t[e];if(!_polyfill_node_buffer_R(o))throw new TypeError('"list" argument must be an Array of Buffers');o.copy(n,i),i+=o.length}return n},_polyfill_node_buffer_y.byteLength=_polyfill_node_buffer_b,_polyfill_node_buffer_y.prototype._isBuffer=!0,_polyfill_node_buffer_y.prototype.swap16=function(){var t=this.length;if(t%2!=0)throw new RangeError("Buffer size must be a multiple of 16-bits");for(var r=0;r<t;r+=2)_polyfill_node_buffer_(this,r,r+1);return this},_polyfill_node_buffer_y.prototype.swap32=function(){var t=this.length;if(t%4!=0)throw new RangeError("Buffer size must be a multiple of 32-bits");for(var r=0;r<t;r+=4)_polyfill_node_buffer_(this,r,r+3),_polyfill_node_buffer_(this,r+1,r+2);return this},_polyfill_node_buffer_y.prototype.swap64=function(){var t=this.length;if(t%8!=0)throw new RangeError("Buffer size must be a multiple of 64-bits");for(var r=0;r<t;r+=8)_polyfill_node_buffer_(this,r,r+7),_polyfill_node_buffer_(this,r+1,r+6),_polyfill_node_buffer_(this,r+2,r+5),_polyfill_node_buffer_(this,r+3,r+4);return this},_polyfill_node_buffer_y.prototype.toString=function(){var t=0|this.length;return 0===t?"":0===arguments.length?L(this,0,t):_polyfill_node_buffer_m.apply(this,arguments)},_polyfill_node_buffer_y.prototype.equals=function(t){if(!_polyfill_node_buffer_R(t))throw new TypeError("Argument must be a Buffer");return this===t||0===_polyfill_node_buffer_y.compare(this,t)},_polyfill_node_buffer_y.prototype.inspect=function(){var t="";return this.length>0&&(t=this.toString("hex",0,50).match(/.{2}/g).join(" "),this.length>50&&(t+=" ... ")),"<Buffer "+t+">"},_polyfill_node_buffer_y.prototype.compare=function(t,r,e,n,i){if(!_polyfill_node_buffer_R(t))throw new TypeError("Argument must be a Buffer");if(void 0===r&&(r=0),void 0===e&&(e=t?t.length:0),void 0===n&&(n=0),void 0===i&&(i=this.length),r<0||e>t.length||n<0||i>this.length)throw new RangeError("out of range index");if(n>=i&&r>=e)return 0;if(n>=i)return-1;if(r>=e)return 1;if(this===t)return 0;for(var o=(i>>>=0)-(n>>>=0),u=(e>>>=0)-(r>>>=0),f=Math.min(o,u),s=this.slice(n,i),h=t.slice(r,e),a=0;a<f;++a)if(s[a]!==h[a]){o=s[a],u=h[a];break}return o<u?-1:u<o?1:0},_polyfill_node_buffer_y.prototype.includes=function(t,r,e){return-1!==this.indexOf(t,r,e)},_polyfill_node_buffer_y.prototype.indexOf=function(t,r,e){return P(this,t,r,e,!0)},_polyfill_node_buffer_y.prototype.lastIndexOf=function(t,r,e){return P(this,t,r,e,!1)},_polyfill_node_buffer_y.prototype.write=function(t,r,e,n){if(void 0===r)n="utf8",e=this.length,r=0;else if(void 0===e&&"string"==typeof r)n=r,e=this.length,r=0;else{if(!isFinite(r))throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");r|=0,isFinite(e)?(e|=0,void 0===n&&(n="utf8")):(n=e,e=void 0)}var i=this.length-r;if((void 0===e||e>i)&&(e=i),t.length>0&&(e<0||r<0)||r>this.length)throw new RangeError("Attempt to write outside buffer bounds");n||(n="utf8");for(var o=!1;;)switch(n){case"hex":return U(this,t,r,e);case"utf8":case"utf-8":return B(this,t,r,e);case"ascii":return S(this,t,r,e);case"latin1":case"binary":return Y(this,t,r,e);case"base64":return I(this,t,r,e);case"ucs2":case"ucs-2":case"utf16le":case"utf-16le":return C(this,t,r,e);default:if(o)throw new TypeError("Unknown encoding: "+n);n=(""+n).toLowerCase(),o=!0}},_polyfill_node_buffer_y.prototype.toJSON=function(){return{type:"Buffer",data:Array.prototype.slice.call(this._arr||this,0)}};var M=4096;function _polyfill_node_buffer_D(t,r,e){var n="";e=Math.min(t.length,e);for(var i=r;i<e;++i)n+=String.fromCharCode(127&t[i]);return n}function x(t,r,e){var n="";e=Math.min(t.length,e);for(var i=r;i<e;++i)n+=String.fromCharCode(t[i]);return n}function k(t,r,e){var n=t.length;(!r||r<0)&&(r=0),(!e||e<0||e>n)&&(e=n);for(var i="",o=r;o<e;++o)i+=H(t[o]);return i}function _polyfill_node_buffer_N(t,r,e){for(var n=t.slice(r,e),i="",o=0;o<n.length;o+=2)i+=String.fromCharCode(n[o]+256*n[o+1]);return i}function z(t,r,e){if(t%1!=0||t<0)throw new RangeError("offset is not uint");if(t+r>e)throw new RangeError("Trying to access beyond buffer length")}function F(t,r,e,n,i,o){if(!_polyfill_node_buffer_R(t))throw new TypeError('"buffer" argument must be a Buffer instance');if(r>i||r<o)throw new RangeError('"value" argument is out of bounds');if(e+n>t.length)throw new RangeError("Index out of range")}function _polyfill_node_buffer_j(t,r,e,n){r<0&&(r=65535+r+1);for(var i=0,o=Math.min(t.length-e,2);i<o;++i)t[e+i]=(r&255<<8*(n?i:1-i))>>>8*(n?i:1-i)}function V(t,r,e,n){r<0&&(r=4294967295+r+1);for(var i=0,o=Math.min(t.length-e,4);i<o;++i)t[e+i]=r>>>8*(n?i:3-i)&255}function q(t,r,e,n,i,o){if(e+n>t.length)throw new RangeError("Index out of range");if(e<0)throw new RangeError("Index out of range")}function J(t,r,e,n,i){return i||q(t,0,e,4),_polyfill_node_buffer_h(t,r,e,n,23,4),e+4}function Z(t,r,e,n,i){return i||q(t,0,e,8),_polyfill_node_buffer_h(t,r,e,n,52,8),e+8}_polyfill_node_buffer_y.prototype.slice=function(t,r){var e,n=this.length;if((t=~~t)<0?(t+=n)<0&&(t=0):t>n&&(t=n),(r=void 0===r?n:~~r)<0?(r+=n)<0&&(r=0):r>n&&(r=n),r<t&&(r=t),_polyfill_node_buffer_y.TYPED_ARRAY_SUPPORT)(e=this.subarray(t,r)).__proto__=_polyfill_node_buffer_y.prototype;else{var i=r-t;e=new _polyfill_node_buffer_y(i,void 0);for(var o=0;o<i;++o)e[o]=this[o+t]}return e},_polyfill_node_buffer_y.prototype.readUIntLE=function(t,r,e){t|=0,r|=0,e||z(t,r,this.length);for(var n=this[t],i=1,o=0;++o<r&&(i*=256);)n+=this[t+o]*i;return n},_polyfill_node_buffer_y.prototype.readUIntBE=function(t,r,e){t|=0,r|=0,e||z(t,r,this.length);for(var n=this[t+--r],i=1;r>0&&(i*=256);)n+=this[t+--r]*i;return n},_polyfill_node_buffer_y.prototype.readUInt8=function(t,r){return r||z(t,1,this.length),this[t]},_polyfill_node_buffer_y.prototype.readUInt16LE=function(t,r){return r||z(t,2,this.length),this[t]|this[t+1]<<8},_polyfill_node_buffer_y.prototype.readUInt16BE=function(t,r){return r||z(t,2,this.length),this[t]<<8|this[t+1]},_polyfill_node_buffer_y.prototype.readUInt32LE=function(t,r){return r||z(t,4,this.length),(this[t]|this[t+1]<<8|this[t+2]<<16)+16777216*this[t+3]},_polyfill_node_buffer_y.prototype.readUInt32BE=function(t,r){return r||z(t,4,this.length),16777216*this[t]+(this[t+1]<<16|this[t+2]<<8|this[t+3])},_polyfill_node_buffer_y.prototype.readIntLE=function(t,r,e){t|=0,r|=0,e||z(t,r,this.length);for(var n=this[t],i=1,o=0;++o<r&&(i*=256);)n+=this[t+o]*i;return n>=(i*=128)&&(n-=Math.pow(2,8*r)),n},_polyfill_node_buffer_y.prototype.readIntBE=function(t,r,e){t|=0,r|=0,e||z(t,r,this.length);for(var n=r,i=1,o=this[t+--n];n>0&&(i*=256);)o+=this[t+--n]*i;return o>=(i*=128)&&(o-=Math.pow(2,8*r)),o},_polyfill_node_buffer_y.prototype.readInt8=function(t,r){return r||z(t,1,this.length),128&this[t]?-1*(255-this[t]+1):this[t]},_polyfill_node_buffer_y.prototype.readInt16LE=function(t,r){r||z(t,2,this.length);var e=this[t]|this[t+1]<<8;return 32768&e?4294901760|e:e},_polyfill_node_buffer_y.prototype.readInt16BE=function(t,r){r||z(t,2,this.length);var e=this[t+1]|this[t]<<8;return 32768&e?4294901760|e:e},_polyfill_node_buffer_y.prototype.readInt32LE=function(t,r){return r||z(t,4,this.length),this[t]|this[t+1]<<8|this[t+2]<<16|this[t+3]<<24},_polyfill_node_buffer_y.prototype.readInt32BE=function(t,r){return r||z(t,4,this.length),this[t]<<24|this[t+1]<<16|this[t+2]<<8|this[t+3]},_polyfill_node_buffer_y.prototype.readFloatLE=function(t,r){return r||z(t,4,this.length),_polyfill_node_buffer_s(this,t,!0,23,4)},_polyfill_node_buffer_y.prototype.readFloatBE=function(t,r){return r||z(t,4,this.length),_polyfill_node_buffer_s(this,t,!1,23,4)},_polyfill_node_buffer_y.prototype.readDoubleLE=function(t,r){return r||z(t,8,this.length),_polyfill_node_buffer_s(this,t,!0,52,8)},_polyfill_node_buffer_y.prototype.readDoubleBE=function(t,r){return r||z(t,8,this.length),_polyfill_node_buffer_s(this,t,!1,52,8)},_polyfill_node_buffer_y.prototype.writeUIntLE=function(t,r,e,n){(t=+t,r|=0,e|=0,n)||F(this,t,r,e,Math.pow(2,8*e)-1,0);var i=1,o=0;for(this[r]=255&t;++o<e&&(i*=256);)this[r+o]=t/i&255;return r+e},_polyfill_node_buffer_y.prototype.writeUIntBE=function(t,r,e,n){(t=+t,r|=0,e|=0,n)||F(this,t,r,e,Math.pow(2,8*e)-1,0);var i=e-1,o=1;for(this[r+i]=255&t;--i>=0&&(o*=256);)this[r+i]=t/o&255;return r+e},_polyfill_node_buffer_y.prototype.writeUInt8=function(t,r,e){return t=+t,r|=0,e||F(this,t,r,1,255,0),_polyfill_node_buffer_y.TYPED_ARRAY_SUPPORT||(t=Math.floor(t)),this[r]=255&t,r+1},_polyfill_node_buffer_y.prototype.writeUInt16LE=function(t,r,e){return t=+t,r|=0,e||F(this,t,r,2,65535,0),_polyfill_node_buffer_y.TYPED_ARRAY_SUPPORT?(this[r]=255&t,this[r+1]=t>>>8):_polyfill_node_buffer_j(this,t,r,!0),r+2},_polyfill_node_buffer_y.prototype.writeUInt16BE=function(t,r,e){return t=+t,r|=0,e||F(this,t,r,2,65535,0),_polyfill_node_buffer_y.TYPED_ARRAY_SUPPORT?(this[r]=t>>>8,this[r+1]=255&t):_polyfill_node_buffer_j(this,t,r,!1),r+2},_polyfill_node_buffer_y.prototype.writeUInt32LE=function(t,r,e){return t=+t,r|=0,e||F(this,t,r,4,4294967295,0),_polyfill_node_buffer_y.TYPED_ARRAY_SUPPORT?(this[r+3]=t>>>24,this[r+2]=t>>>16,this[r+1]=t>>>8,this[r]=255&t):V(this,t,r,!0),r+4},_polyfill_node_buffer_y.prototype.writeUInt32BE=function(t,r,e){return t=+t,r|=0,e||F(this,t,r,4,4294967295,0),_polyfill_node_buffer_y.TYPED_ARRAY_SUPPORT?(this[r]=t>>>24,this[r+1]=t>>>16,this[r+2]=t>>>8,this[r+3]=255&t):V(this,t,r,!1),r+4},_polyfill_node_buffer_y.prototype.writeIntLE=function(t,r,e,n){if(t=+t,r|=0,!n){var i=Math.pow(2,8*e-1);F(this,t,r,e,i-1,-i)}var o=0,u=1,f=0;for(this[r]=255&t;++o<e&&(u*=256);)t<0&&0===f&&0!==this[r+o-1]&&(f=1),this[r+o]=(t/u|0)-f&255;return r+e},_polyfill_node_buffer_y.prototype.writeIntBE=function(t,r,e,n){if(t=+t,r|=0,!n){var i=Math.pow(2,8*e-1);F(this,t,r,e,i-1,-i)}var o=e-1,u=1,f=0;for(this[r+o]=255&t;--o>=0&&(u*=256);)t<0&&0===f&&0!==this[r+o+1]&&(f=1),this[r+o]=(t/u|0)-f&255;return r+e},_polyfill_node_buffer_y.prototype.writeInt8=function(t,r,e){return t=+t,r|=0,e||F(this,t,r,1,127,-128),_polyfill_node_buffer_y.TYPED_ARRAY_SUPPORT||(t=Math.floor(t)),t<0&&(t=255+t+1),this[r]=255&t,r+1},_polyfill_node_buffer_y.prototype.writeInt16LE=function(t,r,e){return t=+t,r|=0,e||F(this,t,r,2,32767,-32768),_polyfill_node_buffer_y.TYPED_ARRAY_SUPPORT?(this[r]=255&t,this[r+1]=t>>>8):_polyfill_node_buffer_j(this,t,r,!0),r+2},_polyfill_node_buffer_y.prototype.writeInt16BE=function(t,r,e){return t=+t,r|=0,e||F(this,t,r,2,32767,-32768),_polyfill_node_buffer_y.TYPED_ARRAY_SUPPORT?(this[r]=t>>>8,this[r+1]=255&t):_polyfill_node_buffer_j(this,t,r,!1),r+2},_polyfill_node_buffer_y.prototype.writeInt32LE=function(t,r,e){return t=+t,r|=0,e||F(this,t,r,4,2147483647,-2147483648),_polyfill_node_buffer_y.TYPED_ARRAY_SUPPORT?(this[r]=255&t,this[r+1]=t>>>8,this[r+2]=t>>>16,this[r+3]=t>>>24):V(this,t,r,!0),r+4},_polyfill_node_buffer_y.prototype.writeInt32BE=function(t,r,e){return t=+t,r|=0,e||F(this,t,r,4,2147483647,-2147483648),t<0&&(t=4294967295+t+1),_polyfill_node_buffer_y.TYPED_ARRAY_SUPPORT?(this[r]=t>>>24,this[r+1]=t>>>16,this[r+2]=t>>>8,this[r+3]=255&t):V(this,t,r,!1),r+4},_polyfill_node_buffer_y.prototype.writeFloatLE=function(t,r,e){return J(this,t,r,!0,e)},_polyfill_node_buffer_y.prototype.writeFloatBE=function(t,r,e){return J(this,t,r,!1,e)},_polyfill_node_buffer_y.prototype.writeDoubleLE=function(t,r,e){return Z(this,t,r,!0,e)},_polyfill_node_buffer_y.prototype.writeDoubleBE=function(t,r,e){return Z(this,t,r,!1,e)},_polyfill_node_buffer_y.prototype.copy=function(t,r,e,n){if(e||(e=0),n||0===n||(n=this.length),r>=t.length&&(r=t.length),r||(r=0),n>0&&n<e&&(n=e),n===e)return 0;if(0===t.length||0===this.length)return 0;if(r<0)throw new RangeError("targetStart out of bounds");if(e<0||e>=this.length)throw new RangeError("sourceStart out of bounds");if(n<0)throw new RangeError("sourceEnd out of bounds");n>this.length&&(n=this.length),t.length-r<n-e&&(n=t.length-r+e);var i,o=n-e;if(this===t&&e<r&&r<n)for(i=o-1;i>=0;--i)t[i+r]=this[i+e];else if(o<1e3||!_polyfill_node_buffer_y.TYPED_ARRAY_SUPPORT)for(i=0;i<o;++i)t[i+r]=this[i+e];else Uint8Array.prototype.set.call(t,this.subarray(e,e+o),r);return o},_polyfill_node_buffer_y.prototype.fill=function(t,r,e,n){if("string"==typeof t){if("string"==typeof r?(n=r,r=0,e=this.length):"string"==typeof e&&(n=e,e=this.length),1===t.length){var i=t.charCodeAt(0);i<256&&(t=i)}if(void 0!==n&&"string"!=typeof n)throw new TypeError("encoding must be a string");if("string"==typeof n&&!_polyfill_node_buffer_y.isEncoding(n))throw new TypeError("Unknown encoding: "+n)}else"number"==typeof t&&(t&=255);if(r<0||this.length<r||this.length<e)throw new RangeError("Out of range index");if(e<=r)return this;var o;if(r>>>=0,e=void 0===e?this.length:e>>>0,t||(t=0),"number"==typeof t)for(o=r;o<e;++o)this[o]=t;else{var u=_polyfill_node_buffer_R(t)?t:K(new _polyfill_node_buffer_y(t,n).toString()),f=u.length;for(o=0;o<e-r;++o)this[o+r]=u[o%f]}return this};var G=/[^+\/0-9A-Za-z-_]/g;function H(t){return t<16?"0"+t.toString(16):t.toString(16)}function K(t,r){var e;r=r||1/0;for(var n=t.length,i=null,o=[],u=0;u<n;++u){if((e=t.charCodeAt(u))>55295&&e<57344){if(!i){if(e>56319){(r-=3)>-1&&o.push(239,191,189);continue}if(u+1===n){(r-=3)>-1&&o.push(239,191,189);continue}i=e;continue}if(e<56320){(r-=3)>-1&&o.push(239,191,189),i=e;continue}e=65536+(i-55296<<10|e-56320)}else i&&(r-=3)>-1&&o.push(239,191,189);if(i=null,e<128){if((r-=1)<0)break;o.push(e)}else if(e<2048){if((r-=2)<0)break;o.push(e>>6|192,63&e|128)}else if(e<65536){if((r-=3)<0)break;o.push(e>>12|224,e>>6&63|128,63&e|128)}else{if(!(e<1114112))throw new Error("Invalid code point");if((r-=4)<0)break;o.push(e>>18|240,e>>12&63|128,e>>6&63|128,63&e|128)}}return o}function Q(t){return function(t){var r,u,f,s,h,a;_polyfill_node_buffer_i||_polyfill_node_buffer_o();var c=t.length;if(c%4>0)throw new Error("Invalid string. Length must be a multiple of 4");h="="===t[c-2]?2:"="===t[c-1]?1:0,a=new _polyfill_node_buffer_n(3*c/4-h),f=h>0?c-4:c;var l=0;for(r=0,u=0;r<f;r+=4,u+=3)s=_polyfill_node_buffer_e[t.charCodeAt(r)]<<18|_polyfill_node_buffer_e[t.charCodeAt(r+1)]<<12|_polyfill_node_buffer_e[t.charCodeAt(r+2)]<<6|_polyfill_node_buffer_e[t.charCodeAt(r+3)],a[l++]=s>>16&255,a[l++]=s>>8&255,a[l++]=255&s;return 2===h?(s=_polyfill_node_buffer_e[t.charCodeAt(r)]<<2|_polyfill_node_buffer_e[t.charCodeAt(r+1)]>>4,a[l++]=255&s):1===h&&(s=_polyfill_node_buffer_e[t.charCodeAt(r)]<<10|_polyfill_node_buffer_e[t.charCodeAt(r+1)]<<4|_polyfill_node_buffer_e[t.charCodeAt(r+2)]>>2,a[l++]=s>>8&255,a[l++]=255&s),a}(function(t){if((t=function(t){return t.trim?t.trim():t.replace(/^\s+|\s+$/g,"")}(t).replace(G,"")).length<2)return"";for(;t.length%4!=0;)t+="=";return t}(t))}function W(t,r,e,n){for(var i=0;i<n&&!(i+e>=r.length||i>=t.length);++i)r[i+e]=t[i];return i}function X(t){return null!=t&&(!!t._isBuffer||$(t)||function(t){return"function"==typeof t.readFloatLE&&"function"==typeof t.slice&&$(t.slice(0,0))}(t))}function $(t){return!!t.constructor&&"function"==typeof t.constructor.isBuffer&&t.constructor.isBuffer(t)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/node_modules/.pnpm/uuid@9.0.1/node_modules/uuid/dist/esm-browser/native.js
var native_o={randomUUID:"undefined"!=typeof crypto&&crypto.randomUUID&&crypto.randomUUID.bind(crypto)};

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/node_modules/.pnpm/uuid@9.0.1/node_modules/uuid/dist/esm-browser/rng.js
let rng_t;const rng_e=new Uint8Array(16);function rng_o(){if(!rng_t&&(rng_t="undefined"!=typeof crypto&&crypto.getRandomValues&&crypto.getRandomValues.bind(crypto),!rng_t))throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");return rng_t(rng_e)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/node_modules/.pnpm/uuid@9.0.1/node_modules/uuid/dist/esm-browser/stringify.js
const stringify_t=[];for(let n=0;n<256;++n)stringify_t.push((n+256).toString(16).slice(1));function stringify_n(n,o=0){return stringify_t[n[o+0]]+stringify_t[n[o+1]]+stringify_t[n[o+2]]+stringify_t[n[o+3]]+"-"+stringify_t[n[o+4]]+stringify_t[n[o+5]]+"-"+stringify_t[n[o+6]]+stringify_t[n[o+7]]+"-"+stringify_t[n[o+8]]+stringify_t[n[o+9]]+"-"+stringify_t[n[o+10]]+stringify_t[n[o+11]]+stringify_t[n[o+12]]+stringify_t[n[o+13]]+stringify_t[n[o+14]]+stringify_t[n[o+15]]}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/node_modules/.pnpm/uuid@9.0.1/node_modules/uuid/dist/esm-browser/v4.js
function v4_t(t,m,i){if(native_o.randomUUID&&!m&&!t)return native_o.randomUUID();const f=(t=t||{}).random||(t.rng||rng_o)();return f[6]=15&f[6]|64,f[8]=63&f[8]|128,stringify_n(f)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/node_modules/.pnpm/uuid@9.0.1/node_modules/uuid/dist/esm-browser/regex.js
var regex_a=/^(?:[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}|00000000-0000-0000-0000-000000000000)$/i;

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/node_modules/.pnpm/uuid@9.0.1/node_modules/uuid/dist/esm-browser/validate.js
function validate_e(e){return"string"==typeof e&&regex_a.test(e)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/internal/utils.js
function utils_o(t){return(t,e)=>{if(!t)throw new Error(e)}}function utils_i(t,e){if("string"!=typeof t||"string"!=typeof e)return NaN;const r=t.split("."),n=e.split(".");function o(t){return/^\d+$/.test(t)}if(!r.every(o)||!n.every(o))return NaN;for(;r.length<n.length;)r.push("0");for(;n.length<r.length;)n.push("0");for(let t=0;t<r.length;++t)if(Number(r[t])!=Number(n[t]))return Number(r[t])>Number(n[t])?1:-1;return 0}function utils_c(){return v4_t()}function utils_u(t){return Object.keys(t).forEach((e=>{null!==t[e]&&void 0!==t[e]&&"object"==typeof t[e]&&utils_u(t[e])})),Object.freeze(t)}function utils_s(t,e,...r){const n=t(...r);return n.then((t=>{e&&e(void 0,t)})).catch((t=>{e&&e(t)})),n}function utils_f(t,e,...r){const n=t(...r);return n.then((()=>{e&&e(null)})).catch((t=>{e&&e(t)})),n}function utils_l(t,e,...r){const n=t(...r);return n.then((t=>{e&&e(null,t)})).catch((t=>{e&&e(t,null)})),n}function utils_a(t,e,r){return new Promise(((n,o)=>{const i=setTimeout(o,e,r);t().then((t=>{clearTimeout(i),n(t)})).catch((t=>{clearTimeout(i),o(t)}))}))}function utils_p(t){const e=new URL("https://teams.microsoft.com/l/entity/"+encodeURIComponent(t.appId.toString())+"/"+encodeURIComponent(t.pageId));return t.webUrl&&e.searchParams.append("webUrl",t.webUrl.toString()),(t.chatId||t.channelId||t.subPageId)&&e.searchParams.append("context",JSON.stringify({chatId:t.chatId,channelId:t.channelId,subEntityId:t.subPageId})),e.toString()}function utils_d(t){return!(utils_i(`${t.majorVersion}.${t.minorVersion}`,`${d.majorVersion}.${d.minorVersion}`)>=0)}function utils_m(t){return"https:"===t.protocol}function utils_h(e,r){return new Promise(((n,o)=>{if(e||o("MimeType cannot be null or empty."),r||o("Base64 string cannot be null or empty."),e.startsWith("image/")){const t=atob(r),o=new Uint8Array(t.length);for(let e=0;e<t.length;e++)o[e]=t.charCodeAt(e);n(new Blob([o],{type:e}))}const i=_polyfill_node_buffer_y.from(r,"base64").toString();n(new Blob([i],{type:e}))}))}function utils_b(t){return new Promise(((e,r)=>{0===t.size&&r(new Error("Blob cannot be empty."));const n=new FileReader;n.onloadend=()=>{n.result?e(n.result.toString().split(",")[1]):r(new Error("Failed to read the blob"))},n.onerror=()=>{r(n.error)},n.readAsDataURL(t)}))}function utils_w(){if(utils_g())throw new Error("window object undefined at SSR check");return window}function utils_g(){return"undefined"==typeof window}function utils_y(t,e){if(utils_v(t)||!function(t){return t.length<256&&t.length>4}(t)||!function(t){for(let e=0;e<t.length;e++){const r=t.charCodeAt(e);if(r<32||r>126)return!1}return!0}(t))throw e||new Error("id is not valid.")}function utils_j(t,e){const r=t.toString().toLocaleLowerCase();if(utils_v(r))throw new Error("Invalid Url");if(r.length>2048)throw new Error("Url exceeds the maximum size of 2048 characters");if(!utils_m(t))throw new Error("Url should be a valid https url")}function utils_E(t){const e=document.createElement("a");return e.href=t,new URL(e.href)}function utils_v(t){return new RegExp(`${/<script[^>]*>|&lt;script[^&]*&gt;|%3Cscript[^%]*%3E/gi.source}|${/<\/script[^>]*>|&lt;\/script[^&]*&gt;|%3C\/script[^%]*%3E/gi.source}`,"gi").test(t)}function utils_I(t){if(!t)throw new Error("id must not be empty");if(!1===validate_e(t))throw new Error("id must be a valid UUID")}const utils_U=!!performance&&"now"in performance;function utils_O(){return utils_U?performance.now()+performance.timeOrigin:void 0}function utils_S(t,e=0){if(e>1e3)return!1;if(void 0===t||"boolean"==typeof t||"number"==typeof t||"bigint"==typeof t||"string"==typeof t||null===t)return!0;if(Array.isArray(t))return t.every((t=>utils_S(t,e+1)));return!("object"!=typeof t||"[object Object]"!==Object.prototype.toString.call(t)||Object.getPrototypeOf(t)!==Object.prototype&&null!==Object.getPrototypeOf(t))&&Object.keys(t).every((r=>utils_S(t[r],e+1)))}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/uuidObject.js
class uuidObject_n{constructor(n=utils_c()){this.uuid=n,utils_I(n)}toString(){return this.uuid}serialize(){return this.toString()}}function uuidObject_r(i){if(!(i instanceof uuidObject_n))throw new Error(`Potential id (${JSON.stringify(i)}) is invalid; it is not an instance of UUID class.`)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/internal/globalVars.js
class globalVars_e{}globalVars_e.initializeCalled=!1,globalVars_e.initializeCompleted=!1,globalVars_e.additionalValidOrigins=[],globalVars_e.initializePromise=void 0,globalVars_e.isFramelessWindow=!1,globalVars_e.frameContext=void 0,globalVars_e.hostClientType=void 0,globalVars_e.printCapabilityEnabled=!1,globalVars_e.teamsJsInstanceId=(new uuidObject_n).toString();

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/_virtual/browser.js
var browser_e={exports:{}};

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/node_modules/.pnpm/ms@2.1.2/node_modules/ms/index.js
var ms_e,ms_r;function ms_s(){if(ms_r)return ms_e;ms_r=1;var s=1e3,n=60*s,a=60*n,t=24*a,c=7*t,u=365.25*t;function i(e,r,s,n){var a=r>=1.5*s;return Math.round(e/s)+" "+n+(a?"s":"")}return ms_e=function(e,r){r=r||{};var o=typeof e;if("string"===o&&e.length>0)return function(e){if((e=String(e)).length>100)return;var r=/^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(e);if(!r)return;var i=parseFloat(r[1]);switch((r[2]||"ms").toLowerCase()){case"years":case"year":case"yrs":case"yr":case"y":return i*u;case"weeks":case"week":case"w":return i*c;case"days":case"day":case"d":return i*t;case"hours":case"hour":case"hrs":case"hr":case"h":return i*a;case"minutes":case"minute":case"mins":case"min":case"m":return i*n;case"seconds":case"second":case"secs":case"sec":case"s":return i*s;case"milliseconds":case"millisecond":case"msecs":case"msec":case"ms":return i;default:return}}(e);if("number"===o&&isFinite(e))return r.long?function(e){var r=Math.abs(e);if(r>=t)return i(e,r,t,"day");if(r>=a)return i(e,r,a,"hour");if(r>=n)return i(e,r,n,"minute");if(r>=s)return i(e,r,s,"second");return e+" ms"}(e):function(e){var r=Math.abs(e);if(r>=t)return Math.round(e/t)+"d";if(r>=a)return Math.round(e/a)+"h";if(r>=n)return Math.round(e/n)+"m";if(r>=s)return Math.round(e/s)+"s";return e+"ms"}(e);throw new Error("val is not a non-empty string or a valid number. val="+JSON.stringify(e))}}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/node_modules/.pnpm/debug@4.3.5/node_modules/debug/src/common.js
var common_n=function(n){function t(e){let n,s,o,a=null;function l(...e){if(!l.enabled)return;const r=l,s=Number(new Date),o=s-(n||s);r.diff=o,r.prev=n,r.curr=s,n=s,e[0]=t.coerce(e[0]),"string"!=typeof e[0]&&e.unshift("%O");let a=0;e[0]=e[0].replace(/%([a-zA-Z%])/g,((n,s)=>{if("%%"===n)return"%";a++;const o=t.formatters[s];if("function"==typeof o){const t=e[a];n=o.call(r,t),e.splice(a,1),a--}return n})),t.formatArgs.call(r,e);(r.log||t.log).apply(r,e)}return l.namespace=e,l.useColors=t.useColors(),l.color=t.selectColor(e),l.extend=r,l.destroy=t.destroy,Object.defineProperty(l,"enabled",{enumerable:!0,configurable:!1,get:()=>null!==a?a:(s!==t.namespaces&&(s=t.namespaces,o=t.enabled(e)),o),set:e=>{a=e}}),"function"==typeof t.init&&t.init(l),l}function r(e,n){const r=t(this.namespace+(void 0===n?":":n)+e);return r.log=this.log,r}function s(e){return e.toString().substring(2,e.toString().length-2).replace(/\.\*\?$/,"*")}return t.debug=t,t.default=t,t.coerce=function(e){if(e instanceof Error)return e.stack||e.message;return e},t.disable=function(){const e=[...t.names.map(s),...t.skips.map(s).map((e=>"-"+e))].join(",");return t.enable(""),e},t.enable=function(e){let n;t.save(e),t.namespaces=e,t.names=[],t.skips=[];const r=("string"==typeof e?e:"").split(/[\s,]+/),s=r.length;for(n=0;n<s;n++)r[n]&&("-"===(e=r[n].replace(/\*/g,".*?"))[0]?t.skips.push(new RegExp("^"+e.slice(1)+"$")):t.names.push(new RegExp("^"+e+"$")))},t.enabled=function(e){if("*"===e[e.length-1])return!0;let n,r;for(n=0,r=t.skips.length;n<r;n++)if(t.skips[n].test(e))return!1;for(n=0,r=t.names.length;n<r;n++)if(t.names[n].test(e))return!0;return!1},t.humanize=ms_s(),t.destroy=function(){console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.")},Object.keys(n).forEach((e=>{t[e]=n[e]})),t.names=[],t.skips=[],t.formatters={},t.selectColor=function(e){let n=0;for(let t=0;t<e.length;t++)n=(n<<5)-n+e.charCodeAt(t),n|=0;return t.colors[Math.abs(n)%t.colors.length]},t.enable(t.load()),t};

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/node_modules/.pnpm/debug@4.3.5/node_modules/debug/src/browser.js
!function(e,C){C.formatArgs=function(o){if(o[0]=(this.useColors?"%c":"")+this.namespace+(this.useColors?" %c":" ")+o[0]+(this.useColors?"%c ":" ")+"+"+e.exports.humanize(this.diff),!this.useColors)return;const C="color: "+this.color;o.splice(1,0,C,"color: inherit");let t=0,n=0;o[0].replace(/%[a-zA-Z%]/g,(e=>{"%%"!==e&&(t++,"%c"===e&&(n=t))})),o.splice(n,0,C)},C.save=function(e){try{e?C.storage.setItem("debug",e):C.storage.removeItem("debug")}catch(e){}},C.load=function(){let e;try{e=C.storage.getItem("debug")}catch(e){}!e&&"undefined"!=typeof process&&"env"in process&&(e=process.env.DEBUG);return e},C.useColors=function(){if("undefined"!=typeof window&&window.process&&("renderer"===window.process.type||window.process.__nwjs))return!0;if("undefined"!=typeof navigator&&navigator.userAgent&&navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/))return!1;return"undefined"!=typeof document&&document.documentElement&&document.documentElement.style&&document.documentElement.style.WebkitAppearance||"undefined"!=typeof window&&window.console&&(window.console.firebug||window.console.exception&&window.console.table)||"undefined"!=typeof navigator&&navigator.userAgent&&navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/)&&parseInt(RegExp.$1,10)>=31||"undefined"!=typeof navigator&&navigator.userAgent&&navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/)},C.storage=function(){try{return localStorage}catch(e){}}(),C.destroy=(()=>{let e=!1;return()=>{e||(e=!0,console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`."))}})(),C.colors=["#0000CC","#0000FF","#0033CC","#0033FF","#0066CC","#0066FF","#0099CC","#0099FF","#00CC00","#00CC33","#00CC66","#00CC99","#00CCCC","#00CCFF","#3300CC","#3300FF","#3333CC","#3333FF","#3366CC","#3366FF","#3399CC","#3399FF","#33CC00","#33CC33","#33CC66","#33CC99","#33CCCC","#33CCFF","#6600CC","#6600FF","#6633CC","#6633FF","#66CC00","#66CC33","#9900CC","#9900FF","#9933CC","#9933FF","#99CC00","#99CC33","#CC0000","#CC0033","#CC0066","#CC0099","#CC00CC","#CC00FF","#CC3300","#CC3333","#CC3366","#CC3399","#CC33CC","#CC33FF","#CC6600","#CC6633","#CC9900","#CC9933","#CCCC00","#CCCC33","#FF0000","#FF0033","#FF0066","#FF0099","#FF00CC","#FF00FF","#FF3300","#FF3333","#FF3366","#FF3399","#FF33CC","#FF33FF","#FF6600","#FF6633","#FF9900","#FF9933","#FFCC00","#FFCC33"],C.log=console.debug||console.log||(()=>{}),e.exports=common_n(C);const{formatters:t}=e.exports;t.j=function(e){try{return JSON.stringify(e)}catch(e){return"[UnexpectedJSONParseError]: "+e.message}}}(browser_e,browser_e.exports);var browser_C=browser_e.exports;

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/internal/telemetry.js
const telemetry_n=new uuidObject_n,telemetry_o=browser_C.debug.formatArgs;browser_C.debug.formatArgs=function(t){t[0]=`(${(new Date).toISOString()}): ${t[0]} [${telemetry_n.toString()}]`,telemetry_o.call(this,t)};const telemetry_r=browser_C.debug("teamsJs");function telemetry_u(t){return telemetry_r.extend(t)}function telemetry_s(t,e){return`${t}_${e}`}function telemetry_d(t){return/^v\d+_[\w.]+$/.test(t)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/runtime.js
const runtime_l=telemetry_u("runtime"),runtime_d=4;function runtime_u(o){return o.apiVersion===runtime_d}function runtime_c(o){if(runtime_u(o))return!0;throw-1===o.apiVersion?new Error(constants_T):new Error(b)}let runtime_g={apiVersion:-1,supports:{}};const runtime_m={apiVersion:4,isNAAChannelRecommended:!1,isDeeplyNestedAuthSupported:!1,hostVersionsInfo:u,isLegacyTeams:!0,supports:{appInstallDialog:{},appEntity:{},call:{},chat:{},conversations:{},dialog:{card:{bot:{}},url:{bot:{},parentCommunication:{}},update:{}},interactive:{},logs:{},meetingRoom:{},menus:{},monetization:{},notifications:{},pages:{config:{},backStack:{},fullTrust:{}},remoteCamera:{},teams:{fullTrust:{}},teamsCore:{},video:{sharedFrame:{}}}},runtime_y=[constants_o.desktop,constants_o.web,constants_o.rigel,constants_o.surfaceHub,constants_o.teamsRoomsWindows,constants_o.teamsRoomsAndroid,constants_o.teamsPhones,constants_o.teamsDisplays],runtime_b=[constants_o.android,constants_o.ios,constants_o.ipados,constants_o.visionOS],runtime_f=[...runtime_y,...runtime_b];function runtime_h(o){let e=o;if(e.apiVersion<runtime_d&&runtime_v.forEach((o=>{e.apiVersion===o.versionToUpgradeFrom&&(e=o.upgradeToNextVersion(e))})),runtime_u(e))return e;throw new Error("Received a runtime that could not be upgraded to the latest version")}const runtime_v=[{versionToUpgradeFrom:1,upgradeToNextVersion:o=>{var e;return{apiVersion:2,hostVersionsInfo:void 0,isLegacyTeams:o.isLegacyTeams,supports:Object.assign(Object.assign({},o.supports),{dialog:o.supports.dialog?{card:void 0,url:o.supports.dialog,update:null===(e=o.supports.dialog)||void 0===e?void 0:e.update}:void 0})}}},{versionToUpgradeFrom:2,upgradeToNextVersion:e=>{const s=e.supports,i=tslib_es6_t(s,["appNotification"]);return Object.assign(Object.assign({},e),{apiVersion:3,supports:i})}},{versionToUpgradeFrom:3,upgradeToNextVersion:o=>{var e,s,i,t,n;return{apiVersion:4,hostVersionsInfo:o.hostVersionsInfo,isNAAChannelRecommended:o.isNAAChannelRecommended,isLegacyTeams:o.isLegacyTeams,supports:Object.assign(Object.assign({},o.supports),{dialog:o.supports.dialog?{card:null===(e=o.supports.dialog)||void 0===e?void 0:e.card,url:{bot:null===(i=null===(s=o.supports.dialog)||void 0===s?void 0:s.url)||void 0===i?void 0:i.bot,parentCommunication:(null===(t=o.supports.dialog)||void 0===t?void 0:t.url)?{}:void 0},update:null===(n=o.supports.dialog)||void 0===n?void 0:n.update}:void 0})}}}],runtime_T={"1.0.0":[{capability:{pages:{appButton:{},tabs:{}},stageView:{}},hostClientTypes:runtime_y}],"1.9.0":[{capability:{location:{}},hostClientTypes:runtime_f}],"2.0.0":[{capability:{people:{}},hostClientTypes:runtime_f},{capability:{sharing:{}},hostClientTypes:[constants_o.desktop,constants_o.web]}],"2.0.1":[{capability:{teams:{fullTrust:{joinedTeams:{}}}},hostClientTypes:[constants_o.android,constants_o.desktop,constants_o.ios,constants_o.teamsRoomsAndroid,constants_o.teamsPhones,constants_o.teamsDisplays,constants_o.web]},{capability:{webStorage:{}},hostClientTypes:[constants_o.desktop]}],"2.0.5":[{capability:{webStorage:{}},hostClientTypes:[constants_o.android,constants_o.ios]}],"2.0.8":[{capability:{sharing:{}},hostClientTypes:[constants_o.android,constants_o.ios]}],"2.1.1":[{capability:{nestedAppAuth:{}},hostClientTypes:[constants_o.android,constants_o.ios,constants_o.ipados,constants_o.visionOS]}]},runtime_V=runtime_l.extend("generateBackCompatRuntimeConfig");function runtime_C(o,e){const s=Object.assign({},o);for(const i in e)Object.prototype.hasOwnProperty.call(e,i)&&("object"!=typeof e[i]||Array.isArray(e[i])?i in o||(s[i]=e[i]):s[i]=runtime_C(o[i]||{},e[i]));return s}function runtime_j(o,e,s){runtime_V("generating back compat runtime config for %s",o);let t=Object.assign({},e.supports);runtime_V("Supported capabilities in config before updating based on highestSupportedVersion: %o",t),Object.keys(s).forEach((e=>{utils_i(o,e)>=0&&s[e].forEach((o=>{void 0!==globalVars_e.hostClientType&&o.hostClientTypes.includes(globalVars_e.hostClientType)&&(t=runtime_C(t,o.capability))}))}));const a={apiVersion:runtime_d,hostVersionsInfo:u,isLegacyTeams:!0,supports:t};return runtime_V("Runtime config after updating based on highestSupportedVersion: %o",a),a}const runtime_w=runtime_l.extend("applyRuntimeConfig");function runtime_O(o){"string"==typeof o.apiVersion&&(runtime_w("Trying to apply runtime with string apiVersion, processing as v1: %o",o),o=Object.assign(Object.assign({},o),{apiVersion:1})),runtime_w("Fast-forwarding runtime %o",o);const e=runtime_h(o);runtime_w("Applying runtime %o",e),runtime_g=utils_u(e)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/serializable.interface.js
function serializable_interface_e(e){return null!=e&&void 0!==e.serialize&&"function"==typeof e.serialize}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/version.js
const version_o="2.36.0";

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/featureFlags.js
const featureFlags_n={childProxyingCommunication:!1};function featureFlags_i(){featureFlags_n.childProxyingCommunication=!0}function featureFlags_o(){return featureFlags_n.childProxyingCommunication}let featureFlags_t={disableEnforceOriginMatchForChildResponses:!1};function featureFlags_c(){return featureFlags_t}function featureFlags_r(n){featureFlags_t=n}function featureFlags_e(n){return featureFlags_r(Object.assign(Object.assign({},featureFlags_t),n)),featureFlags_c()}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/internal/messageObjects.js
const messageObjects_u=t=>{const{uuid:u}=t,s=tslib_es6_t(t,["uuid"]),n=null==u?void 0:u.toString();return Object.assign(Object.assign({},s),{uuidAsString:n})},messageObjects_s=u=>{const{uuidAsString:s}=u,n=tslib_es6_t(u,["uuidAsString"]);return Object.assign(Object.assign({},n),{uuid:s?new uuidObject_n(s):void 0})},messageObjects_n=u=>{const{uuidAsString:s}=u,n=tslib_es6_t(u,["uuidAsString"]);return Object.assign(Object.assign({},n),{uuid:s?new uuidObject_n(s):void 0})},messageObjects_r=t=>{const{uuid:u}=t,s=tslib_es6_t(t,["uuid"]),n=null==u?void 0:u.toString();return Object.assign(Object.assign({},s),{uuidAsString:n})};

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/internal/communicationUtils.js
function communicationUtils_i(e){return void 0!==e.uuidAsString?`${e.uuidAsString} (legacy id: ${e.id})`:void 0!==e.uuid?`${e.uuid.toString()} (legacy id: ${e.id})`:`legacy id: ${e.id} (no uuid)`}const communicationUtils_t=telemetry_u("flushMessageQueue");function communicationUtils_u(s,u,o,g){if(s&&u&&0!==o.length)for(;o.length>0;){const n=o.shift();if(n){const o=messageObjects_u(n);communicationUtils_t("Flushing message %s from %s message queue via postMessage.",communicationUtils_i(o),g),s.postMessage(o,u)}}}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/internal/internalAPIs.js
const internalAPIs_f=telemetry_u("internal"),internalAPIs_c=internalAPIs_f.extend("ensureInitializeCalled"),internalAPIs_d=internalAPIs_f.extend("ensureInitialized");function internalAPIs_p(){if(!globalVars_e.initializeCalled)throw internalAPIs_c(D),new Error(D)}function internalAPIs_m(i,...t){if(!globalVars_e.initializeCompleted)throw internalAPIs_d("%s. initializeCalled: %s",D,globalVars_e.initializeCalled.toString()),new Error(D);if(t&&t.length>0){let i=!1;for(let e=0;e<t.length;e++)if(t[e]===globalVars_e.frameContext){i=!0;break}if(!i)throw new Error(`This call is only allowed in following contexts: ${JSON.stringify(t)}. Current context: "${globalVars_e.frameContext}".`)}return runtime_c(i)}function internalAPIs_u(i=constants_i){const t=utils_i(globalVars_e.clientSupportedSDKVersion,i);return!isNaN(t)&&t>=0}function internalAPIs_C(){return globalVars_e.hostClientType==constants_o.android||globalVars_e.hostClientType==constants_o.ios||globalVars_e.hostClientType==constants_o.ipados||globalVars_e.hostClientType==constants_o.visionOS}function internalAPIs_h(i=constants_i){if(!internalAPIs_C()){throw{errorCode:E.NOT_SUPPORTED_ON_PLATFORM}}if(!internalAPIs_u(i)){throw{errorCode:E.OLD_PLATFORM}}}function internalAPIs_w(i){let t=globalVars_e.additionalValidOrigins.concat(i.filter((i=>"string"==typeof i&&j.test(i))));const e={};t=t.filter((i=>!e[i]&&(e[i]=!0,!0))),globalVars_e.additionalValidOrigins=t}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/internal/idValidation.js
function idValidation_n(i){if(!idValidation_e(i))throw new Error(`Potential app id (${i}) is invalid; its length ${i.length} is not within the length limits (${idValidation_r}-${idValidation_a}).`)}function idValidation_o(i){if(utils_v(i))throw new Error(`Potential app id (${i}) is invalid; it contains script tags.`);if(idValidation_s(i))throw new Error(`Potential app id (${i}) is invalid; it contains non-printable characters.`)}const idValidation_r=4,idValidation_a=256;function idValidation_e(i){return i.length<idValidation_a&&i.length>idValidation_r}function idValidation_s(i){return[...i].some((i=>{const t=i.charCodeAt(0);return t<32||t>126}))}function idValidation_l(t){if(!(t instanceof appId_i))throw new Error(`Potential app id (${t}) is invalid; it is not an instance of AppId class.`)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/validatedSafeString.js
class validatedSafeString_i{constructor(i){this.idAsString=i,idValidation_o(i)}serialize(){return this.toString()}toString(){return this.idAsString}}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/appId.js
class appId_i extends validatedSafeString_i{constructor(r){super(r),idValidation_n(r)}toJSON(){return{appIdAsString:this.toString()}}}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/internal/typeCheckUtilities.js
function typeCheckUtilities_n(n){return null==n}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/internal/validOrigins.js
let validOrigins_a=[];const validOrigins_u=telemetry_u("validateOrigin");function validOrigins_c(){return tslib_es6_n(this,void 0,void 0,(function*(){yield validOrigins_d()}))}function validOrigins_d(e=!1){return tslib_es6_n(this,void 0,void 0,(function*(){if(0!==validOrigins_a.length&&!e)return validOrigins_a;if(utils_g())return validOrigins_a=p,p;{validOrigins_u("Initiating fetch call to acquire valid origins list from CDN");const i=new AbortController,e=setTimeout((()=>i.abort()),constants_c);return fetch(f,{signal:i.signal}).then((i=>{if(clearTimeout(e),!i.ok)throw new Error("Invalid Response from Fetch Call");return validOrigins_u("Fetch call completed and retrieved valid origins list from CDN"),i.json().then((i=>{if(function(i){let t=JSON.parse(i);try{t=JSON.parse(i)}catch(i){return!1}if(!t.validOrigins)return!1;for(const i of t.validOrigins)try{new URL("https://"+i)}catch(t){return validOrigins_u("isValidOriginsFromCDN call failed to validate origin: %s",i),!1}return!0}(JSON.stringify(i)))return validOrigins_a=i.validOrigins,validOrigins_a;throw new Error("Valid origins list retrieved from CDN is invalid")}))})).catch((i=>("AbortError"===i.name?validOrigins_u(`validOrigins fetch call to CDN failed due to Timeout of ${constants_c} ms. Defaulting to fallback list`):validOrigins_u("validOrigins fetch call to CDN failed with error: %s. Defaulting to fallback list",i),validOrigins_a=p,validOrigins_a)))}}))}function validOrigins_f(i,t){if("*."===i.substring(0,2)){const r=i.substring(1);if(t.length>r.length&&t.split(".").length===r.split(".").length&&t.substring(t.length-r.length)===r)return!0}else if(i===t)return!0;return!1}function validOrigins_g(i,t){return validOrigins_d(t).then((t=>{if(!utils_m(i))return validOrigins_u("Origin %s is invalid because it is not using https protocol. Protocol being used: %s",i,i.protocol),!1;const r=i.host;if(t.some((i=>validOrigins_f(i,r))))return!0;for(const i of globalVars_e.additionalValidOrigins){if(validOrigins_f("https://"===i.substring(0,8)?i.substring(8):i,r))return!0}return validOrigins_u("Origin %s is invalid because it is not an origin approved by this library or included in the call to app.initialize.\nOrigins approved by this library: %o\nOrigins included in app.initialize: %o",i,t,globalVars_e.additionalValidOrigins),!1}))}validOrigins_c();

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/pages/appButton.js
function appButton_i(n){handlers_U(telemetry_s(pagesHelpers_h,"pages.appButton.onClick"),"appButtonClick",n,[constants_a.content],(()=>{if(!appButton_m())throw constants_m}))}function appButton_s(n){handlers_U(telemetry_s(pagesHelpers_h,"pages.appButton.onHoverEnter"),"appButtonHoverEnter",n,[constants_a.content],(()=>{if(!appButton_m())throw constants_m}))}function appButton_u(n){handlers_U(telemetry_s(pagesHelpers_h,"pages.appButton.onHoverLeave"),"appButtonHoverLeave",n,[constants_a.content],(()=>{if(!appButton_m())throw constants_m}))}function appButton_m(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.pages)&&!!runtime_g.supports.pages.appButton}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/pages/backStack.js
function backStack_m(){pagesHelpers_R()}function backStack_f(){return pagesHelpers_j(telemetry_s(pagesHelpers_h,"pages.backStack.navigateBack"))}function backStack_u(t){backStack_l(telemetry_s(pagesHelpers_h,"pages.backStack.registerBackButtonHandler"),t,(()=>{if(!typeCheckUtilities_n(t)&&!backStack_k())throw constants_m}))}function backStack_l(n,e,i){!typeCheckUtilities_n(e)&&internalAPIs_m(runtime_g),i&&i(),pagesHelpers_F(e),!typeCheckUtilities_n(e)&&communication_$(n,"registerHandler",["backButton"])}function backStack_k(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.pages)&&!!runtime_g.supports.pages.backStack}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/pages/config.js
let config_p,config_v;function config_h(){handlers_p(telemetry_s(pagesHelpers_h,"pages.config.registerSettingsSaveHandler"),"settings.save",config_E,!1),handlers_p(telemetry_s(pagesHelpers_h,"pages.config.registerSettingsRemoveHandler"),"settings.remove",config_F,!1)}function config_d(e){return pagesHelpers_T(telemetry_s(pagesHelpers_h,"pages.config.setValidityState"),e)}function config_y(e){return pagesHelpers_L(telemetry_s(pagesHelpers_h,"pages.config.setConfig"),e)}function config_S(e){config_N(telemetry_s(pagesHelpers_h,"pages.config.registerOnSaveHandler"),e,(()=>{if(!typeCheckUtilities_n(e)&&!config_O())throw constants_m}))}function config_N(e,t,n){!typeCheckUtilities_n(t)&&internalAPIs_m(runtime_g,constants_a.settings),n&&n(),config_p=t,!typeCheckUtilities_n(t)&&communication_$(e,"registerHandler",["save"])}function config_j(e){config_w(telemetry_s(pagesHelpers_h,"pages.config.registerOnRemoveHandler"),e,(()=>{if(!typeCheckUtilities_n(e)&&!config_O())throw constants_m}))}function config_w(e,t,n){!typeCheckUtilities_n(t)&&internalAPIs_m(runtime_g,constants_a.remove,constants_a.settings),n&&n(),config_v=t,!typeCheckUtilities_n(t)&&communication_$(e,"registerHandler",["remove"])}function config_E(i){const n=new config_C(i);config_p?config_p(n):childCommunication_m()?childCommunication_v("settings.save",[i]):n.notifySuccess()}function config_H(e){handlers_U(telemetry_s(pagesHelpers_h,"pages.config.registerChangeConfigHandler"),"changeSettings",e,[constants_a.content],(()=>{if(!config_O())throw constants_m}))}class config_C{constructor(e){this.notified=!1,this.result=e||{}}notifySuccess(){this.ensureNotNotified(),communication_$(telemetry_s(pagesHelpers_h,"pages.saveEvent.notifySuccess"),"settings.save.success"),this.notified=!0}notifyFailure(e){this.ensureNotNotified(),communication_$(telemetry_s(pagesHelpers_h,"pages.saveEvent.notifyFailure"),"settings.save.failure",[e]),this.notified=!0}ensureNotNotified(){if(this.notified)throw new Error("The SaveEvent may only notify success or failure once.")}}function config_F(){const i=new config_T;config_v?config_v(i):childCommunication_m()?childCommunication_v("settings.remove",[]):i.notifySuccess()}class config_T{constructor(){this.notified=!1}notifySuccess(){this.ensureNotNotified(),communication_$(telemetry_s(pagesHelpers_h,"pages.removeEvent.notifySuccess"),"settings.remove.success"),this.notified=!0}notifyFailure(e){this.ensureNotNotified(),communication_$(telemetry_s(pagesHelpers_h,"pages.removeEvent.notifyFailure"),"settings.remove.failure",[e]),this.notified=!0}ensureNotNotified(){if(this.notified)throw new Error("The removeEventType may only notify success or failure once.")}}function config_O(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.pages)&&!!runtime_g.supports.pages.config}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/pages/currentApp.js
function currentApp_o(o){return new Promise((p=>{if(internalAPIs_m(runtime_g,constants_a.content,constants_a.sidePanel,constants_a.settings,constants_a.task,constants_a.stage,constants_a.meetingStage),!currentApp_g())throw constants_m;p(communication_P(telemetry_s(pagesHelpers_h,"pages.currentApp.navigateTo"),"pages.currentApp.navigateTo",o))}))}function currentApp_p(){return new Promise((o=>{if(internalAPIs_m(runtime_g,constants_a.content,constants_a.sidePanel,constants_a.settings,constants_a.task,constants_a.stage,constants_a.meetingStage),!currentApp_g())throw constants_m;o(communication_P(telemetry_s(pagesHelpers_h,"pages.currentApp.navigateToDefaultPage"),"pages.currentApp.navigateToDefaultPage"))}))}function currentApp_g(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.pages)&&!!runtime_g.supports.pages.currentApp}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/pages/fullTrust.js
function fullTrust_l(){if(internalAPIs_m(runtime_g,constants_a.content),!fullTrust_p())throw constants_m;communication_$(telemetry_s(pagesHelpers_h,"pages.fullTrust.enterFullscreen"),"enterFullscreen",[])}function fullTrust_u(){if(internalAPIs_m(runtime_g,constants_a.content),!fullTrust_p())throw constants_m;communication_$(telemetry_s(pagesHelpers_h,"pages.fullTrust.exitFullscreen"),"exitFullscreen",[])}function fullTrust_p(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.pages)&&!!runtime_g.supports.pages.fullTrust}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/pages/tabs.js
function tabs_p(t){return pagesHelpers_v(telemetry_s(pagesHelpers_h,"pages.tabs.navigateToTab"),t)}function tabs_i(t){return pagesHelpers_S(telemetry_s(pagesHelpers_h,"pages.tabs.getTabInstances"),t)}function tabs_u(t){return pagesHelpers_k(telemetry_s(pagesHelpers_h,"pages.tabs.getMruTabInstances"),t)}function tabs_m(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.pages)&&!!runtime_g.supports.pages.tabs}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/pages/pages.js
var pages_A,pages_T;function pages_w(e){const t=telemetry_s(pagesHelpers_h,"pages.returnFocus");if(internalAPIs_m(runtime_g),!pages_z())throw constants_m;if(void 0===e&&communication_$(t,"returnFocus",[!1]),"boolean"==typeof e)communication_$(t,"returnFocus",[e]);else switch(e){case pages_T.PreviousLandmark:case pages_T.GoToActivityFeed:communication_$(t,"returnFocus",[!1,e]);break;case pages_T.NextLandmark:communication_$(t,"returnFocus",[!0,e])}}function pages_N(e){handlers_U(telemetry_s(pagesHelpers_h,"pages.registerFocusEnterHandler"),"focusEnter",e,[],(()=>{if(!pages_z())throw constants_m}))}function pages_b(e){pagesHelpers_B(telemetry_s(pagesHelpers_h,"pages.setCurrentFrame"),e)}function pages_H(r,t,n){validOrigins_c(),appHelpers_(telemetry_s(pagesHelpers_h,"pages.initializeWithFrameContext"),n).then((()=>t&&t())),pages_b(r)}function pages_S(){return pagesHelpers_C(telemetry_s(pagesHelpers_h,"pages.getConfig."))}function pages_D(e){return pagesHelpers_P(telemetry_s(pagesHelpers_h,"pages.navigateCrossDomain"),e)}function pages_G(e){return new Promise((r=>{if(internalAPIs_m(runtime_g,constants_a.content,constants_a.sidePanel,constants_a.settings,constants_a.task,constants_a.stage,constants_a.meetingStage),!pages_z())throw constants_m;const n=telemetry_s(pagesHelpers_h,"pages.navigateToApp");if(runtime_g.isLegacyTeams){const o=pagesHelpers_O(e)?e:pagesHelpers_x(e);r(communication_R(n,"executeDeepLink",utils_p(o)))}else{const o=pagesHelpers_O(e)?pagesHelpers_y(e):e;r(communication_R(n,"pages.navigateToApp",o))}}))}function pages_E(e){return pagesHelpers_U(telemetry_s(pagesHelpers_h,"pages.shareDeepLink"),e)}function pages_R(e){handlers_U(telemetry_s(pagesHelpers_h,"pages.registerFullScreenHandler"),"fullScreenChange",e,[],(()=>{if(!typeCheckUtilities_n(e)&&!pages_z())throw constants_m}))}function pages_z(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.pages)}!function(e){e[e.PreviousLandmark=0]="PreviousLandmark",e[e.NextLandmark=1]="NextLandmark",e[e.Read=2]="Read",e[e.Compose=3]="Compose"}(pages_A||(pages_A={})),function(e){e[e.PreviousLandmark=0]="PreviousLandmark",e[e.NextLandmark=1]="NextLandmark",e[e.GoToActivityFeed=2]="GoToActivityFeed"}(pages_T||(pages_T={}));

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/internal/pagesHelpers.js
const pagesHelpers_h="v2";function pagesHelpers_P(t,o){return new Promise((s=>{if(internalAPIs_m(runtime_g,constants_a.content,constants_a.sidePanel,constants_a.settings,constants_a.remove,constants_a.task,constants_a.stage,constants_a.meetingStage),!pages_z())throw constants_m;s(communication_C(t,"navigateCrossDomain","Cross-origin navigation is only supported for URLs matching the pattern registered in the manifest.",o))}))}function pagesHelpers_j(t){return new Promise((e=>{if(internalAPIs_m(runtime_g),!backStack_k())throw constants_m;e(communication_C(t,"navigateBack","Back navigation is not supported in the current client or context."))}))}function pagesHelpers_v(t,e){return new Promise((i=>{if(internalAPIs_m(runtime_g),!tabs_m())throw constants_m;i(communication_C(t,"navigateToTab","Invalid internalTabInstanceId and/or channelId were/was provided",e))}))}function pagesHelpers_I(t,e){if(internalAPIs_m(runtime_g),!pages_z())throw constants_m;communication_$(t,"returnFocus",[e])}function pagesHelpers_S(t,e){return new Promise((i=>{if(internalAPIs_m(runtime_g),!tabs_m())throw constants_m;i(communication_O(t,"getTabInstances",e))}))}function pagesHelpers_k(t,e){return new Promise((i=>{if(internalAPIs_m(runtime_g),!tabs_m())throw constants_m;i(communication_O(t,"getMruTabInstances",e))}))}function pagesHelpers_U(t,o){if(internalAPIs_m(runtime_g,constants_a.content,constants_a.sidePanel,constants_a.meetingStage),!pages_z())throw constants_m;communication_$(t,"shareDeepLink",[o.subPageId,o.subPageLabel,o.subPageWebUrl])}function pagesHelpers_B(t,o){if(internalAPIs_m(runtime_g,constants_a.content),!pages_z())throw constants_m;communication_$(t,"setFrameContext",[o])}function pagesHelpers_T(t,i){if(internalAPIs_m(runtime_g,constants_a.settings,constants_a.remove),!config_O())throw constants_m;communication_$(t,"settings.setValidityState",[i])}function pagesHelpers_C(t){return new Promise((o=>{if(internalAPIs_m(runtime_g,constants_a.content,constants_a.settings,constants_a.remove,constants_a.sidePanel),!pages_z())throw constants_m;o(communication_O(t,"settings.getSettings"))}))}function pagesHelpers_L(t,i){return new Promise((o=>{if(internalAPIs_m(runtime_g,constants_a.content,constants_a.settings,constants_a.sidePanel),!config_O())throw constants_m;o(communication_R(t,"settings.setSettings",i))}))}function pagesHelpers_O(e){return e.appId instanceof appId_i}function pagesHelpers_x(e){return Object.assign(Object.assign({},e),{appId:new appId_i(e.appId),webUrl:e.webUrl?new URL(e.webUrl):void 0})}function pagesHelpers_y(t){return Object.assign(Object.assign({},t),{appId:t.appId.toString(),webUrl:t.webUrl?t.webUrl.toString():void 0})}let pagesHelpers_D;function pagesHelpers_F(t){pagesHelpers_D=t}function pagesHelpers_R(){handlers_p(telemetry_s("v2","pages.backStack.registerBackButtonPressHandler"),"backButtonPress",pagesHelpers_A,!1)}function pagesHelpers_A(){pagesHelpers_D&&pagesHelpers_D()||(childCommunication_m()?childCommunication_v("backButtonPress",[]):backStack_f())}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/internal/handlers.js
const handlers_u=telemetry_u("handlers");class handlers_m{static initializeHandlers(){handlers_m.handlers.themeChange=handlers_C,handlers_m.handlers.load=handlers_O,handlers_m.handlers.beforeUnload=handlers_,pagesHelpers_R()}static uninitializeHandlers(){handlers_m.handlers={},handlers_m.themeChangeHandler=null,handlers_m.loadHandler=null,handlers_m.beforeUnloadHandler=null,handlers_m.beforeSuspendOrTerminateHandler=null,handlers_m.resumeHandler=null}}function handlers_f(){handlers_m.initializeHandlers()}function handlers_c(){handlers_m.uninitializeHandlers()}handlers_m.handlers={},handlers_m.themeChangeHandler=null,handlers_m.loadHandler=null,handlers_m.beforeUnloadHandler=null,handlers_m.beforeSuspendOrTerminateHandler=null,handlers_m.resumeHandler=null,handlers_m.hostToAppPerformanceMetricsHandler=null;const handlers_H=handlers_u.extend("callHandler");function handlers_h(e,n){const r=handlers_m.handlers[e];if(r){handlers_H("Invoking the registered handler for message %s with arguments %o",e,n);return[!0,r.apply(this,n)]}return childCommunication_m()?(childCommunication_v(e,n),[!1,void 0]):(handlers_H("Handler for action message %s not found.",e),[!1,void 0])}function handlers_p(e,n,r,l=!0,a=[]){r?(handlers_m.handlers[n]=r,l&&communication_$(e,"registerHandler",[n,...a])):delete handlers_m.handlers[n]}function handlers_g(e){delete handlers_m.handlers[e]}function handlers_b(e){return null!=handlers_m.handlers[e]}function handlers_U(e,n,r,a,o){r&&internalAPIs_m(runtime_g,...a),o&&o(),handlers_p(e,n,r)}function handlers_T(e,n){handlers_m.themeChangeHandler=n,!typeCheckUtilities_n(n)&&communication_$(e,"registerHandler",["themeChange"])}function handlers_C(e){handlers_m.themeChangeHandler&&handlers_m.themeChangeHandler(e),childCommunication_m()&&childCommunication_v("themeChange",[e])}function handlers_v(e){handlers_m.hostToAppPerformanceMetricsHandler=e}function handlers_y(e){handlers_m.hostToAppPerformanceMetricsHandler&&handlers_m.hostToAppPerformanceMetricsHandler(e)}function handlers_j(e,n){handlers_m.loadHandler=n,!typeCheckUtilities_n(n)&&communication_$(e,"registerHandler",["load"])}function handlers_O(e){const n={entityId:(r=e).entityId,contentUrl:new URL(r.contentUrl)};var r;handlers_m.resumeHandler?(handlers_m.resumeHandler(n),childCommunication_m()&&childCommunication_v("load",[n])):handlers_m.loadHandler&&(handlers_m.loadHandler(e),childCommunication_m()&&childCommunication_v("load",[e]))}function handlers_S(e,n){handlers_m.beforeUnloadHandler=n,!typeCheckUtilities_n(n)&&communication_$(e,"registerHandler",["beforeUnload"])}function handlers_(){return tslib_es6_n(this,void 0,void 0,(function*(){const e=()=>{communication_$(telemetry_s("v2","handleBeforeUnload"),"readyToUnload",[])};handlers_m.beforeSuspendOrTerminateHandler?(yield handlers_m.beforeSuspendOrTerminateHandler(),childCommunication_m()?childCommunication_v("beforeUnload"):e()):handlers_m.beforeUnloadHandler&&handlers_m.beforeUnloadHandler(e)||(childCommunication_m()?childCommunication_v("beforeUnload"):e())}))}function handlers_A(e){handlers_m.beforeSuspendOrTerminateHandler=e,!typeCheckUtilities_n(e)&&communication_$(telemetry_s("v2","registerBeforeSuspendOrTerminateHandler"),"registerHandler",["beforeUnload"])}function handlers_P(e){handlers_m.resumeHandler=e,!typeCheckUtilities_n(e)&&communication_$(telemetry_s("v2","registerOnResumeHandler"),"registerHandler",["load"])}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/internal/childCommunication.js
const childCommunication_c=telemetry_u("childProxyingCommunication");class childCommunication_l{}function childCommunication_g(){childCommunication_l.window=null,childCommunication_l.origin=null,childCommunication_l.messageQueue=[]}function childCommunication_m(){return!!featureFlags_o()&&!!childCommunication_l.window}function childCommunication_f(n,o){return!!featureFlags_o()&&(childCommunication_l.window&&!childCommunication_l.window.closed&&n!==childCommunication_l.window||(childCommunication_l.window=n,childCommunication_l.origin=o),childCommunication_l.window&&childCommunication_l.window.closed?(childCommunication_l.window=null,childCommunication_l.origin=null,!1):childCommunication_l.window===n)}function childCommunication_w(i,d,a,c){return tslib_es6_n(this,void 0,void 0,(function*(){childCommunication_l.window===d&&(communicationUtils_u(childCommunication_l.window,childCommunication_l.origin,childCommunication_l.messageQueue,"child"),function(n,i,s){if(void 0===n.data.id||void 0===n.data.func)return;const d=messageObjects_s(n.data),[a,c]=handlers_h(d.func,d.args);if(a&&void 0!==c)return childCommunication_p("Handler called in response to message %s from child. Returning response from handler to child, action: %s.",communicationUtils_i(d),d.func),void childCommunication_h(d.id,d.uuid,Array.isArray(c)?c:[c]);childCommunication_p("No handler for message %s from child found; relaying message on to parent, action: %s. Relayed message will have a new id.",communicationUtils_i(d),d.func),function(n,i,s){const r=i(telemetry_s("v2","tasks.startTask"),n.func,n.args,!0,n.teamsJsInstanceId),t=childCommunication_l.origin;s(r.uuid,((...i)=>{if(!childCommunication_l.window)return;if(!featureFlags_c().disableEnforceOriginMatchForChildResponses&&t!==childCommunication_l.origin)return void childCommunication_p("Origin of child window has changed, not sending response back to child window");const s=i.pop();childCommunication_p("Message from parent being relayed to child, id: %s",communicationUtils_i(n)),childCommunication_h(n.id,n.uuid,i,s)}))}(d,i,s)}(i,a,c))}))}childCommunication_l.messageQueue=[];const childCommunication_p=childCommunication_c.extend("handleIncomingMessageFromChild");function childCommunication_h(n,i,o,s){const r=childCommunication_l.window,t=function(n,i,o,s){return{id:n,uuid:i,args:o||[],isPartialResponse:s}}(n,i,o,s),a=messageObjects_r(t),u=childCommunication_l.origin;r&&u&&(childCommunication_p("Sending message %s to %s via postMessage, args = %o",communicationUtils_i(a),"child",a.args),r.postMessage(a,u))}function childCommunication_v(n,i){const o=childCommunication_l.window,s=function(n,i){return{func:n,args:i||[]}}(n,i),e=childCommunication_l.origin;o&&e?o.postMessage(s,e):childCommunication_l.messageQueue.push(s)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/internal/hostToAppTelemetry.js
class hostToAppTelemetry_a{static storeCallbackInformation(e,t){hostToAppTelemetry_a.callbackInformation.set(e,t)}static clearMessages(){hostToAppTelemetry_a.callbackInformation.clear()}static deleteMessageInformation(e){hostToAppTelemetry_a.callbackInformation.delete(e)}static handleOneWayPerformanceMetrics(a,t,n){const o=a.monotonicTimestamp;o&&n?handlers_y({actionName:a.func,messageDelay:n-o,requestStartedAt:o}):t("Unable to send performance metrics for event %s",a.func)}static handlePerformanceMetrics(t,n,o,s){const c=hostToAppTelemetry_a.callbackInformation.get(t);c&&n.monotonicTimestamp&&s?(handlers_y({actionName:c.name,messageDelay:s-n.monotonicTimestamp,requestStartedAt:c.calledAt}),hostToAppTelemetry_a.deleteMessageInformation(t)):o("Unable to send performance metrics for callback %s with arguments %o",t.toString(),n.args)}}hostToAppTelemetry_a.callbackInformation=new Map;

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/internal/nestedAppAuthUtils.js
const nestedAppAuthUtils_s=telemetry_u("nestedAppAuthUtils"),nestedAppAuthUtils_r=nestedAppAuthUtils_s.extend("tryPolyfillWithNestedAppAuthBridge"),nestedAppAuthUtils_o="v2";function nestedAppAuthUtils_i(t,s,i){var p;const u=nestedAppAuthUtils_r;if(globalVars_e.isFramelessWindow)return void u("Cannot polyfill nestedAppAuthBridge as current window is frameless");if(!s)return void u("Cannot polyfill nestedAppAuthBridge as current window does not exist");if(s.parent!==s.top)return void u("Default NAA bridge injection not supported in nested iframe. Use standalone NAA bridge instead.");const a=(()=>{try{return JSON.parse(t)}catch(e){return null}})();if(!a||!(null===(p=a.supports)||void 0===p?void 0:p.nestedAppAuth))return void u("Cannot polyfill nestedAppAuthBridge as current hub does not support nested app auth");const l=s;if(l.nestedAppAuthBridge)return void u("nestedAppAuthBridge already exists on current window, skipping polyfill");const A=function(e,t){const s=nestedAppAuthUtils_d;if(!e)return s("nestedAppAuthBridge cannot be created as current window does not exist"),null;const{onMessage:r,sendPostMessage:i}=t,p=e=>t=>r(t,e);return{addEventListener:(t,n)=>{"message"===t?e.addEventListener(t,p(n)):s(`Event ${t} is not supported by nestedAppAuthBridge`)},postMessage:e=>{const t=(()=>{try{return JSON.parse(e)}catch(e){return null}})();if(!t||"object"!=typeof t||"NestedAppAuthRequest"!==t.messageType)return void s("Unrecognized data format received by app, message being ignored. Message: %o",e);const r=telemetry_s(nestedAppAuthUtils_o,"nestedAppAuth.execute");i(e,r)},removeEventListener:(t,n)=>{e.removeEventListener(t,p(n))}}}(l,i);A&&(l.nestedAppAuthBridge=A)}const nestedAppAuthUtils_d=nestedAppAuthUtils_s.extend("createNestedAppAuthBridge");

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/internal/communication.js
const communication_k=telemetry_u("communication");class communication_I{}class communication_T{}function communication_E(n,t){if(communication_T.messageListener=n=>function(n){return tslib_es6_n(this,void 0,void 0,(function*(){if(!n||!n.data||"object"!=typeof n.data)return void communication_J("Unrecognized message format received by app, message being ignored. Message: %o",n);const e=n.source||n.originalEvent&&n.originalEvent.source,t=n.origin||n.originalEvent&&n.originalEvent.origin;return communication_B(e,t).then((o=>{o?(!function(e,n){globalVars_e.isFramelessWindow||communication_I.parentWindow&&!communication_I.parentWindow.closed&&e!==communication_I.parentWindow||(communication_I.parentWindow=e,communication_I.parentOrigin=n);communication_I.parentWindow&&communication_I.parentWindow.closed&&(communication_I.parentWindow=null,communication_I.parentOrigin=null);communicationUtils_u(communication_I.parentWindow,communication_I.parentOrigin,communication_T.parentMessageQueue,"parent")}(e,t),e!==communication_I.parentWindow?childCommunication_f(e,t)&&childCommunication_w(n,e,communication_V,((e,n)=>communication_T.callbacks.set(e,n))):communication_Y(n)):communication_J("Message being ignored by app because it is either coming from the current window or a different window with an invalid origin, message: %o, source: %o, origin: %o",n,e,t)}))}))}(n),communication_I.currentWindow=communication_I.currentWindow||utils_w(),communication_I.parentWindow=communication_I.currentWindow.parent!==communication_I.currentWindow.self?communication_I.currentWindow.parent:communication_I.currentWindow.opener,communication_I.topWindow=communication_I.currentWindow.top,(communication_I.parentWindow||n)&&communication_I.currentWindow.addEventListener("message",communication_T.messageListener,!1),!communication_I.parentWindow){const e=communication_I.currentWindow;if(!e.nativeInterface)return Promise.reject(new Error("Initialization Failed. No Parent window found."));globalVars_e.isFramelessWindow=!0,e.onNativeMessage=communication_Y}try{return communication_I.parentOrigin="*",communication_S(t,"initialize",[version_o,runtime_d,n]).then((([e,n,t,o])=>(nestedAppAuthUtils_i(o,communication_I.currentWindow,{onMessage:communication_D,sendPostMessage:communication_L}),{context:e,clientType:n,runtimeConfig:t,clientSupportedSDKVersion:o})))}finally{communication_I.parentOrigin=null}}function communication_j(){communication_I.currentWindow&&communication_I.currentWindow.removeEventListener("message",communication_T.messageListener,!1),communication_I.currentWindow=null,communication_I.parentWindow=null,communication_I.parentOrigin=null,communication_T.parentMessageQueue=[],communication_T.nextMessageId=0,communication_T.callbacks.clear(),communication_T.promiseCallbacks.clear(),communication_T.portCallbacks.clear(),communication_T.legacyMessageIdsToUuidMap={},hostToAppTelemetry_a.clearMessages(),childCommunication_g()}function communication_O(e,n,...t){return communication_S(e,n,t).then((([e])=>e))}function communication_R(e,n,...t){return communication_S(e,n,t).then((([e,n])=>{if(!e)throw new Error(n)}))}function communication_C(e,n,t,...o){return communication_S(e,n,o).then((([e,n])=>{if(!e)throw new Error(n||t)}))}function communication_P(e,n,...t){return communication_S(e,n,t).then((([e,n])=>{if(e)throw e;return n}))}function communication_S(e,n,t=void 0){if(!telemetry_d(e))throw Error(`apiVersionTag: ${e} passed in doesn't follow the pattern starting with 'v' followed by digits, then underscore with words, please check.`);return new Promise((o=>{const r=communication_V(e,n,t);var i;o((i=r.uuid,new Promise((e=>{communication_T.promiseCallbacks.set(i,e)}))))}))}function communication_x(e){return e.map((e=>serializable_interface_e(e)?e.serialize():e))}function communication_N(o,r,i,s,a){var c;return tslib_es6_n(this,void 0,void 0,(function*(){const e=communication_x(r),[d]=yield communication_S(s,o,e);if(a&&a(d)||!a&&interfaces_i(d))throw new Error(`${d.errorCode}, message: ${null!==(c=d.message)&&void 0!==c?c:"None"}`);if(i.validate(d))return i.deserialize(d);throw new Error(`${E.INTERNAL_ERROR}, message: Invalid response from host - ${JSON.stringify(d)}`)}))}function communication_A(o,r,i,s){var a;return tslib_es6_n(this,void 0,void 0,(function*(){const e=communication_x(r),[c]=yield communication_S(i,o,e);if(s&&s(c)||!s&&interfaces_i(c))throw new Error(`${c.errorCode}, message: ${null!==(a=c.message)&&void 0!==a?a:"None"}`);if(void 0!==c)throw new Error(`${E.INTERNAL_ERROR}, message: Invalid response from host`)}))}function communication_U(e,n,t=void 0){if(!telemetry_d(e))throw Error(`apiVersionTag: ${e} passed in doesn't follow the pattern starting with 'v' followed by digits, then underscore with words, please check.`);const o=communication_V(e,n,t);return r=o.uuid,new Promise(((e,n)=>{communication_T.portCallbacks.set(r,((t,o)=>{t instanceof MessagePort?e(t):n(o&&o.length>0?o[0]:new Error("Host responded without port or error details."))}))}));var r}function communication_$(e,n,t,o){let r;if(t instanceof Function?o=t:t instanceof Array&&(r=t),!telemetry_d(e))throw Error(`apiVersionTag: ${e} passed in doesn't follow the pattern starting with 'v' followed by digits, then underscore with words, please check.`);const i=communication_V(e,n,r);o&&communication_T.callbacks.set(i.uuid,o)}communication_T.parentMessageQueue=[],communication_T.topMessageQueue=[],communication_T.nextMessageId=0,communication_T.callbacks=new Map,communication_T.promiseCallbacks=new Map,communication_T.portCallbacks=new Map,communication_T.legacyMessageIdsToUuidMap={};const communication_z=communication_k.extend("sendNestedAuthRequestToTopWindow");function communication_L(e,n){const t=communication_z,o=communication_I.topWindow,r=function(e,n){const t=communication_T.nextMessageId++,o=new uuidObject_n;return communication_T.legacyMessageIdsToUuidMap[t]=o,{id:t,uuid:o,func:"nestedAppAuth.execute",timestamp:Date.now(),monotonicTimestamp:utils_O(),apiVersionTag:n,args:[],data:e}}(e,n);return t("Message %s information: %o",communicationUtils_i(r),{actionName:r.func}),communication_F(o,r)}const communication_=communication_k.extend("sendRequestToTargetWindowHelper");function communication_F(e,n){const t=communication_,o=function(e){return e===communication_I.topWindow&&communication_Z()?"top":e===communication_I.parentWindow?"parent":null}(e),r=messageObjects_u(n);if(globalVars_e.isFramelessWindow)communication_I.currentWindow&&communication_I.currentWindow.nativeInterface&&(t("Sending message %s to %s via framelessPostMessage interface",communicationUtils_i(r),o),communication_I.currentWindow.nativeInterface.framelessPostMessage(JSON.stringify(r)));else{const i=function(e){return e===communication_I.topWindow&&communication_Z()?communication_I.topOrigin:e===communication_I.parentWindow?communication_I.parentOrigin:null}(e);e&&i?(t("Sending message %s to %s via postMessage",communicationUtils_i(r),o),e.postMessage(r,i)):(t("Adding message %s to %s message queue",communicationUtils_i(r),o),ee(e).push(n))}return n}const communication_Q=communication_k.extend("sendMessageToParentHelper");function communication_V(e,n,t,o,r){const s=communication_Q,a=communication_I.parentWindow,c=function(e,n,t,o,r){const s=communication_T.nextMessageId++,a=new uuidObject_n;communication_T.legacyMessageIdsToUuidMap[s]=a;const c=!0===o?r:globalVars_e.teamsJsInstanceId;return{id:s,uuid:a,func:n,timestamp:Date.now(),monotonicTimestamp:utils_O(),args:t||[],apiVersionTag:e,isProxiedFromChild:null!=o&&o,teamsJsInstanceId:c}}(e,n,t,o,r);return hostToAppTelemetry_a.storeCallbackInformation(c.uuid,{name:n,calledAt:c.timestamp}),s("Message %s information: %o",communicationUtils_i(c),{actionName:n,args:t}),communication_F(a,c)}const communication_J=communication_k.extend("processIncomingMessage");const communication_q=communication_k.extend("processAuthBridgeMessage");function communication_D(e,n){var t,o;const r=communication_q;if(!e||!e.data||"object"!=typeof e.data)return void r("Unrecognized message format received by app, message being ignored. Message: %o",e);const{args:i}=e.data,[,s]=null!=i?i:[],a=(()=>{try{return JSON.parse(s)}catch(e){return null}})();if(!a||"object"!=typeof a||"NestedAppAuthResponse"!==a.messageType)return void r("Unrecognized data format received by app, message being ignored. Message: %o",e);const c=e.source||(null===(t=null==e?void 0:e.originalEvent)||void 0===t?void 0:t.source),d=e.origin||(null===(o=null==e?void 0:e.originalEvent)||void 0===o?void 0:o.origin);c?communication_B(c,d)?(communication_I.topWindow&&!communication_I.topWindow.closed&&c!==communication_I.topWindow||(communication_I.topWindow=c,communication_I.topOrigin=d),communication_I.topWindow&&communication_I.topWindow.closed&&(communication_I.topWindow=null,communication_I.topOrigin=null),communicationUtils_u(communication_I.topWindow,communication_I.topOrigin,communication_T.topMessageQueue,"top"),n(s)):r("Message being ignored by app because it is either coming from the current window or a different window with an invalid origin"):r("Message being ignored by app because it is coming for a target that is null")}const communication_H=communication_k.extend("shouldProcessIncomingMessage");function communication_B(n,t){return tslib_es6_n(this,void 0,void 0,(function*(){if(communication_I.currentWindow&&n===communication_I.currentWindow)return communication_H("Should not process message because it is coming from the current window"),!1;if(communication_I.currentWindow&&communication_I.currentWindow.location&&t&&t===communication_I.currentWindow.location.origin)return!0;{let e;try{e=new URL(t)}catch(e){return communication_H("Message has an invalid origin of %s",t),!1}const n=yield validOrigins_g(e);return n||communication_H("Message has an invalid origin of %s",t),n}}))}const communication_K=communication_k.extend("handleIncomingMessageFromParent");function communication_G(e,n){if(n){const t=[...e].find((([e,t])=>e.toString()===n.toString()));if(t)return t[0]}}function communication_X(e,n){const t=communication_G(n,e.uuid);t&&n.delete(t),e.uuid?communication_T.legacyMessageIdsToUuidMap={}:delete communication_T.legacyMessageIdsToUuidMap[e.id]}function communication_Y(e){const n=communication_K,t=utils_O();if("id"in e.data&&"number"==typeof e.data.id){const o=e.data,r=messageObjects_n(o),i=function(e){const n=communication_K;if(!e.uuid)return communication_T.legacyMessageIdsToUuidMap[e.id];{const n=e.uuid,t=communication_G(communication_T.callbacks,n);if(t)return t;const o=communication_G(communication_T.promiseCallbacks,n);if(o)return o;const r=communication_G(communication_T.portCallbacks,n);if(r)return r}n("Received message %s that failed to produce a callbackId",communicationUtils_i(e))}(r);if(i){const o=communication_T.callbacks.get(i);n("Received a response from parent for message %s",i.toString()),hostToAppTelemetry_a.handlePerformanceMetrics(i,r,n,t),o&&(n("Invoking the registered callback for message %s with arguments %o",i.toString(),r.args),o.apply(null,[...r.args,r.isPartialResponse]),function(e){return!0===e.data.isPartialResponse}(e)||(n("Removing registered callback for message %s",i.toString()),communication_X(r,communication_T.callbacks)));const s=communication_T.promiseCallbacks.get(i);s&&(n("Invoking the registered promise callback for message %s with arguments %o",i.toString(),r.args),s(r.args),n("Removing registered promise callback for message %s",i.toString()),communication_X(r,communication_T.promiseCallbacks));const a=communication_T.portCallbacks.get(i);if(a){let t;n("Invoking the registered port callback for message %s with arguments %o",i.toString(),r.args),e.ports&&e.ports[0]instanceof MessagePort&&(t=e.ports[0]),a(t,r.args),n("Removing registered port callback for message %s",i.toString()),communication_X(r,communication_T.portCallbacks)}r.uuid&&(communication_T.legacyMessageIdsToUuidMap={})}}else if("func"in e.data&&"string"==typeof e.data.func){const o=e.data;hostToAppTelemetry_a.handleOneWayPerformanceMetrics(o,n,t),n('Received a message from parent %s, action: "%s"',communicationUtils_i(o),o.func),handlers_h(o.func,o.args)}else n("Received an unknown message: %O",e)}function communication_Z(){return communication_I.topWindow!==communication_I.parentWindow}function ee(e){return e===communication_I.topWindow&&communication_Z()?communication_T.topMessageQueue:e===communication_I.parentWindow?communication_T.parentMessageQueue:[]}function ne(e,n){let t;t=communication_I.currentWindow.setInterval((()=>{0===ee(e).length&&(clearInterval(t),n())}),100)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/dialog/update.js
function update_n(o){dialogHelpers_h(telemetry_s(dialogHelpers_d,"dialog.update.resize"),o)}function update_p(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.dialog)&&!!runtime_g.supports.dialog.update}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/dialog/url/bot.js
function bot_l(t,n,l){dialogHelpers_j(telemetry_s(dialogHelpers_d,"dialog.url.bot.open"),t,n,l)}function bot_e(){return internalAPIs_m(runtime_g)&&void 0!==(runtime_g.supports.dialog&&runtime_g.supports.dialog.url&&runtime_g.supports.dialog.url.bot)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/dialog/url/parentCommunication.js
function parentCommunication_d(r){if(internalAPIs_m(runtime_g,constants_a.task),!parentCommunication_p())throw constants_m;communication_$(telemetry_s(dialogHelpers_d,"dialog.url.parentCommunication.sendMessageToParentFromDialog"),"messageForParent",[r])}function parentCommunication_g(r){if(internalAPIs_m(runtime_g,constants_a.content,constants_a.sidePanel,constants_a.meetingStage),!parentCommunication_p())throw constants_m;communication_$(telemetry_s(dialogHelpers_d,"dialog.url.parentCommunication.sendMessageToDialog"),"messageForChild",[r])}function parentCommunication_u(o){if(internalAPIs_m(runtime_g,constants_a.task),!parentCommunication_p())throw constants_m;for(handlers_g("messageForChild"),handlers_p(telemetry_s(dialogHelpers_d,"dialog.url.parentCommunication.registerMessageForChildHandler"),"messageForChild",o),dialogHelpers_S.reverse();dialogHelpers_S.length>0;){o(dialogHelpers_S.pop())}}function parentCommunication_p(){var o,r;return internalAPIs_m(runtime_g)&&!!(null===(r=null===(o=runtime_g.supports.dialog)||void 0===o?void 0:o.url)||void 0===r?void 0:r.parentCommunication)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/dialog/url/url.js
function url_a(o,i,l){dialogHelpers_k(telemetry_s(dialogHelpers_d,"dialog.url.open"),o,i,l)}function url_p(t,i){dialogHelpers_P(telemetry_s(dialogHelpers_d,"dialog.url.submit"),t,i)}function url_u(){return internalAPIs_m(runtime_g)&&void 0!==(runtime_g.supports.dialog&&runtime_g.supports.dialog.url)}function url_f(t){return{url:t.url,height:t.size?t.size.height:constants_t.Small,width:t.size?t.size.width:constants_t.Small,title:t.title,fallbackUrl:t.fallbackUrl}}function url_c(t){const o=url_f(t);return o.completionBotId=t.completionBotId,o}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/internal/dialogHelpers.js
const dialogHelpers_d="v2";function dialogHelpers_h(o,a){if(internalAPIs_m(runtime_g,constants_a.content,constants_a.sidePanel,constants_a.task,constants_a.meetingStage),!update_p())throw constants_m;communication_$(o,"tasks.updateTask",[a])}function dialogHelpers_k(o,a,u,f){if(internalAPIs_m(runtime_g,constants_a.content,constants_a.sidePanel,constants_a.meetingStage),!url_u())throw constants_m;f&&handlers_p(telemetry_s(dialogHelpers_d,"dialog.url.registerMessageForParentHandler"),"messageForParent",f);const g=url_f(a);communication_$(o,"tasks.startTask",[g],((t,e)=>{null==u||u({err:t,result:e}),handlers_g("messageForParent")}))}function dialogHelpers_j(o,a,u,c){if(internalAPIs_m(runtime_g,constants_a.content,constants_a.sidePanel,constants_a.meetingStage),!bot_e())throw constants_m;c&&handlers_p(telemetry_s(dialogHelpers_d,"dialog.url.bot.registerMessageForParentHandler"),"messageForParent",c);const p=url_c(a);communication_$(o,"tasks.startTask",[p],((t,e)=>{null==u||u({err:t,result:e}),handlers_g("messageForParent")}))}function dialogHelpers_P(o,a,n){if(internalAPIs_m(runtime_g,constants_a.task),!url_u())throw constants_m;communication_$(o,"tasks.completeTask",[a,n?Array.isArray(n)?n:[n]:[]])}function dialogHelpers_b(t){return{card:t.card,height:t.size?t.size.height:constants_t.Small,width:t.size?t.size.width:constants_t.Small,title:t.title}}function dialogHelpers_F(t){const e=dialogHelpers_b(t);return e.completionBotId=t.completionBotId,e}const dialogHelpers_S=[];function dialogHelpers_w(t){globalVars_e.frameContext&&(globalVars_e.frameContext===constants_a.task?dialogHelpers_S.push(t):handlers_g("messageForChild"))}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/dialog/adaptiveCard/bot.js
function bot_p(i,p){if(internalAPIs_m(runtime_g,constants_a.content,constants_a.sidePanel,constants_a.meetingStage),!adaptiveCard_bot_l())throw constants_m;const d=dialogHelpers_F(i);communication_$(telemetry_s(dialogHelpers_d,"dialog.adaptiveCard.bot.open"),"tasks.startTask",[d],((o,t)=>{null==p||p({err:o,result:t})}))}function adaptiveCard_bot_l(){const o=runtime_g.hostVersionsInfo&&runtime_g.hostVersionsInfo.adaptiveCardSchemaVersion&&!utils_d(runtime_g.hostVersionsInfo.adaptiveCardSchemaVersion);return internalAPIs_m(runtime_g)&&void 0!==(o&&runtime_g.supports.dialog&&runtime_g.supports.dialog.card&&runtime_g.supports.dialog.card.bot)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/dialog/adaptiveCard/adaptiveCard.js
function adaptiveCard_l(i,p){if(internalAPIs_m(runtime_g,constants_a.content,constants_a.sidePanel,constants_a.meetingStage),!adaptiveCard_f())throw constants_m;const l=dialogHelpers_b(i);communication_$(telemetry_s(dialogHelpers_d,"dialog.adaptiveCard.open"),"tasks.startTask",[l],((o,t)=>{null==p||p({err:o,result:t})}))}function adaptiveCard_f(){const o=runtime_g.hostVersionsInfo&&runtime_g.hostVersionsInfo.adaptiveCardSchemaVersion&&!utils_d(runtime_g.hostVersionsInfo.adaptiveCardSchemaVersion);return internalAPIs_m(runtime_g)&&void 0!==(o&&runtime_g.supports.dialog&&runtime_g.supports.dialog.card)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/dialog/dialog.js
function dialog_p(){handlers_p(telemetry_s(dialogHelpers_d,"dialog.registerMessageForChildHandler"),"messageForChild",dialogHelpers_w,!1)}function dialog_l(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.dialog)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/menus.js
const menus_i="v2";var menus_u,menus_m;!function(e){e[e.ifRoom=0]="ifRoom",e[e.overflowOnly=1]="overflowOnly"}(menus_u||(menus_u={}));class menus_a{constructor(){this.enabled=!0,this.selected=!1}}let menus_f,menus_l,menus_c;function menus_p(){handlers_p(telemetry_s(menus_i,"menus.registerNavBarMenuItemPressHandler"),"navBarMenuItemPress",menus_h,!1),handlers_p(telemetry_s(menus_i,"menus.registerActionMenuItemPressHandler"),"actionMenuItemPress",menus_I,!1),handlers_p(telemetry_s(menus_i,"menus.registerSetModuleViewHandler"),"setModuleView",menus_w,!1)}function menus_d(n,u){if(internalAPIs_m(runtime_g),!menus_P())throw constants_m;menus_c=u,communication_$(telemetry_s(menus_i,"menus.setUpViews"),"setUpViews",[n])}function menus_w(n){menus_c&&menus_c(n)||(internalAPIs_m(runtime_g),communication_$(telemetry_s(menus_i,"menus.handleViewConfigItemPress"),"viewConfigItemPress",[n]))}function menus_M(n,u){if(internalAPIs_m(runtime_g),!menus_P())throw constants_m;menus_f=u,communication_$(telemetry_s(menus_i,"menus.setNavBarMenu"),"setNavBarMenu",[n])}function menus_h(n){menus_f&&menus_f(n)||(internalAPIs_m(runtime_g),communication_$(telemetry_s(menus_i,"menus.handleNavBarMenuItemPress"),"handleNavBarMenuItemPress",[n]))}function menus_v(n,u){if(internalAPIs_m(runtime_g),!menus_P())throw constants_m;menus_l=u,communication_$(telemetry_s(menus_i,"menus.showActionMenu"),"showActionMenu",[n])}function menus_I(n){menus_l&&menus_l(n)||(internalAPIs_m(runtime_g),communication_$(telemetry_s(menus_i,"menus.handleActionMenuItemPress"),"handleActionMenuItemPress",[n]))}function menus_P(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.menus)}!function(e){e.dropDown="dropDown",e.popOver="popOver"}(menus_m||(menus_m={}));

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/internal/responseHandler.js
class responseHandler_e{}class responseHandler_r extends responseHandler_e{validate(e){return!0}deserialize(e){return e}}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/internal/appHelpers.js
const appHelpers_K=telemetry_u("app");function appHelpers_(i,e){if(utils_g()){return appHelpers_K.extend("initialize")("window object undefined at initialization"),Promise.resolve()}return utils_a((()=>function(i,e){return new Promise((n=>{globalVars_e.initializeCalled||(globalVars_e.initializeCalled=!0,handlers_f(),globalVars_e.initializePromise=communication_E(e,i).then((({context:i,clientType:e,runtimeConfig:n,clientSupportedSDKVersion:t=constants_i})=>{globalVars_e.frameContext=i,globalVars_e.hostClientType=e,globalVars_e.clientSupportedSDKVersion=t;try{appHelpers_H("Parsing %s",n);const i=JSON.parse(n);if(appHelpers_H("Checking if %o is a valid runtime object",null!=i?i:"null"),!i||!i.apiVersion)throw new Error("Received runtime config is invalid");n&&runtime_O(i)}catch(i){if(!(i instanceof SyntaxError))throw i;try{appHelpers_H("Attempting to parse %s as an SDK version",n),isNaN(utils_i(n,constants_i))||(globalVars_e.clientSupportedSDKVersion=n);const i=JSON.parse(t);if(appHelpers_H("givenRuntimeConfig parsed to %o",null!=i?i:"null"),!i)throw new Error("givenRuntimeConfig string was successfully parsed. However, it parsed to value of null");runtime_O(i)}catch(i){if(!(i instanceof SyntaxError))throw i;runtime_O(runtime_j(globalVars_e.clientSupportedSDKVersion,runtime_m,runtime_T))}}globalVars_e.initializeCompleted=!0})),menus_p(),config_h(),dialog_p()),Array.isArray(e)&&internalAPIs_w(e),void 0!==globalVars_e.initializePromise?n(globalVars_e.initializePromise):appHelpers_H("GlobalVars.initializePromise is unexpectedly undefined")}))}(i,e)),6e4,new Error("SDK initialization timed out."))}function appHelpers_k(i){communication_$(i,app_N.AppLoaded,[version_o])}function appHelpers_A(i,n){communication_$(i,app_N.ExpectedFailure,[n.reason,n.message])}function appHelpers_F(i,n){communication_$(i,app_N.Failure,[n.reason,n.message])}function appHelpers_N(e){return tslib_es6_n(this,void 0,void 0,(function*(){if(globalVars_e.initializeCompleted)return appHelpers_R(e);if(!globalVars_e.initializePromise)throw new Error(D);return globalVars_e.initializePromise.then((()=>appHelpers_R(e)))}))}function appHelpers_R(n){return tslib_es6_n(this,void 0,void 0,(function*(){return internalAPIs_m(runtime_g)&&(null===(i=runtime_g.supports.app)||void 0===i?void 0:i.notifySuccessResponse)?communication_N(app_N.Success,[version_o],new responseHandler_r,n).then((()=>({hasFinishedSuccessfully:!0}))):(communication_$(n,app_N.Success,[version_o]),{hasFinishedSuccessfully:"unknown"});var i}))}const appHelpers_H=appHelpers_K.extend("initializeHelper");function appHelpers_J(i,e){!typeCheckUtilities_n(e)&&internalAPIs_p(),handlers_T(i,e)}function appHelpers_L(i,e){return new Promise((t=>{internalAPIs_m(runtime_g,constants_a.content,constants_a.sidePanel,constants_a.settings,constants_a.task,constants_a.stage,constants_a.meetingStage),t(communication_R(i,"executeDeepLink",e))}))}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/app/lifecycle.js
function lifecycle_i(r){if(!r)throw new Error("[app.lifecycle.registerBeforeSuspendOrTerminateHandler] Handler cannot be null");internalAPIs_m(runtime_g),handlers_A(r)}function lifecycle_a(e){if(!e)throw new Error("[app.lifecycle.registerOnResumeHandler] Handler cannot be null");internalAPIs_m(runtime_g),handlers_P(e)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/messageChannels/telemetry.js
let telemetry_l;const telemetry_m=telemetry_u("messageChannels.telemetry");function telemetry_p(){return tslib_es6_n(this,void 0,void 0,(function*(){if(telemetry_l)return telemetry_m("Returning telemetry port from cache"),telemetry_l;if(!messageChannels_telemetry_u())throw constants_m;return telemetry_l=yield communication_U(telemetry_s("v1","messageChannels.telemetry.getTelemetryPort"),"messageChannels.telemetry.getTelemetryPort"),telemetry_l}))}function messageChannels_telemetry_u(){var e;return!(!internalAPIs_m(runtime_g)||!(null===(e=runtime_g.supports.messageChannels)||void 0===e?void 0:e.telemetry))}function telemetry_a(){telemetry_l=void 0}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/messageChannels/dataLayer.js
let dataLayer_s;const dataLayer_l=telemetry_u("messageChannels.dataLayer");function dataLayer_m(){return tslib_es6_n(this,void 0,void 0,(function*(){if(dataLayer_s)return dataLayer_l("Returning dataLayer port from cache"),dataLayer_s;if(!dataLayer_p())throw constants_m;return dataLayer_s=yield communication_U(telemetry_s("v1","messageChannels.dataLayer.getDataLayerPort"),"messageChannels.dataLayer.getDataLayerPort"),dataLayer_s}))}function dataLayer_p(){var t;return!(!internalAPIs_m(runtime_g)||!(null===(t=runtime_g.supports.messageChannels)||void 0===t?void 0:t.dataLayer))}function dataLayer_u(){dataLayer_s=void 0}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/app/app.js
const app_j="v2",app_w=telemetry_u("app"),app_N={AppLoaded:"appInitialization.appLoaded",Success:"appInitialization.success",Failure:"appInitialization.failure",ExpectedFailure:"appInitialization.expectedFailure"};var app_O,app_b;function app_F(){return globalVars_e.initializeCompleted}function app_x(){return globalVars_e.frameContext}function app_L(i){return appHelpers_(telemetry_s(app_j,"app.initialize"),i)}function app_A(e){communication_I.currentWindow=e}function app_z(){globalVars_e.initializeCalled&&(handlers_c(),globalVars_e.initializeCalled=!1,globalVars_e.initializeCompleted=!1,globalVars_e.initializePromise=void 0,globalVars_e.additionalValidOrigins=[],globalVars_e.frameContext=void 0,globalVars_e.hostClientType=void 0,globalVars_e.isFramelessWindow=!1,telemetry_a(),dataLayer_u(),communication_j())}function app_D(){return new Promise((e=>{internalAPIs_p(),e(communication_O(telemetry_s(app_j,"app.getContext"),"getContext"))})).then((e=>function(e){var i;const t={actionInfo:e.actionInfo,app:{locale:e.locale,sessionId:e.appSessionId?e.appSessionId:"",theme:e.theme?e.theme:"default",iconPositionVertical:e.appIconPosition,osLocaleInfo:e.osLocaleInfo,parentMessageId:e.parentMessageId,userClickTime:e.userClickTime,userClickTimeV2:e.userClickTimeV2,userFileOpenPreference:e.userFileOpenPreference,host:{name:e.hostName?e.hostName:s.teams,clientType:e.hostClientType?e.hostClientType:constants_o.web,sessionId:e.sessionId?e.sessionId:"",ringId:e.ringId},appLaunchId:e.appLaunchId,appId:e.appId?new appId_i(e.appId):void 0,manifestVersion:e.manifestVersion},page:{id:e.entityId,frameContext:e.frameContext?e.frameContext:globalVars_e.frameContext,subPageId:e.subEntityId,isFullScreen:e.isFullScreen,isMultiWindow:e.isMultiWindow,isBackgroundLoad:e.isBackgroundLoad,sourceOrigin:e.sourceOrigin},user:{id:null!==(i=e.userObjectId)&&void 0!==i?i:"",displayName:e.userDisplayName,isCallingAllowed:e.isCallingAllowed,isPSTNCallingAllowed:e.isPSTNCallingAllowed,licenseType:e.userLicenseType,loginHint:e.loginHint,userPrincipalName:e.userPrincipalName,tenant:e.tid?{id:e.tid,teamsSku:e.tenantSKU}:void 0},channel:e.channelId?{id:e.channelId,displayName:e.channelName,relativeUrl:e.channelRelativeUrl,membershipType:e.channelType,defaultOneNoteSectionId:e.defaultOneNoteSectionId,ownerGroupId:e.hostTeamGroupId,ownerTenantId:e.hostTeamTenantId}:void 0,chat:e.chatId?{id:e.chatId}:void 0,meeting:e.meetingId?{id:e.meetingId}:void 0,sharepoint:e.sharepoint,team:e.teamId?{internalId:e.teamId,displayName:e.teamName,type:e.teamType,groupId:e.groupId,templateId:e.teamTemplateId,isArchived:e.isTeamArchived,userRole:e.userTeamRole}:void 0,sharePointSite:e.teamSiteUrl||e.teamSiteDomain||e.teamSitePath||e.mySitePath||e.mySiteDomain?{teamSiteUrl:e.teamSiteUrl,teamSiteDomain:e.teamSiteDomain,teamSitePath:e.teamSitePath,teamSiteId:e.teamSiteId,mySitePath:e.mySitePath,mySiteDomain:e.mySiteDomain}:void 0,dialogParameters:e.dialogParameters||{}};return t}(e)))}function app_k(){internalAPIs_p(),appHelpers_k(telemetry_s(app_j,"app.notifyAppLoaded"))}function app_U(){return appHelpers_N(telemetry_s(app_j,"app.notifySuccess"))}function app_V(e){internalAPIs_p(),appHelpers_F(telemetry_s(app_j,"app.notifyFailure"),e)}function app_E(e){internalAPIs_p(),appHelpers_A(telemetry_s(app_j,"app.notifyExpectedFailure"),e)}function app_H(e){appHelpers_J(telemetry_s(app_j,"app.registerOnThemeChangeHandler"),e)}function app_M(e){handlers_v(e)}function app_W(e){return appHelpers_L(telemetry_s(app_j,"app.openLink"),e)}!function(e){e.AuthFailed="AuthFailed",e.Timeout="Timeout",e.Other="Other"}(app_O||(app_O={})),function(e){e.PermissionError="PermissionError",e.NotFound="NotFound",e.Throttling="Throttling",e.Offline="Offline",e.Other="Other"}(app_b||(app_b={})),app_w("teamsjs instance is version %s, starting at %s UTC (%s local)",version_o,(new Date).toISOString(),(new Date).toLocaleString()),function(){if(utils_g())return;const e=document.getElementsByTagName("script"),i=e&&e[e.length-1]&&e[e.length-1].src,t="Today, teamsjs can only be used from a single script or you may see undefined behavior. This log line is used to help detect cases where teamsjs is loaded multiple times -- it is always written. The presence of the log itself does not indicate a multi-load situation, but multiples of these log lines will. If you would like to use teamjs from more than one script at the same time, please open an issue at https://github.com/OfficeDev/microsoft-teams-library-js/issues";i&&0!==i.length?app_w("teamsjs is being used from %s. %s",i,t):app_w("teamsjs is being used from a script tag embedded directly in your html. %s",t)}();

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/privateAPIs.js
const privateAPIs_a="v1";function privateAPIs_p(e,t){internalAPIs_m(runtime_g),communication_$(telemetry_s(privateAPIs_a,"uploadCustomApp"),"uploadCustomApp",[e],t||utils_o())}function privateAPIs_c(e,t,i){internalAPIs_m(runtime_g),communication_$(telemetry_s(privateAPIs_a,"sendCustomMessage"),e,t,i)}function privateAPIs_u(n,i){if(internalAPIs_m(runtime_g),!childCommunication_m())throw new Error("The child window has not yet been initialized or is not present");childCommunication_v(n,i)}function privateAPIs_d(e,t){internalAPIs_m(runtime_g),handlers_p(telemetry_s(privateAPIs_a,"registerCustomHandler"),e,((...e)=>t.apply(this,e)))}function privateAPIs_f(e,t){internalAPIs_m(runtime_g),handlers_p(telemetry_s(privateAPIs_a,"registerUserSettingsChangeHandler"),"userSettingsChange",t,!0,[e])}function privateAPIs_w(e){internalAPIs_m(runtime_g,constants_a.content,constants_a.task);const t=[e.entityId,e.title,e.description,e.type,e.objectUrl,e.downloadUrl,e.webPreviewUrl,e.webEditUrl,e.baseUrl,e.editFile,e.subEntityId,e.viewerAction,e.fileOpenPreference,e.conversationId,e.sizeInBytes];communication_$(telemetry_s(privateAPIs_a,"openFilePreview"),"openFilePreview",t)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/teamsAPIs.js
function teamsAPIs_m(){if(!globalVars_e.printCapabilityEnabled){if(internalAPIs_m(runtime_g),!teamsAPIs_j())throw constants_m;globalVars_e.printCapabilityEnabled=!0,document.addEventListener("keydown",(t=>{(t.ctrlKey||t.metaKey)&&80===t.keyCode&&(teamsAPIs_f(),t.cancelBubble=!0,t.preventDefault(),t.stopImmediatePropagation())}))}}function teamsAPIs_f(){utils_w().print()}function teamsAPIs_p(t){teamsAPIs_d(telemetry_s("v2","teamsAPIs_registerOnLoadHandler"),t,(()=>{if(!typeCheckUtilities_n(t)&&!teamsAPIs_j())throw constants_m}))}function teamsAPIs_d(t,r,i){!typeCheckUtilities_n(r)&&internalAPIs_m(runtime_g),!typeCheckUtilities_n(r)&&i&&i(),handlers_j(t,r)}function teamsAPIs_u(t){teamsAPIs_c(telemetry_s("v2","teamsAPIs_registerBeforeUnloadHandler"),t,(()=>{if(!typeCheckUtilities_n(t)&&!teamsAPIs_j())throw constants_m}))}function teamsAPIs_c(t,e,i){!typeCheckUtilities_n(e)&&internalAPIs_m(runtime_g),!typeCheckUtilities_n(e)&&i&&i(),handlers_S(t,e)}function teamsAPIs_j(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.teamsCore)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/publicAPIs.js
const publicAPIs_x="v1";function publicAPIs_B(e,n){appHelpers_(telemetry_s(publicAPIs_x,"initialize"),n).then((()=>{e&&e()}))}function publicAPIs_k(){teamsAPIs_m()}function publicAPIs_v(){teamsAPIs_f()}function publicAPIs_E(t){internalAPIs_p(),communication_$(telemetry_s(publicAPIs_x,"getContext"),"getContext",(e=>{e.frameContext||(e.frameContext=globalVars_e.frameContext),t(e)}))}function publicAPIs_L(t){appHelpers_J(telemetry_s(publicAPIs_x,"registerOnThemeChangeHandlerHelper"),t)}function publicAPIs_P(t){handlers_U(telemetry_s(publicAPIs_x,"registerFullScreenHandler"),"fullScreenChange",t,[])}function publicAPIs_I(t){handlers_U(telemetry_s(publicAPIs_x,"registerAppButtonClickHandler"),"appButtonClick",t,[constants_a.content])}function publicAPIs_S(t){handlers_U(telemetry_s(publicAPIs_x,"registerAppButtonHoverEnterHandler"),"appButtonHoverEnter",t,[constants_a.content])}function publicAPIs_y(t){handlers_U(telemetry_s(publicAPIs_x,"registerAppButtonHoverLeaveHandler"),"appButtonHoverLeave",t,[constants_a.content])}function publicAPIs_A(t){backStack_l(telemetry_s(publicAPIs_x,"registerBackButtonHandler"),t)}function publicAPIs_F(t){teamsAPIs_d(telemetry_s(publicAPIs_x,"registerOnLoadHandler"),t)}function publicAPIs_T(t){teamsAPIs_c(telemetry_s(publicAPIs_x,"registerBeforeUnloadHandler"),t)}function publicAPIs_U(t){handlers_U(telemetry_s(publicAPIs_x,"registerFocusEnterHandler"),"focusEnter",t,[])}function publicAPIs_W(t){handlers_U(telemetry_s(publicAPIs_x,"registerChangeSettingsHandler"),"changeSettings",t,[constants_a.content])}function publicAPIs_z(t,e){internalAPIs_m(runtime_g),pagesHelpers_S(telemetry_s(publicAPIs_x,"getTabInstances"),e).then((e=>{t(e)}))}function publicAPIs_D(t,e){internalAPIs_m(runtime_g),pagesHelpers_k(telemetry_s(publicAPIs_x,"getMruTabInstances"),e).then((e=>{t(e)}))}function publicAPIs_O(t){pagesHelpers_U(telemetry_s(publicAPIs_x,"shareDeepLink"),{subPageId:t.subEntityId,subPageLabel:t.subEntityLabel,subPageWebUrl:t.subEntityWebUrl})}function publicAPIs_M(t,e){internalAPIs_m(runtime_g,constants_a.content,constants_a.sidePanel,constants_a.settings,constants_a.task,constants_a.stage,constants_a.meetingStage);const r=null!=e?e:utils_o();appHelpers_L(telemetry_s(publicAPIs_x,"executeDeepLink"),t).then((()=>{r(!0)})).catch((t=>{r(!1,t.message)}))}function publicAPIs_V(t){pagesHelpers_B(telemetry_s(publicAPIs_x,"setFrameContext"),t)}function publicAPIs_q(e,n,r){appHelpers_(telemetry_s(publicAPIs_x,"initializeWithFrameContext"),r).then((()=>n&&n())),pagesHelpers_B(telemetry_s(publicAPIs_x,"setFrameContext"),e)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/authentication.js
const authentication_f="v1",authentication_m="v2";let authentication_d;function authentication_b(t){authentication_d=t}function authentication_k(n){const i=void 0!==n,r=i?n:authentication_d;if(!r)throw new Error("No parameters are provided for authentication");internalAPIs_m(runtime_g,constants_a.content,constants_a.sidePanel,constants_a.settings,constants_a.remove,constants_a.task,constants_a.stage,constants_a.meetingStage);return function(n,i){return tslib_es6_n(this,void 0,void 0,(function*(){const t=utils_E(i.url);return utils_j(t),communication_S(n,"authentication.authenticate",[t.href,i.width,i.height,i.isExternal]).then((([t,e])=>{if(t)return e;throw new Error(e)}))}))}(r.successCallback||r.failureCallback?telemetry_s(authentication_f,"authentication.authenticate"):telemetry_s(authentication_m,"authentication.authenticate"),r).then((t=>{try{return r&&r.successCallback?(r.successCallback(t),""):t}finally{i||(authentication_d=void 0)}})).catch((t=>{try{if(r&&r.failureCallback)return r.failureCallback(t.message),"";throw t}finally{i||(authentication_d=void 0)}}))}function authentication_p(t){internalAPIs_p();return function(t,n){return new Promise((i=>{i(communication_S(t,"authentication.getAuthToken",[null==n?void 0:n.resources,null==n?void 0:n.claims,null==n?void 0:n.silent,null==n?void 0:n.tenantId]))})).then((([t,e])=>{if(t)return e;throw new Error(e)}))}(t&&(t.successCallback||t.failureCallback)?telemetry_s(authentication_f,"authentication.getAuthToken"):telemetry_s(authentication_m,"authentication.getAuthToken"),t).then((e=>t&&t.successCallback?(t.successCallback(e),""):e)).catch((e=>{if(t&&t.failureCallback)return t.failureCallback(e.message),"";throw e}))}function authentication_C(t){internalAPIs_p();return function(t){return new Promise((n=>{n(communication_S(t,"authentication.getUser"))})).then((([t,e])=>{if(t)return e;throw e}))}(t&&(t.successCallback||t.failureCallback)?telemetry_s(authentication_f,"authentication.getUser"):telemetry_s(authentication_m,"authentication.getUser")).then((e=>t&&t.successCallback?(t.successCallback(e),null):e)).catch((e=>{const n=`Error returned, code = ${e.errorCode}, message = ${e.message}`;if(t&&t.failureCallback)return t.failureCallback(n),null;throw new Error(n)}))}function authentication_w(t,e){internalAPIs_m(runtime_g,constants_a.authentication);const o=telemetry_s(e?authentication_f:authentication_m,"authentication.notifySuccess");communication_$(o,"authentication.authenticate.success",[t]),ne(communication_I.parentWindow,(()=>setTimeout((()=>communication_I.currentWindow.close()),200)))}function authentication_g(t,e){internalAPIs_m(runtime_g,constants_a.authentication);const o=telemetry_s(e?authentication_f:authentication_m,"authentication.notifyFailure");communication_$(o,"authentication.authenticate.failure",[t]),ne(communication_I.parentWindow,(()=>setTimeout((()=>communication_I.currentWindow.close()),200)))}var authentication_v;!function(t){t.Public="public",t.EUDB="eudb",t.Other="other"}(authentication_v||(authentication_v={}));

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/appWindow.js
const appWindow_o="v1";class appWindow_p{postMessage(s,i){internalAPIs_m(runtime_g),communication_$(telemetry_s(appWindow_o,"appWindow.childAppWindow.postMessage"),"messageForChild",[s],i||utils_o())}addEventListener(e,a){internalAPIs_m(runtime_g),"message"===e&&handlers_p(telemetry_s(appWindow_o,"appWindow.childAppWindow.addEventListener"),"messageForParent",a)}}class appWindow_m{static get Instance(){return this._instance||(this._instance=new this)}postMessage(s,p){internalAPIs_m(runtime_g,constants_a.task),communication_$(telemetry_s(appWindow_o,"appWindow.parentAppWindow.postMessage"),"messageForParent",[s],p||utils_o())}addEventListener(e,a){internalAPIs_m(runtime_g,constants_a.task),"message"===e&&handlers_p(telemetry_s(appWindow_o,"appWindow.parentAppWindow.addEventListener"),"messageForChild",a)}}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/tasks.js
const tasks_m="v1";function tasks_c(t,e){const n=telemetry_s(tasks_m,"tasks.startTask"),c=e?t=>{var i,o;return e(null!==(i=t.err)&&void 0!==i?i:"",null!==(o=t.result)&&void 0!==o?o:"")}:void 0;return void 0===t.card&&void 0===t.url||t.card?(internalAPIs_m(runtime_g,constants_a.content,constants_a.sidePanel,constants_a.meetingStage),communication_$(n,"tasks.startTask",[t],e)):void 0!==t.completionBotId?dialogHelpers_j(n,function(t){if(void 0===t.url||void 0===t.completionBotId)throw new Error(`Both url ${t.url} and completionBotId ${t.completionBotId} are required for bot url dialog. At least one is undefined.`);const i={url:t.url,size:{height:t.height?t.height:constants_t.Small,width:t.width?t.width:constants_t.Small},title:t.title,fallbackUrl:t.fallbackUrl,completionBotId:t.completionBotId};return i}(t),c):dialogHelpers_k(n,function(t){if(void 0===t.url)throw new Error("url property of taskInfo object can't be undefined");const i={url:t.url,size:{height:t.height?t.height:constants_t.Small,width:t.width?t.width:constants_t.Small},title:t.title,fallbackUrl:t.fallbackUrl};return i}(t),c),new appWindow_p}function tasks_p(i){i=tasks_g(i);const o=tslib_es6_t(i,["width","height"]);if(Object.keys(o).length)throw new Error("resize requires a TaskInfo argument containing only width and height");dialogHelpers_h(telemetry_s(tasks_m,"tasks.updateTask"),i)}function tasks_f(t,i){dialogHelpers_P(telemetry_s(tasks_m,"tasks.submitTask"),t,i)}function tasks_g(t){return t.height=t.height?t.height:constants_t.Small,t.width=t.width?t.width:constants_t.Small,t}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/notifications.js
function notifications_m(m){if(internalAPIs_m(runtime_g,constants_a.content),!notifications_c())throw constants_m;communication_$(telemetry_s("v1","notifications.showNotification"),"notifications.showNotification",[m])}function notifications_c(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.notifications)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/conversations.js
const conversations_l="v1";function conversations_d(o){return new Promise((t=>{if(internalAPIs_m(runtime_g,constants_a.content),!conversations_C())throw constants_m;const r=communication_R(telemetry_s(conversations_l,"conversations.openConversation"),"conversations.openConversation",{title:o.title,subEntityId:o.subEntityId,conversationId:o.conversationId,channelId:o.channelId,entityId:o.entityId});o.onStartConversation&&handlers_p(telemetry_s(conversations_l,"conversations.registerStartConversationHandler"),"startConversation",((n,t,e,r)=>{var i;return null===(i=o.onStartConversation)||void 0===i?void 0:i.call(o,{subEntityId:n,conversationId:t,channelId:e,entityId:r})})),o.onCloseConversation&&handlers_p(telemetry_s(conversations_l,"conversations.registerCloseConversationHandler"),"closeConversation",((n,t,e,r)=>{var i;return null===(i=o.onCloseConversation)||void 0===i?void 0:i.call(o,{subEntityId:n,conversationId:t,channelId:e,entityId:r})})),t(r)}))}function conversations_m(){if(internalAPIs_m(runtime_g,constants_a.content),!conversations_C())throw constants_m;communication_$(telemetry_s(conversations_l,"conversations.closeConversation"),"conversations.closeConversation"),handlers_g("startConversation"),handlers_g("closeConversation")}function conversations_u(){return new Promise((n=>{if(internalAPIs_m(runtime_g),!conversations_C())throw constants_m;n(communication_O(telemetry_s(conversations_l,"conversations.getChatMember"),"getChatMembers"))}))}function conversations_C(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.conversations)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/teams/fullTrust/joinedTeams.js
function joinedTeams_p(p){return new Promise((f=>{if(internalAPIs_m(runtime_g),!joinedTeams_u())throw constants_m;if((globalVars_e.hostClientType===constants_o.android||globalVars_e.hostClientType===constants_o.teamsRoomsAndroid||globalVars_e.hostClientType===constants_o.teamsPhones||globalVars_e.hostClientType===constants_o.teamsDisplays)&&!internalAPIs_u(internal_constants_o)){const t={errorCode:E.OLD_PLATFORM};throw new Error(JSON.stringify(t))}f(communication_O(telemetry_s("v1","teams.fullTrust.joinedTeams.getUserJoinedTeams"),"getUserJoinedTeams",p))}))}function joinedTeams_u(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.teams)&&(!!runtime_g.supports.teams.fullTrust&&!!runtime_g.supports.teams.fullTrust.joinedTeams)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/internal/mediaUtil.js
function mediaUtil_u(e,n){if(null==e||null==n||e.length<=0)return null;let t=null,r=1;return e.sort(((e,n)=>e.sequence>n.sequence?1:-1)),e.forEach((e=>{e.sequence==r&&(t=t?new Blob([t,e.file],{type:n}):new Blob([e.file],{type:n}),r++)})),t}function mediaUtil_i(e,n){if(null==e||null==n)return null;const t=atob(e.chunk),r=new Array(t.length);for(let e=0;e<t.length;e++)r[e]=t.charCodeAt(e);const l=new Uint8Array(r),o=new Blob([l],{type:n});return{sequence:e.chunkSequence,file:o}}function mediaUtil_c(e){mediaUtil_s(e)?internalAPIs_h(constants_s):mediaUtil_p(e)?internalAPIs_h(constants_e):mediaUtil_d(e)&&internalAPIs_h(internal_constants_n)}function mediaUtil_a(n){return!(n.mediaType!=media_V.Video||!n.videoProps||!n.videoProps.videoController)}function mediaUtil_f(e){return!(null==e||e.maxMediaCount>10)}function mediaUtil_d(n){var t;return!((null==n?void 0:n.mediaType)!=media_V.Image||!(null===(t=null==n?void 0:n.imageProps)||void 0===t?void 0:t.imageOutputFormats))}function mediaUtil_s(n){return!(!n||n.mediaType!=media_V.VideoAndImage&&!n.videoAndImageProps)}function mediaUtil_p(n){return!(!n||n.mediaType!=media_V.Video||!n.videoProps||n.videoProps.isFullScreenMode)}function mediaUtil_m(e,t,r){return null!=e&&null!=t&&t==media_S.ID&&null!=r}function mediaUtil_I(e){return!(null==e||e.length<=0||e.length>10)}function mediaUtil_v(e){return!e||!(null===e.timeOutIntervalInSec||null!=e.timeOutIntervalInSec&&e.timeOutIntervalInSec<=0||null!=e.timeOutIntervalInSec&&e.timeOutIntervalInSec>60)}function mediaUtil_g(e){if(e){if(e.title&&"string"!=typeof e.title)return!1;if(e.setSelected&&"object"!=typeof e.setSelected)return!1;if(e.openOrgWideSearchInChatOrChannel&&"boolean"!=typeof e.openOrgWideSearchInChatOrChannel)return!1;if(e.singleSelect&&"boolean"!=typeof e.singleSelect)return!1}return!0}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/media.js
const media_L="v1",media_D=telemetry_u("media");var media_S,media_N,media_,media_B,media_V,media_j,media_F;!function(e){e.Base64="base64",e.ID="id"}(media_S||(media_S={}));class media_U{}function media_G(t){if(!t)throw new Error("[captureImage] Callback cannot be null");if(internalAPIs_m(runtime_g,constants_a.content,constants_a.task),globalVars_e.isFramelessWindow)if(internalAPIs_u(m))communication_$(telemetry_s(media_L,"media.captureImage"),"captureImage",t);else{t({errorCode:E.OLD_PLATFORM},[])}else{t({errorCode:E.NOT_SUPPORTED_ON_PLATFORM},[])}}function media_q(){if(internalAPIs_m(runtime_g,constants_a.content,constants_a.task),!media_W())throw constants_m;const e=O.Media;return new Promise((i=>{i(communication_P(telemetry_s(media_L,"media.hasPermission"),"permissions.has",e))}))}function media_H(){if(internalAPIs_m(runtime_g,constants_a.content,constants_a.task),!media_W())throw constants_m;const e=O.Media;return new Promise((i=>{i(communication_P(telemetry_s(media_L,"media.requestPermission"),"permissions.request",e))}))}function media_W(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.permissions)}class media_x extends media_U{constructor(e){super(),e&&(this.content=e.content,this.format=e.format,this.mimeType=e.mimeType,this.name=e.name,this.preview=e.preview,this.size=e.size)}getMedia(e){if(!e)throw new Error("[get Media] Callback cannot be null");if(internalAPIs_m(runtime_g,constants_a.content,constants_a.task),internalAPIs_u(constants_l))if(mediaUtil_m(this.mimeType,this.format,this.content))internalAPIs_u(constants_d)?this.getMediaViaCallback(e):this.getMediaViaHandler(e);else{e({errorCode:E.INVALID_ARGUMENTS},new Blob)}else{e({errorCode:E.OLD_PLATFORM},new Blob)}}getMediaViaCallback(t){const i={mediaMimeType:this.mimeType,assembleAttachment:[]},n=[this.content];communication_$(telemetry_s(media_L,"media.getMedia"),"getMedia",n,(function(e){if(t)if(e&&e.error)t(e.error,new Blob);else if(e&&e.mediaChunk)if(e.mediaChunk.chunkSequence<=0){const n=mediaUtil_u(i.assembleAttachment,i.mediaMimeType);t(e.error,null!=n?n:new Blob)}else{const t=mediaUtil_i(e.mediaChunk,i.mediaMimeType);t?i.assembleAttachment.push(t):media_D(`Received a null assemble attachment for when decoding chunk sequence ${e.mediaChunk.chunkSequence}; not including the chunk in the assembled file.`)}else t({errorCode:E.INTERNAL_ERROR,message:"data received is null"},new Blob)}))}getMediaViaHandler(t){const i=utils_c(),n={mediaMimeType:this.mimeType,assembleAttachment:[]},o=[i,this.content];this.content&&!typeCheckUtilities_n(t)&&communication_$(telemetry_s(media_L,"media.getMedia"),"getMedia",o),handlers_p(telemetry_s(media_L,"media.registerGetMediaRequestHandler"),"getMedia"+i,(function(e){if(t){const o=JSON.parse(e);if(o.error)t(o.error,new Blob),handlers_g("getMedia"+i);else if(o.mediaChunk)if(o.mediaChunk.chunkSequence<=0){const e=mediaUtil_u(n.assembleAttachment,n.mediaMimeType);t(o.error,null!=e?e:new Blob),handlers_g("getMedia"+i)}else{const e=mediaUtil_i(o.mediaChunk,n.mediaMimeType);e&&n.assembleAttachment.push(e)}else t({errorCode:E.INTERNAL_ERROR,message:"data received is null"},new Blob),handlers_g("getMedia"+i)}}))}}class media_z{constructor(e){this.controllerCallback=e}notifyEventToHost(t,i){internalAPIs_m(runtime_g,constants_a.content,constants_a.task);try{internalAPIs_h(constants_e)}catch(e){return void(i&&i(e))}const n={mediaType:this.getMediaType(),mediaControllerEvent:t};communication_$(telemetry_s(media_L,"media.controller"),"media.controller",[n],(e=>{i&&i(e)}))}stop(e){this.notifyEventToHost(media_N.StopRecording,e)}}class media_J extends media_z{getMediaType(){return media_V.Video}notifyEventToApp(e){if(this.controllerCallback)switch(e){case media_N.StartRecording:if(this.controllerCallback.onRecordingStarted){this.controllerCallback.onRecordingStarted();break}}}}function media_$(t,i){if(!i)throw new Error("[select Media] Callback cannot be null");if(internalAPIs_m(runtime_g,constants_a.content,constants_a.task),!internalAPIs_u(constants_l)){const e={errorCode:E.OLD_PLATFORM};return void i(e,[])}try{mediaUtil_c(t)}catch(e){return void i(e,[])}if(!mediaUtil_f(t)){const e={errorCode:E.INVALID_ARGUMENTS};return void i(e,[])}const o=[t];communication_$(telemetry_s(media_L,"media.selectMedia"),"selectMedia",o,((e,n,o)=>{var r,a;if(o)return void(mediaUtil_a(t)&&(null===(a=null===(r=null==t?void 0:t.videoProps)||void 0===r?void 0:r.videoController)||void 0===a||a.notifyEventToApp(o)));if(!n)return void i(e,[]);const s=[];for(const e of n)s.push(new media_x(e));i(e,s)}))}function media_K(t,i){if(!i)throw new Error("[view images] Callback cannot be null");if(internalAPIs_m(runtime_g,constants_a.content,constants_a.task),!internalAPIs_u(constants_l)){return void i({errorCode:E.OLD_PLATFORM})}if(!mediaUtil_I(t)){return void i({errorCode:E.INVALID_ARGUMENTS})}const o=[t];communication_$(telemetry_s(media_L,"media.viewImages"),"viewImages",o,i)}function media_Q(t,i){if(!t)throw new Error("[media.scanBarCode] Callback cannot be null");if(internalAPIs_m(runtime_g,constants_a.content,constants_a.task),globalVars_e.hostClientType!==constants_o.desktop&&globalVars_e.hostClientType!==constants_o.web&&globalVars_e.hostClientType!==constants_o.rigel&&globalVars_e.hostClientType!==constants_o.teamsRoomsWindows&&globalVars_e.hostClientType!==constants_o.teamsRoomsAndroid&&globalVars_e.hostClientType!==constants_o.teamsPhones&&globalVars_e.hostClientType!==constants_o.teamsDisplays)if(internalAPIs_u(h))if(mediaUtil_v(i))communication_$(telemetry_s(media_L,"media.scanBarCode"),"media.scanBarCode",[i],t);else{t({errorCode:E.INVALID_ARGUMENTS},"")}else{t({errorCode:E.OLD_PLATFORM},"")}else{t({errorCode:E.NOT_SUPPORTED_ON_PLATFORM},"")}}!function(e){e[e.StartRecording=1]="StartRecording",e[e.StopRecording=2]="StopRecording"}(media_N||(media_N={})),function(e){e[e.Photo=1]="Photo",e[e.Document=2]="Document",e[e.Whiteboard=3]="Whiteboard",e[e.BusinessCard=4]="BusinessCard"}(media_||(media_={})),function(e){e[e.Camera=1]="Camera",e[e.Gallery=2]="Gallery"}(media_B||(media_B={})),function(e){e[e.Image=1]="Image",e[e.Video=2]="Video",e[e.VideoAndImage=3]="VideoAndImage",e[e.Audio=4]="Audio"}(media_V||(media_V={})),function(e){e[e.ID=1]="ID",e[e.URL=2]="URL"}(media_j||(media_j={})),function(e){e[e.IMAGE=1]="IMAGE",e[e.PDF=2]="PDF"}(media_F||(media_F={}));

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/location.js
function location_s(s,f){if(!f)throw new Error("[location.getLocation] Callback cannot be null");if(internalAPIs_m(runtime_g,constants_a.content,constants_a.task),!internalAPIs_u(a))throw{errorCode:E.OLD_PLATFORM};if(!s)throw{errorCode:E.INVALID_ARGUMENTS};if(!location_m())throw constants_m;communication_$(telemetry_s("v1","location.getLocation"),"location.getLocation",[s],f)}function location_f(s,f){if(!f)throw new Error("[location.showLocation] Callback cannot be null");if(internalAPIs_m(runtime_g,constants_a.content,constants_a.task),!internalAPIs_u(a))throw{errorCode:E.OLD_PLATFORM};if(!s)throw{errorCode:E.INVALID_ARGUMENTS};if(!location_m())throw constants_m;communication_$(telemetry_s("v1","location.showLocation"),"location.showLocation",[s],f)}function location_m(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.location)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/geoLocation/map.js
function map_a(){if(internalAPIs_m(runtime_g,constants_a.content,constants_a.task),!map_m())throw constants_m;return communication_P(telemetry_s("v2","geoLocation.map.chooseLocation"),"location.getLocation",{allowChooseLocation:!0,showMap:!0})}function map_c(a){if(internalAPIs_m(runtime_g,constants_a.content,constants_a.task),!map_m())throw constants_m;if(!a)throw{errorCode:E.INVALID_ARGUMENTS};return communication_P(telemetry_s("v2","geoLocation.showLocation"),"location.showLocation",a)}function map_m(){return!!(internalAPIs_m(runtime_g)&&runtime_g.supports.geoLocation&&runtime_g.supports.geoLocation.map&&runtime_g.supports.permissions)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/geoLocation/geoLocation.js
const geoLocation_m="v2";function geoLocation_c(){if(internalAPIs_m(runtime_g,constants_a.content,constants_a.task),!geoLocation_u())throw constants_m;return communication_P(telemetry_s(geoLocation_m,"geoLocation.getCurrentLocation"),"location.getLocation",{allowChooseLocation:!1,showMap:!1})}function geoLocation_p(){if(internalAPIs_m(runtime_g,constants_a.content,constants_a.task),!geoLocation_u())throw constants_m;const a=O.GeoLocation;return new Promise((t=>{t(communication_P(telemetry_s(geoLocation_m,"geoLocation.hasPermission"),"permissions.has",a))}))}function geoLocation_f(){if(internalAPIs_m(runtime_g,constants_a.content,constants_a.task),!geoLocation_u())throw constants_m;const a=O.GeoLocation;return new Promise((t=>{t(communication_P(telemetry_s(geoLocation_m,"geoLocation.requestPermission"),"permissions.request",a))}))}function geoLocation_u(){return!!(internalAPIs_m(runtime_g)&&runtime_g.supports.geoLocation&&runtime_g.supports.permissions)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/internal/webStorageHelpers.js
let webStorageHelpers_t=null;function webStorageHelpers_o(){return tslib_es6_n(this,void 0,void 0,(function*(){return null===webStorageHelpers_t&&(webStorageHelpers_t=(yield app_D()).app.host.name),webStorageHelpers_t}))}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/webStorage.js
function webStorage_a(){return tslib_es6_n(this,void 0,void 0,(function*(){if(internalAPIs_m(runtime_g),!webStorage_u())throw constants_m;return!(!runtime_g.isLegacyTeams||globalVars_e.hostClientType!==constants_o.android&&globalVars_e.hostClientType!==constants_o.ios&&globalVars_e.hostClientType!==constants_o.ipados&&globalVars_e.hostClientType!==constants_o.visionOS||(yield function(){return tslib_es6_n(this,void 0,void 0,(function*(){return webStorageHelpers_o()}))}())!==s.teams)||(yield communication_O(telemetry_s("v2","webStorage.isWebStorageClearedOnUserLogOut"),"webStorage.isWebStorageClearedOnUserLogOut"))}))}function webStorage_u(){return internalAPIs_m(runtime_g)&&void 0!==runtime_g.supports.webStorage}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/hostEntity/hostEntity.js
var hostEntity_o;function hostEntity_i(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.hostEntity)}!function(t){t.edu="EDU",t.baseTownhall="BASE_TOWNHALL",t.streamingTownhall="STREAMING_TOWNHALL"}(hostEntity_o||(hostEntity_o={}));

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/hostEntity/tab.js
const tab_l="v2";class tab_d extends responseHandler_e{validate(t){return"ConfigurableTab"===t.tabType}deserialize(t){return t}}class tab_c{constructor(t){this.configurableTabInstance=t}serialize(){return this.configurableTabInstance}}class tab_u{constructor(t){this.hostEntityId=t}serialize(){return this.hostEntityId}}class tab_E extends responseHandler_e{validate(t){return"ConfigurableTab"===t.tabType||"StaticTab"===t.tabType}deserialize(t){return t}}class tab_h{constructor(t){this.hostEntityTabInstance=t}serialize(){return this.hostEntityTabInstance}}class tab_p extends responseHandler_e{validate(t){return t.allTabs&&t.allTabs.forEach((t=>{})),!0}deserialize(t){return t}}function tab_f(e,n){if(internalAPIs_m(runtime_g),!tab_y())throw new Error(`Error code: ${E.NOT_SUPPORTED_ON_PLATFORM}, message: Not supported on platform`);if(tab_I(e.threadId),n&&0===n.length)throw new Error(`Error code: ${E.INVALID_ARGUMENTS}, message: App types cannot be an empty array`);return communication_N("hostEntity.tab.addAndConfigure",[new tab_u(e),n],new tab_E,telemetry_s(tab_l,"hostEntity.tab.addAndConfigure"))}function tab_m(e){if(internalAPIs_m(runtime_g),!tab_y())throw new Error(`Error code: ${E.NOT_SUPPORTED_ON_PLATFORM}, message: Not supported on platform`);return tab_I(e.threadId),communication_N("hostEntity.tab.getAll",[new tab_u(e)],new tab_p,telemetry_s(tab_l,"hostEntity.tab.getAll"))}function tab_b(e,n){if(internalAPIs_m(runtime_g),!tab_y())throw new Error(`Error code: ${E.NOT_SUPPORTED_ON_PLATFORM}, message: Not supported on platform`);return tab_g(e),tab_I(n.threadId),communication_N("hostEntity.tab.reconfigure",[new tab_c(e),new tab_u(n)],new tab_d,telemetry_s(tab_l,"hostEntity.tab.reconfigure"))}function tab_T(e,n){if(internalAPIs_m(runtime_g),!tab_y())throw new Error(`Error code: ${E.NOT_SUPPORTED_ON_PLATFORM}, message: Not supported on platform`);return tab_g(e),tab_I(n.threadId),communication_N("hostEntity.tab.rename",[new tab_c(e),new tab_u(n)],new tab_d,telemetry_s(tab_l,"hostEntity.tab.rename"))}function tab_w(n,s){if(internalAPIs_m(runtime_g),!tab_y())throw new Error(`Error code: ${E.NOT_SUPPORTED_ON_PLATFORM}, message: Not supported on platform`);return tab_I(s.threadId),tab_g(n),communication_N("hostEntity.tab.remove",[new tab_h(n),new tab_u(s)],new responseHandler_r,telemetry_s(tab_l,"hostEntity.tab.remove"))}function tab_y(){var t;return!!(internalAPIs_m(runtime_g)&&hostEntity_i()&&(null===(t=runtime_g.supports.hostEntity)||void 0===t?void 0:t.tab))}function tab_I(t){if(!t||0==t.length)throw new Error(`Error code: ${E.INVALID_ARGUMENTS}, message: ThreadId cannot be null or empty`)}function tab_g(t){if(!(null==t?void 0:t.internalTabInstanceId)||0===t.internalTabInstanceId.length)throw new Error(`Error code: ${E.INVALID_ARGUMENTS}, message: TabId cannot be null or empty`)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/internal/deepLinkConstants.js
const deepLinkConstants_e="/l/app/",deepLinkConstants_t="/l/meeting/new",deepLinkConstants_s="attendees",deepLinkConstants_a="startTime",deepLinkConstants_c="endTime",deepLinkConstants_n="subject",deepLinkConstants_i="content",deepLinkConstants_l="/l/call/0/0",deepLinkConstants_o="source",deepLinkConstants_m="withVideo",deepLinkConstants_p="/l/chat/0/0",deepLinkConstants_r="users",deepLinkConstants_d="topicName",deepLinkConstants_u="message";

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/internal/deepLinkUtilities.js
function deepLinkUtilities_u($,i,r){if(0===$.length)throw new Error("Must have at least one user when creating a chat deep link");const d=`${deepLinkConstants_r}=`+$.map((n=>encodeURIComponent(n))).join(","),a=void 0===i?"":`&${deepLinkConstants_d}=${encodeURIComponent(i)}`,m=void 0===r?"":`&${deepLinkConstants_u}=${encodeURIComponent(r)}`;return`${v}://${y}${deepLinkConstants_p}?${d}${a}${m}`}function deepLinkUtilities_R(t,i,r){if(0===t.length)throw new Error("Must have at least one target when creating a call deep link");const d=`${deepLinkConstants_r}=`+t.map((n=>encodeURIComponent(n))).join(","),p=void 0===i?"":`&${deepLinkConstants_m}=${encodeURIComponent(i)}`,c=void 0===r?"":`&${deepLinkConstants_o}=${encodeURIComponent(r)}`;return`${v}://${y}${deepLinkConstants_l}?${d}${p}${c}`}function deepLinkUtilities_U(e,t,$,d,p){const c=void 0===e?"":`${deepLinkConstants_s}=`+e.map((n=>encodeURIComponent(n))).join(","),a=void 0===t?"":`&${deepLinkConstants_a}=${encodeURIComponent(t)}`,m=void 0===$?"":`&${deepLinkConstants_c}=${encodeURIComponent($)}`,u=void 0===d?"":`&${deepLinkConstants_n}=${encodeURIComponent(d)}`,R=void 0===p?"":`&${deepLinkConstants_i}=${encodeURIComponent(p)}`;return`${v}://${y}${deepLinkConstants_t}?${c}${a}${m}${u}${R}`}function deepLinkUtilities_h(e){if(!e)throw new Error("App ID must be set when creating an app install dialog deep link");return`${v}://${y}${deepLinkConstants_e}${encodeURIComponent(e)}`}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/call.js
var call_m;function call_c(c){const d=telemetry_s("v2","call.startCall");return new Promise((o=>{var f;if(internalAPIs_m(runtime_g,constants_a.content,constants_a.task),!call_u())throw constants_m;if(!runtime_g.isLegacyTeams)return communication_$(d,"call.startCall",[c],o);o(communication_O(d,"executeDeepLink",deepLinkUtilities_R(c.targets,null===(f=c.requestedModalities)||void 0===f?void 0:f.includes(call_m.Video),c.source)).then((t=>{if(!t)throw new Error(constants_u);return t})))}))}function call_u(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.call)}!function(t){t.Unknown="unknown",t.Audio="audio",t.Video="video",t.VideoBasedScreenSharing="videoBasedScreenSharing",t.Data="data"}(call_m||(call_m={}));

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/meeting/appShareButton.js
function appShareButton_i(i){internalAPIs_m(runtime_g,constants_a.sidePanel),i.contentUrl&&new URL(i.contentUrl),communication_$(telemetry_s("v1","meeting.appShareButton.setOptions"),"meeting.appShareButton.setOptions",[i])}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/meeting/meeting.js
const meeting_u="v1";var meeting_m,meeting_p,meeting_h,meeting_C,meeting_S,meeting_f;function meeting_b(e){if(!e)throw new Error("[get incoming client audio state] Callback cannot be null");internalAPIs_m(runtime_g,constants_a.sidePanel,constants_a.meetingStage),communication_$(telemetry_s(meeting_u,"meeting.getIncomingClientAudioState"),"getIncomingClientAudioState",e)}function meeting_A(e){if(!e)throw new Error("[toggle incoming client audio] Callback cannot be null");internalAPIs_m(runtime_g,constants_a.sidePanel,constants_a.meetingStage),communication_$(telemetry_s(meeting_u,"meeting.toggleIncomingClientAudio"),"toggleIncomingClientAudio",e)}function meeting_w(e){if(!e)throw new Error("[get meeting details] Callback cannot be null");internalAPIs_m(runtime_g,constants_a.sidePanel,constants_a.meetingStage,constants_a.settings,constants_a.content),communication_$(telemetry_s(meeting_u,"meeting.getMeetingDetails"),"meeting.getMeetingDetails",e)}function meeting_v(){var n,i,a;return tslib_es6_n(this,void 0,void 0,(function*(){let e;internalAPIs_m(runtime_g,constants_a.sidePanel,constants_a.meetingStage,constants_a.settings,constants_a.content);try{const n=!0;e=yield communication_P(telemetry_s("v2","meeting.getMeetingDetailsVerbose"),"meeting.getMeetingDetails",n)}catch(e){throw new Error(null===(n=null==e?void 0:e.errorCode)||void 0===n?void 0:n.toString())}if(((null===(i=e.details)||void 0===i?void 0:i.type)==meeting_C.GroupCall||(null===(a=e.details)||void 0===a?void 0:a.type)==meeting_C.OneOnOneCall)&&!e.details.originalCallerInfo)throw new Error(E.NOT_SUPPORTED_ON_PLATFORM.toString());return e}))}function meeting_H(e){if(!e)throw new Error("[get Authentication Token For AnonymousUser] Callback cannot be null");internalAPIs_m(runtime_g,constants_a.sidePanel,constants_a.meetingStage,constants_a.task),communication_$(telemetry_s(meeting_u,"meeting.getAuthenticationTokenForAnonymousUser"),"meeting.getAuthenticationTokenForAnonymousUser",e)}function meeting_k(e){if(!e)throw new Error("[get live stream state] Callback cannot be null");internalAPIs_m(runtime_g,constants_a.sidePanel),communication_$(telemetry_s(meeting_u,"meeting.getLiveStreamState"),"meeting.getLiveStreamState",e)}function meeting_(e,t,i){if(!e)throw new Error("[request start live streaming] Callback cannot be null");internalAPIs_m(runtime_g,constants_a.sidePanel),communication_$(telemetry_s(meeting_u,"meeting.requestStartLiveStreaming"),"meeting.requestStartLiveStreaming",[t,i],e)}function meeting_M(e){if(!e)throw new Error("[request stop live streaming] Callback cannot be null");internalAPIs_m(runtime_g,constants_a.sidePanel),communication_$(telemetry_s(meeting_u,"meeting.requestStopLiveStreaming"),"meeting.requestStopLiveStreaming",e)}function meeting_E(e){if(!e)throw new Error("[register live stream changed handler] Handler cannot be null");internalAPIs_m(runtime_g,constants_a.sidePanel),handlers_p(telemetry_s(meeting_u,"meeting.registerLiveStreamChangedHandler"),"meeting.liveStreamChanged",e)}function meeting_P(e,t,i={sharingProtocol:meeting_S.Collaborative}){if(!e)throw new Error("[share app content to stage] Callback cannot be null");internalAPIs_m(runtime_g,constants_a.sidePanel,constants_a.meetingStage),communication_$(telemetry_s(meeting_u,"meeting.shareAppContentToStage"),"meeting.shareAppContentToStage",[t,i],e)}function meeting_j(e){if(!e)throw new Error("[get app content stage sharing capabilities] Callback cannot be null");internalAPIs_m(runtime_g,constants_a.sidePanel,constants_a.meetingStage),communication_$(telemetry_s(meeting_u,"meeting.getAppContentStageSharingCapabilities"),"meeting.getAppContentStageSharingCapabilities",e)}function meeting_q(e){if(!e)throw new Error("[stop sharing app content to stage] Callback cannot be null");internalAPIs_m(runtime_g,constants_a.sidePanel,constants_a.meetingStage),communication_$(telemetry_s(meeting_u,"meeting.stopSharingAppContentToStage"),"meeting.stopSharingAppContentToStage",e)}function meeting_T(e){if(!e)throw new Error("[get app content stage sharing state] Callback cannot be null");internalAPIs_m(runtime_g,constants_a.sidePanel,constants_a.meetingStage),communication_$(telemetry_s(meeting_u,"meeting.getAppContentStageSharingState"),"meeting.getAppContentStageSharingState",e)}function meeting_D(e){if(!e)throw new Error("[registerSpeakingStateChangeHandler] Handler cannot be null");internalAPIs_m(runtime_g,constants_a.sidePanel,constants_a.meetingStage),handlers_p(telemetry_s(meeting_u,"meeting.registerSpeakingStateChangeHandler"),"meeting.speakingStateChanged",e)}function meeting_y(e){if(!e)throw new Error("[registerRaiseHandStateChangedHandler] Handler cannot be null");internalAPIs_m(runtime_g,constants_a.sidePanel,constants_a.meetingStage),handlers_p(telemetry_s(meeting_u,"meeting.registerRaiseHandStateChangedHandler"),"meeting.raiseHandStateChanged",e)}function meeting_O(e){if(!e)throw new Error("[registerMeetingReactionReceivedHandler] Handler cannot be null");internalAPIs_m(runtime_g,constants_a.sidePanel,constants_a.meetingStage),handlers_p(telemetry_s(meeting_u,"meeting.registerMeetingReactionReceivedHandler"),"meeting.meetingReactionReceived",e)}function meeting_R(e){if(void 0===(null==e?void 0:e.joinWebUrl)||null===(null==e?void 0:e.joinWebUrl))return Promise.reject(new Error("Invalid joinMeetingParams"));internalAPIs_m(runtime_g);const n={joinWebUrl:e.joinWebUrl.href,source:e.source||meeting_f.Other};return communication_P(telemetry_s("v2","meeting.joinMeeting"),"meeting.joinMeeting",n)}function meeting_I(t,s){if(!s)throw new Error("[requestAppAudioHandling] Callback response cannot be null");if(!t.micMuteStateChangedCallback)throw new Error("[requestAppAudioHandling] Callback Mic mute state handler cannot be null");internalAPIs_m(runtime_g,constants_a.sidePanel,constants_a.meetingStage),t.isAppHandlingAudio?function(t,a){const o=(n,o)=>{if(n&&null!=o)throw new Error("[requestAppAudioHandling] Callback response - both parameters cannot be set");if(n)throw new Error(`[requestAppAudioHandling] Callback response - SDK error ${n.errorCode} ${n.message}`);if("boolean"!=typeof o)throw new Error("[requestAppAudioHandling] Callback response - isHostAudioless must be a boolean");const r=n=>tslib_es6_n(this,void 0,void 0,(function*(){try{const e=yield t.micMuteStateChangedCallback(n);meeting_F(e,e.isMicMuted===n.isMicMuted?meeting_m.HostInitiated:meeting_m.AppDeclinedToChange)}catch(e){meeting_F(n,meeting_m.AppFailedToChange)}}));handlers_p(telemetry_s(meeting_u,"meeting.registerMicStateChangeHandler"),"meeting.micStateChanged",r);const g=e=>{var n;null===(n=t.audioDeviceSelectionChangedCallback)||void 0===n||n.call(t,e)};handlers_p(telemetry_s(meeting_u,"meeting.registerAudioDeviceSelectionChangedHandler"),"meeting.audioDeviceSelectionChanged",g),a(o)};communication_$(telemetry_s(meeting_u,"meeting.requestAppAudioHandling"),"meeting.requestAppAudioHandling",[t.isAppHandlingAudio],o)}(t,s):function(e,t){const i=(e,n)=>{if(e&&null!=n)throw new Error("[requestAppAudioHandling] Callback response - both parameters cannot be set");if(e)throw new Error(`[requestAppAudioHandling] Callback response - SDK error ${e.errorCode} ${e.message}`);if("boolean"!=typeof n)throw new Error("[requestAppAudioHandling] Callback response - isHostAudioless must be a boolean");handlers_b("meeting.micStateChanged")&&handlers_g("meeting.micStateChanged"),handlers_b("meeting.audioDeviceSelectionChanged")&&handlers_g("meeting.audioDeviceSelectionChanged"),t(n)};communication_$(telemetry_s(meeting_u,"meeting.requestAppAudioHandling"),"meeting.requestAppAudioHandling",[e.isAppHandlingAudio],i)}(t,s)}function meeting_U(e){meeting_F(e,meeting_m.AppInitiated)}function meeting_F(e,t){internalAPIs_m(runtime_g,constants_a.sidePanel,constants_a.meetingStage),communication_$(telemetry_s(meeting_u,"meeting.setMicStateWithReason"),"meeting.updateMicState",[e,t])}!function(e){e[e.HostInitiated=0]="HostInitiated",e[e.AppInitiated=1]="AppInitiated",e[e.AppDeclinedToChange=2]="AppDeclinedToChange",e[e.AppFailedToChange=3]="AppFailedToChange"}(meeting_m||(meeting_m={})),function(e){e.like="like",e.heart="heart",e.laugh="laugh",e.surprised="surprised",e.applause="applause"}(meeting_p||(meeting_p={})),function(e){e.Unknown="Unknown",e.Adhoc="Adhoc",e.Scheduled="Scheduled",e.Recurring="Recurring",e.Broadcast="Broadcast",e.MeetNow="MeetNow"}(meeting_h||(meeting_h={})),function(e){e.OneOnOneCall="oneOnOneCall",e.GroupCall="groupCall"}(meeting_C||(meeting_C={})),function(e){e.Collaborative="Collaborative",e.ScreenShare="ScreenShare"}(meeting_S||(meeting_S={})),function(e){e.M365CalendarGridContextMenu="m365_calendar_grid_context_menu",e.M365CalendarGridPeek="m365_calendar_grid_peek",e.M365CalendarGridEventCardJoinButton="m365_calendar_grid_event_card_join_button",e.M365CalendarFormRibbonJoinButton="m365_calendar_form_ribbon_join_button",e.M365CalendarFormJoinTeamsMeetingButton="m365_calendar_form_join_teams_meeting_button",e.Other="other"}(meeting_f||(meeting_f={}));

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/monetization.js
function monetization_p(p,a){let c,u,f="";"function"==typeof p?(c=p,u=a,f=telemetry_s("v1","monetization.openPurchaseExperience")):(u=p,f=telemetry_s("v2","monetization.openPurchaseExperience"));return internalAPIs_m(runtime_g,constants_a.content),utils_l((()=>new Promise((t=>{if(!monetization_s())throw constants_m;t(communication_P(f,"monetization.openPurchaseExperience",u))}))),c)}function monetization_s(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.monetization)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/people.js
function people_a(t,e){let o,n;internalAPIs_m(runtime_g,constants_a.content,constants_a.task,constants_a.settings);let p="";return"function"==typeof t?([o,n]=[t,e],p=telemetry_s("v1","people.selectPeople")):(n=t,p=telemetry_s("v2","people.selectPeople")),utils_s(people_c,o,p,n)}function people_c(r,i){return new Promise((s=>{if(!internalAPIs_u(constants_r))throw{errorCode:E.OLD_PLATFORM};if(!mediaUtil_g(i))throw{errorCode:E.INVALID_ARGUMENTS};if(!people_u())throw constants_m;s(communication_P(r,"people.selectPeople",i))}))}function people_u(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.people)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/navigation.js
const navigation_c="v1";function navigation_g(n){pagesHelpers_I(telemetry_s(navigation_c,"navigation.returnFocus"),n)}function navigation_l(t,a){internalAPIs_m(runtime_g);const i=null!=a?a:utils_o();pagesHelpers_v(telemetry_s(navigation_c,"navigation.navigateToTab"),t).then((()=>{i(!0)})).catch((n=>{i(!1,n.message)}))}function navigation_u(t,e){internalAPIs_m(runtime_g,constants_a.content,constants_a.sidePanel,constants_a.settings,constants_a.remove,constants_a.task,constants_a.stage,constants_a.meetingStage);const i=null!=e?e:utils_o();pagesHelpers_P(telemetry_s(navigation_c,"navigation.navigateCrossDomain"),t).then((()=>{i(!0)})).catch((n=>{i(!1,n.message)}))}function navigation_f(t){internalAPIs_m(runtime_g);const e=null!=t?t:utils_o();pagesHelpers_j(telemetry_s(navigation_c,"navigation.navigateBack")).then((()=>{e(!0)})).catch((n=>{e(!1,n.message)}))}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/sharing/history.js
function history_m(){return tslib_es6_n(this,void 0,void 0,(function*(){if(internalAPIs_m(runtime_g,constants_a.sidePanel,constants_a.meetingStage),!history_l())throw constants_m;return yield communication_P(telemetry_s("v2","sharing.history.getContent"),"sharing.history.getContent")}))}function history_l(){var t;return internalAPIs_m(runtime_g)&&void 0!==(null===(t=runtime_g.supports.sharing)||void 0===t?void 0:t.history)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/sharing/sharing.js
const sharing_c={shareWebContent:"sharing.shareWebContent"};function sharing_f(e,s){try{!function(e){if(!(e&&e.content&&e.content.length)){throw{errorCode:E.INVALID_ARGUMENTS,message:"Shared content is missing"}}}(e),function(e){let t;if(e.content.some((e=>!e.type)))throw t={errorCode:E.INVALID_ARGUMENTS,message:"Shared content type cannot be undefined"},t;if(e.content.some((t=>t.type!==e.content[0].type)))throw t={errorCode:E.INVALID_ARGUMENTS,message:"Shared content must be of the same type"},t}(e),function(e){let t;if("URL"!==e.content[0].type)throw t={errorCode:E.INVALID_ARGUMENTS,message:"Content type is unsupported"},t;if(e.content.some((e=>!e.url)))throw t={errorCode:E.INVALID_ARGUMENTS,message:"URLs are required for URL content types"},t}(e)}catch(e){return utils_f((()=>Promise.reject(e)),s)}internalAPIs_m(runtime_g,constants_a.content,constants_a.sidePanel,constants_a.task,constants_a.stage,constants_a.meetingStage);const a=telemetry_s(s?"v1":"v2","sharing.shareWebContent");return utils_f(sharing_p,s,a,e)}function sharing_p(t,n){return new Promise((r=>{if(!sharing_h())throw constants_m;r(communication_P(t,sharing_c.shareWebContent,n))}))}function sharing_h(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.sharing)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/stageView/self.js
function self_s(){return new Promise((s=>{if(internalAPIs_m(runtime_g,constants_a.content),!self_m())throw constants_m;s(communication_P(telemetry_s("v2","stageView.self.close"),"stageView.self.close"))}))}function self_m(){var t;return internalAPIs_m(runtime_g)&&void 0!==(null===(t=runtime_g.supports.stageView)||void 0===t?void 0:t.self)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/stageView/stageView.js
var stageView_a;function stageView_m(p){return new Promise((a=>{if(internalAPIs_m(runtime_g,constants_a.content),!stageView_s())throw constants_m;if(!p)throw new Error("[stageView.open] Stage view params cannot be null");a(communication_P(telemetry_s("v2","stageView.open"),"stageView.open",p))}))}function stageView_s(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.stageView)}!function(t){t.modal="modal",t.popout="popout",t.popoutWithChat="popoutWithChat"}(stageView_a||(stageView_a={}));

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/appEntity.js
function appEntity_o(o,a,m,c){if(internalAPIs_m(runtime_g,constants_a.content),!appEntity_l())throw constants_m;if(!o||0==o.length)throw new Error("[appEntity.selectAppEntity] threadId name cannot be null or empty");if(!c)throw new Error("[appEntity.selectAppEntity] Callback cannot be null");communication_$(telemetry_s("v1","appEntity.selectAppEntity"),"appEntity.selectAppEntity",[o,a,m],c)}function appEntity_l(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.appEntity)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/chat.js
function chat_a(e){return chat_m(telemetry_s("v2","chat.openChat"),e)}function chat_m(r,a){return new Promise((m=>{if(internalAPIs_m(runtime_g,constants_a.content,constants_a.task),!chat_u())throw constants_m;if(runtime_g.isLegacyTeams)m(communication_R(r,"executeDeepLink",deepLinkUtilities_u([a.user],void 0,a.message)));else{m(communication_R(r,"chat.openChat",{members:[a.user],message:a.message}))}}))}function chat_c(a){const c=telemetry_s("v2","chat.openGroupChat");return new Promise((r=>{if(a.users.length<1)throw Error("OpenGroupChat Failed: No users specified");if(1===a.users.length){const e={user:a.users[0],message:a.message};r(chat_m(c,e))}else{if(internalAPIs_m(runtime_g,constants_a.content,constants_a.task),!chat_u())throw constants_m;if(runtime_g.isLegacyTeams)r(communication_R(c,"executeDeepLink",deepLinkUtilities_u(a.users,a.topic,a.message)));else{r(communication_R(c,"chat.openChat",{members:a.users,message:a.message,topic:a.topic}))}}}))}function chat_u(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.chat)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/externalAppAuthentication.js
const externalAppAuthentication_l="v2";class externalAppAuthentication_p{constructor(e){this.invokeRequest=e}serialize(){return this.invokeRequest}}function externalAppAuthentication_f(e){const t=e;return t.responseType===externalAppAuthentication_R.ActionExecuteInvokeResponse&&void 0!==t.value&&void 0!==t.statusCode&&void 0!==t.type}const externalAppAuthentication_m="Action.Execute";var externalAppAuthentication_d,externalAppAuthentication_R,externalAppAuthentication_A;!function(e){e.ActionExecuteInvokeRequest="ActionExecuteInvokeRequest",e.QueryMessageExtensionRequest="QueryMessageExtensionRequest"}(externalAppAuthentication_d||(externalAppAuthentication_d={})),function(e){e.ActionExecuteInvokeResponse="ActionExecuteInvokeResponse",e.QueryMessageExtensionResponse="QueryMessageExtensionResponse"}(externalAppAuthentication_R||(externalAppAuthentication_R={}));class externalAppAuthentication_x extends responseHandler_e{validate(e){return externalAppAuthentication_f(e)}deserialize(e){return e}}function externalAppAuthentication_w(e){if("object"!=typeof e||null===e)return!1;const t=e;return Object.values(externalAppAuthentication_A).includes(t.errorCode)&&(void 0===t.message||"string"==typeof t.message)}function externalAppAuthentication_E(e){e.requestType===externalAppAuthentication_d.ActionExecuteInvokeRequest?externalAppAuthentication_v(e):e.requestType===externalAppAuthentication_d.QueryMessageExtensionRequest&&function(e){if(e.commandId.length>64)throw new Error("originalRequestInfo.commandId exceeds the maximum size of 64 characters");if(e.parameters.length>5)throw new Error("originalRequestInfo.parameters exceeds the maximum size of 5");for(const t of e.parameters){if(t.name.length>64)throw new Error("originalRequestInfo.parameters.name exceeds the maximum size of 64 characters");if(t.value.length>512)throw new Error("originalRequestInfo.parameters.value exceeds the maximum size of 512 characters")}}(e)}function externalAppAuthentication_v(e){if(e.type!==externalAppAuthentication_m){throw{errorCode:externalAppAuthentication_A.INTERNAL_ERROR,message:`Invalid action type ${e.type}. Action type must be "${externalAppAuthentication_m}"`}}if(!utils_S(e.data)){throw{errorCode:externalAppAuthentication_A.INTERNAL_ERROR,message:`Invalid data type ${typeof e.data}. Data must be a primitive or a plain object.`}}}function externalAppAuthentication_g(n,r,o){if(internalAPIs_m(runtime_g,constants_a.content),!externalAppAuthentication_j())throw constants_m;const s=new appId_i(n);return externalAppAuthentication_E(o),communication_S(telemetry_s(externalAppAuthentication_l,"externalAppAuthentication.authenticateAndResendRequest"),"externalAppAuthentication.authenticateAndResendRequest",[s.toString(),o,r.url.href,r.width,r.height,r.isExternal]).then((([e,t])=>{if(e&&null!=t.responseType)return t;throw t}))}function externalAppAuthentication_I(n,r){if(internalAPIs_m(runtime_g,constants_a.content),!externalAppAuthentication_j())throw constants_m;const o=new appId_i(n);return communication_S(telemetry_s(externalAppAuthentication_l,"externalAppAuthentication.authenticateWithSSO"),"externalAppAuthentication.authenticateWithSSO",[o.toString(),r.claims,r.silent]).then((([e,t])=>{if(!e)throw t}))}function externalAppAuthentication_y(n,r,o){if(internalAPIs_m(runtime_g,constants_a.content),!externalAppAuthentication_j())throw constants_m;const s=new appId_i(n);return externalAppAuthentication_E(o),communication_S(telemetry_s(externalAppAuthentication_l,"externalAppAuthentication.authenticateWithSSOAndResendRequest"),"externalAppAuthentication.authenticateWithSSOAndResendRequest",[s.toString(),o,r.claims,r.silent]).then((([e,t])=>{if(e&&null!=t.responseType)return t;throw t}))}function externalAppAuthentication_q(n,r,s){if(internalAPIs_m(runtime_g,constants_a.content),!externalAppAuthentication_j())throw constants_m;return utils_y(n,new Error("titleId is Invalid.")),utils_y(r,new Error("oauthConfigId is Invalid.")),communication_S(telemetry_s(externalAppAuthentication_l,"externalAppAuthentication.authenticateWithOauth2"),"externalAppAuthentication.authenticateWithOauth2",[n,r,s.width,s.height,s.isExternal]).then((([e,t])=>{if(!e)throw t}))}function externalAppAuthentication_S(n,r,h){if(internalAPIs_m(runtime_g,constants_a.content),!externalAppAuthentication_j())throw constants_m;return utils_y(n,new Error("titleId is Invalid.")),r&&utils_j(r),communication_S(telemetry_s(externalAppAuthentication_l,"externalAppAuthentication.authenticateWithPowerPlatformConnectorPlugins"),"externalAppAuthentication.authenticateWithPowerPlatformConnectorPlugins",[n,null==r?void 0:r.toString(),null==h?void 0:h.width,null==h?void 0:h.height,null==h?void 0:h.isExternal]).then((([e,t])=>{if(!e)throw t}))}function externalAppAuthentication_j(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.externalAppAuthentication)}!function(e){e.INTERNAL_ERROR="INTERNAL_ERROR"}(externalAppAuthentication_A||(externalAppAuthentication_A={}));

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/externalAppCardActions.js
var externalAppCardActions_c,externalAppCardActions_s;function externalAppCardActions_a(c,s){if(internalAPIs_m(runtime_g,constants_a.content),!externalAppCardActions_A())throw constants_m;const a=new appId_i(c);return communication_S(telemetry_s("v2","externalAppCardActions.processActionSubmit"),"externalAppCardActions.processActionSubmit",[a.toString(),s]).then((([n,t])=>{if(!n)throw t}))}function externalAppCardActions_l(c,s,a){if(internalAPIs_m(runtime_g,constants_a.content),!externalAppCardActions_A())throw constants_m;const l=new appId_i(c);return communication_S(telemetry_s("v2","externalAppCardActions.processActionOpenUrl"),"externalAppCardActions.processActionOpenUrl",[l.toString(),s.href,a]).then((([n,t])=>{if(n)throw n;return t}))}function externalAppCardActions_A(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.externalAppCardActions)}!function(n){n.DeepLinkDialog="DeepLinkDialog",n.DeepLinkOther="DeepLinkOther",n.DeepLinkStageView="DeepLinkStageView",n.GenericUrl="GenericUrl"}(externalAppCardActions_c||(externalAppCardActions_c={})),function(n){n.INTERNAL_ERROR="INTERNAL_ERROR",n.INVALID_LINK="INVALID_LINK",n.NOT_SUPPORTED="NOT_SUPPORTED"}(externalAppCardActions_s||(externalAppCardActions_s={}));

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/clipboard.js
function clipboard_c(e){return tslib_es6_n(this,void 0,void 0,(function*(){if(internalAPIs_m(runtime_g,constants_a.content,constants_a.meetingStage,constants_a.task,constants_a.settings,constants_a.stage,constants_a.sidePanel),!clipboard_u())throw constants_m;if(!e.type||!Object.values(_).includes(e.type))throw new Error(`Blob type ${e.type} is not supported. Supported blob types are ${Object.values(_)}`);const t=yield utils_b(e),s={mimeType:e.type,content:t};return communication_P(telemetry_s("v2","clipboard.write"),"clipboard.writeToClipboard",s)}))}function clipboard_d(){return tslib_es6_n(this,void 0,void 0,(function*(){internalAPIs_m(runtime_g,constants_a.content,constants_a.meetingStage,constants_a.task,constants_a.settings,constants_a.stage,constants_a.sidePanel);const t=telemetry_s("v2","clipboard.read");if(!clipboard_u())throw constants_m;const e=yield communication_P(t,"clipboard.readFromClipboard");if("string"==typeof e){const t=JSON.parse(e);return utils_h(t.mimeType,t.content)}return e}))}function clipboard_u(){return globalVars_e.isFramelessWindow?!(!internalAPIs_m(runtime_g)||!runtime_g.supports.clipboard):!!(internalAPIs_m(runtime_g)&&navigator&&navigator.clipboard&&runtime_g.supports.clipboard)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/teams/fullTrust/fullTrust.js
function fullTrust_m(e){return new Promise((m=>{if(internalAPIs_m(runtime_g),!fullTrust_s())throw constants_m;m(communication_O(telemetry_s("v1","teams.fullTrust.getConfigSetting"),"getConfigSetting",e))}))}function fullTrust_s(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.teams)&&!!runtime_g.supports.teams.fullTrust}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/teams/teams.js
var teams_i;function teams_m(l,i){if(internalAPIs_m(runtime_g,constants_a.content),!teams_f())throw constants_m;if(!l)throw new Error("[teams.getTeamChannels] groupId cannot be null or empty");if(!i)throw new Error("[teams.getTeamChannels] Callback cannot be null");communication_$(telemetry_s("v1","teams.getTeamChannels"),"teams.getTeamChannels",[l],i)}function teams_s(n,l){if(internalAPIs_m(runtime_g),!teams_f())throw constants_m;if(!n)throw new Error("[teams.refreshSiteUrl] threadId cannot be null or empty");if(!l)throw new Error("[teams.refreshSiteUrl] Callback cannot be null");communication_$(telemetry_s("v1","teams.refreshSiteUrl"),"teams.refreshSiteUrl",[n],l)}function teams_f(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.teams)}!function(r){r[r.Regular=0]="Regular",r[r.Private=1]="Private",r[r.Shared=2]="Shared"}(teams_i||(teams_i={}));

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/externalAppAuthenticationForCEA.js
const externalAppAuthenticationForCEA_m="v2";function externalAppAuthenticationForCEA_d(e,i,a){return tslib_es6_n(this,void 0,void 0,(function*(){if(internalAPIs_m(runtime_g,constants_a.content),!externalAppAuthenticationForCEA_v())throw constants_m;return externalAppAuthenticationForCEA_w(e,i),communication_A("externalAppAuthenticationForCEA.authenticateWithSSO",[e,i,a.authId,a.connectionName,a.claims,a.silent],telemetry_s(externalAppAuthenticationForCEA_m,"externalAppAuthenticationForCEA.authenticateWithSSO"),externalAppAuthentication_w)}))}function externalAppAuthenticationForCEA_f(e,i,a){return tslib_es6_n(this,void 0,void 0,(function*(){if(internalAPIs_m(runtime_g,constants_a.content),!externalAppAuthenticationForCEA_v())throw constants_m;return externalAppAuthenticationForCEA_w(e,i),communication_A("externalAppAuthenticationForCEA.authenticateWithOauth",[e,i,a.url.href,a.width,a.height,a.isExternal],telemetry_s(externalAppAuthenticationForCEA_m,"externalAppAuthenticationForCEA.authenticateWithOauth"),externalAppAuthentication_w)}))}function externalAppAuthenticationForCEA_x(n,i,a,d){return tslib_es6_n(this,void 0,void 0,(function*(){if(internalAPIs_m(runtime_g,constants_a.content),!externalAppAuthenticationForCEA_v())throw constants_m;return externalAppAuthenticationForCEA_w(n,i),externalAppAuthentication_v(d),communication_N("externalAppAuthenticationForCEA.authenticateAndResendRequest",[n,i,new externalAppAuthentication_p(d),a.url.href,a.width,a.height,a.isExternal],new externalAppAuthentication_x,telemetry_s(externalAppAuthenticationForCEA_m,"externalAppAuthenticationForCEA.authenticateAndResendRequest"),externalAppAuthentication_w)}))}function externalAppAuthenticationForCEA_E(n,i,a,d){return tslib_es6_n(this,void 0,void 0,(function*(){if(internalAPIs_m(runtime_g,constants_a.content),!externalAppAuthenticationForCEA_v())throw constants_m;return externalAppAuthenticationForCEA_w(n,i),externalAppAuthentication_v(d),communication_N("externalAppAuthenticationForCEA.authenticateWithSSOAndResendRequest",[n,i,new externalAppAuthentication_p(d),a.authId,a.connectionName,a.claims,a.silent],new externalAppAuthentication_x,telemetry_s(externalAppAuthenticationForCEA_m,"externalAppAuthenticationForCEA.authenticateWithSSOAndResendRequest"),externalAppAuthentication_w)}))}function externalAppAuthenticationForCEA_v(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.externalAppAuthenticationForCEA)}function externalAppAuthenticationForCEA_w(t,n){utils_y(n,new Error("conversation id is not valid.")),idValidation_l(t)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/externalAppCardActionsForCEA.js
function externalAppCardActionsForCEA_l(r,l,m){return tslib_es6_n(this,void 0,void 0,(function*(){if(internalAPIs_m(runtime_g,constants_a.content),!externalAppCardActionsForCEA_A())throw constants_m;externalAppAuthenticationForCEA_w(r,l);const[t,u]=yield communication_S(telemetry_s("v2","externalAppCardActionsForCEA.processActionOpenUrl"),"externalAppCardActionsForCEA.processActionOpenUrl",[r.toString(),l,m.href]);if(t)throw t;return u}))}function externalAppCardActionsForCEA_m(o,l,m){return tslib_es6_n(this,void 0,void 0,(function*(){if(internalAPIs_m(runtime_g,constants_a.content),!externalAppCardActionsForCEA_A())throw constants_m;externalAppAuthenticationForCEA_w(o,l);const t=yield communication_O(telemetry_s("v2","externalAppCardActionsForCEA.processActionSubmit"),"externalAppCardActionsForCEA.processActionSubmit",o.toString(),l,m);if(t)throw t}))}function externalAppCardActionsForCEA_A(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.externalAppCardActionsForCEA)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/search.js
const search_h="v2",search_m="search.queryChange",search_u="search.queryClose",search_l="search.queryExecute";function search_f(r,e,t){if(internalAPIs_m(runtime_g,constants_a.content),!search_d())throw constants_m;handlers_p(telemetry_s(search_h,"search.registerOnClosedHandler"),search_u,r),handlers_p(telemetry_s(search_h,"search.registerOnExecutedHandler"),search_l,e),t&&handlers_p(telemetry_s(search_h,"search.registerOnChangeHandler"),search_m,t)}function search_p(){if(internalAPIs_m(runtime_g,constants_a.content),!search_d())throw constants_m;communication_$(telemetry_s(search_h,"search.unregisterHandlers"),"search.unregister"),handlers_g(search_m),handlers_g(search_u),handlers_g(search_l)}function search_d(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.search)}function search_g(){return new Promise((r=>{if(internalAPIs_m(runtime_g,constants_a.content),!search_d())throw new Error("Not supported");r(communication_R(telemetry_s(search_h,"search.closeSearch"),"search.closeSearch"))}))}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/nestedAppAuth.js
const nestedAppAuth_u="v2",nestedAppAuth_l={validate:n=>Array.isArray(n)||"object"==typeof n,deserialize:n=>n};var nestedAppAuth_d;function nestedAppAuth_c(){var n;return null!==(n=internalAPIs_m(runtime_g)&&(runtime_g.isNAAChannelRecommended||!(!internalAPIs_m(runtime_g)||globalVars_e.hostClientType!==constants_o.android&&globalVars_e.hostClientType!==constants_o.ios&&globalVars_e.hostClientType!==constants_o.ipados&&globalVars_e.hostClientType!==constants_o.visionOS||!runtime_g.isLegacyTeams||!runtime_g.supports.nestedAppAuth)))&&void 0!==n&&n}function nestedAppAuth_m(){return internalAPIs_m(runtime_g),communication_I.parentOrigin}function nestedAppAuth_h(){var n;return null!==(n=internalAPIs_m(runtime_g)&&runtime_g.canParentManageNAATrustedOrigins)&&void 0!==n&&n}function nestedAppAuth_f(){var n;return null!==(n=internalAPIs_m(runtime_g)&&runtime_g.isDeeplyNestedAuthSupported)&&void 0!==n&&n}function nestedAppAuth_A(r){return tslib_es6_n(this,void 0,void 0,(function*(){if(!nestedAppAuth_h())throw constants_m;const n=r.map(nestedAppAuth_g);return nestedAppAuth_y(nestedAppAuth_d.ADD,n)}))}function nestedAppAuth_v(r){return tslib_es6_n(this,void 0,void 0,(function*(){if(!nestedAppAuth_h())throw constants_m;const n=r.map(nestedAppAuth_g);return nestedAppAuth_y(nestedAppAuth_d.DELETE,n)}))}function nestedAppAuth_y(r,i){return tslib_es6_n(this,void 0,void 0,(function*(){if(window.parent!==window.top)throw new Error("This API is only available in the top-level parent.");if(!Array.isArray(i)||0===i.length)throw new Error(`The '${i}' parameter is required and must be a non-empty array.`);const n=[new nestedAppAuth_w(r,i)];return communication_N("nestedAppAuth.manageNAATrustedOrigins",n,nestedAppAuth_l,telemetry_s(nestedAppAuth_u,"nestedAppAuth.manageNAATrustedOrigins"))}))}function nestedAppAuth_g(n){try{return new URL(n).origin.toLowerCase()}catch(r){throw new Error(`Invalid origin provided: ${n}`)}}!function(n){n.ADD="ADD",n.DELETE="DELETE"}(nestedAppAuth_d||(nestedAppAuth_d={}));class nestedAppAuth_w{constructor(n,r){this.action=n,this.appOrigins=r}serialize(){return{action:this.action,appOrigins:this.appOrigins}}}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/constants.js
var constants_R;!function(R){R.INTERNAL_ERROR="INTERNAL_ERROR"}(constants_R||(constants_R={}));

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/externalAppErrorHandling.js
function externalAppErrorHandling_t(t){if("object"!=typeof t||null===t)return!1;const o=t;return Object.values(constants_R).includes(o.errorCode)&&(void 0===o.message||"string"==typeof o.message)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/externalAppCardActionsForDA.js
function externalAppCardActionsForDA_m(m,f,d){return tslib_es6_n(this,void 0,void 0,(function*(){if(internalAPIs_m(runtime_g,constants_a.content),!externalAppCardActionsForDA_u())throw constants_m;return function(r,t){idValidation_l(r),uuidObject_r(t)}(m,d),communication_A("externalAppCardActionsForDA.processActionOpenUrlDialog",[m,new externalAppCardActionsForDA_a(f),d],telemetry_s("v2","externalAppCardActionsForDA.processActionOpenUrlDialog"),externalAppErrorHandling_t)}))}function externalAppCardActionsForDA_u(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.externalAppCardActionsForDA)}class externalAppCardActionsForDA_a{constructor(r){this.info=r}serialize(){const{url:r,title:t,size:i}=this.info;return{url:r.href,title:t,size:i}}}

;// CONCATENATED MODULE: ./src/theme.ts
var theme_awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};

let themeChangeReceived = false;
let clientTheme;
let browserTheme = "default";
let themeOverride;
function applyTheme(theme) {
    clientTheme =
        theme === "dark" || theme === "contrast" ? theme : "default";
    renderTheme();
}
function renderTheme() {
    var _a;
    document.documentElement.dataset.theme = (_a = themeOverride !== null && themeOverride !== void 0 ? themeOverride : clientTheme) !== null && _a !== void 0 ? _a : browserTheme;
}
function initializeThemeSelector() {
    const darkMode = window.matchMedia("(prefers-color-scheme: dark)");
    const forcedColors = window.matchMedia("(forced-colors: active)");
    const updateBrowserTheme = () => {
        browserTheme = forcedColors.matches ? "contrast" : darkMode.matches ? "dark" : "default";
        renderTheme();
    };
    darkMode.addEventListener("change", updateBrowserTheme);
    forcedColors.addEventListener("change", updateBrowserTheme);
    updateBrowserTheme();
    const selector = document.getElementById("themeSelect");
    if (!(selector instanceof HTMLSelectElement)) {
        return;
    }
    selector.addEventListener("change", () => {
        const value = selector.value;
        if (value === "teams") {
            themeOverride = undefined;
        }
        else if (value === "default" || value === "dark" || value === "contrast") {
            themeOverride = value;
        }
        else {
            console.error("Unsupported theme selection:", value);
            return;
        }
        renderTheme();
    });
}
function registerThemeChangeHandler(handler) {
    app_H((theme) => {
        themeChangeReceived = true;
        applyTheme(theme);
        handler === null || handler === void 0 ? void 0 : handler(theme);
    });
}
function initializeTheme() {
    return theme_awaiter(this, void 0, void 0, function* () {
        registerThemeChangeHandler();
        const context = yield app_D();
        if (!themeChangeReceived) {
            applyTheme(context.app.theme);
        }
    });
}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/interfaces.js
var interfaces_e,interfaces_t,private_interfaces_i;!function(e){e.fileDownloadStart="fileDownloadStart",e.fileDownloadComplete="fileDownloadComplete"}(interfaces_e||(interfaces_e={})),function(e){e.view="view",e.edit="edit",e.editNew="editNew"}(interfaces_t||(interfaces_t={})),function(e){e.fileOpenPreference="fileOpenPreference",e.theme="theme"}(private_interfaces_i||(private_interfaces_i={}));

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/logs.js
function logs_l(l){if(!typeCheckUtilities_n(l)&&internalAPIs_m(runtime_g),!typeCheckUtilities_n(l)&&!logs_p())throw constants_m;l?handlers_p(telemetry_s("v1","log.request"),"log.request",(()=>{const t=l();communication_$(telemetry_s("v1","log.receive"),"log.receive",[t])})):handlers_g("log.request")}function logs_p(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.logs)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/copilot/customTelemetry.js
const customTelemetry_s=telemetry_u("copilot");function customTelemetry_l(){var t;return internalAPIs_m(runtime_g)&&!!(null===(t=runtime_g.supports.copilot)||void 0===t?void 0:t.customTelemetry)}function customTelemetry_p(r,l){var p;return void 0===l&&(l=null!==(p=utils_O())&&void 0!==p?p:Date.now()),tslib_es6_n(this,void 0,void 0,(function*(){return internalAPIs_m(runtime_g),customTelemetry_s("Sending custom telemetry data to host for stage: %s to record timestamp: %s",r,l),communication_A("copilot.customTelemetry.sendCustomTelemetryData",[r.toString(),l],telemetry_s("v2","copilot.customTelemetry.sendCustomTelemetryData"))}))}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/copilot/eligibility.js
const eligibility_a=telemetry_u("copilot");function eligibility_p(){var i,o;return internalAPIs_m(runtime_g)&&(!!(null===(i=runtime_g.hostVersionsInfo)||void 0===i?void 0:i.appEligibilityInformation)||!!(null===(o=runtime_g.supports.copilot)||void 0===o?void 0:o.eligibility))}function eligibility_u(){var r,u;return tslib_es6_n(this,void 0,void 0,(function*(){if(internalAPIs_m(runtime_g),!eligibility_p())throw new Error(`Error code: ${constants_m.errorCode}, message: Not supported on platform`);if(null===(r=runtime_g.hostVersionsInfo)||void 0===r?void 0:r.appEligibilityInformation)return eligibility_a("Eligibility information is already available on runtime."),runtime_g.hostVersionsInfo.appEligibilityInformation;eligibility_a("Eligibility information is not available on runtime. Requesting from host.");const i=yield communication_O(telemetry_s("v2","copilot.eligibility.getEligibilityInfo"),"copilot.eligibility.getEligibilityInfo");if(interfaces_i(i))throw new Error(`Error code: ${i.errorCode}, message: ${null!==(u=i.message)&&void 0!==u?u:"Failed to get eligibility information from the host."}`);if(!function(i){if(void 0===i.ageGroup||void 0===i.cohort||void 0===i.userClassification||void 0===i.isCopilotEligible||void 0===i.isCopilotEnabledRegion||void 0===i.isOptedOutByAdmin||i.featureSet&&(void 0===i.featureSet.serverFeatures||void 0===i.featureSet.uxFeatures))return!1;return!0}(i))throw new Error("Error deserializing eligibility information");return i}))}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/copilot/copilot.js


;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/externalAppCommands.js
function externalAppCommands_s(s,c,u){return tslib_es6_n(this,void 0,void 0,(function*(){if(internalAPIs_m(runtime_g,constants_a.content),!externalAppCommands_l())throw constants_m;const t=new appId_i(s),[a,d]=yield communication_S(telemetry_s("v2","externalAppCommands.processActionCommand"),"externalAppCommands.processActionCommand",[t.toString(),c,u]);if(a)throw a;return d}))}function externalAppCommands_l(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.externalAppCommands)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/files.js
const files_d="v1";var files_a,files_s,files_c,files_f,files_u,files_g;function files_S(o,n){if(internalAPIs_m(runtime_g,constants_a.content),!o||0===o.length)throw new Error("[files.getCloudStorageFolders] channelId name cannot be null or empty");if(!n)throw new Error("[files.getCloudStorageFolders] Callback cannot be null");communication_$(telemetry_s(files_d,"files.getCloudStorageFolders"),"files.getCloudStorageFolders",[o],n)}function files_C(o,n){if(internalAPIs_m(runtime_g,constants_a.content),!o||0===o.length)throw new Error("[files.addCloudStorageFolder] channelId name cannot be null or empty");if(!n)throw new Error("[files.addCloudStorageFolder] Callback cannot be null");communication_$(telemetry_s(files_d,"files.addCloudStorageFolder"),"files.addCloudStorageFolder",[o],n)}function files_w(o,n,a){if(internalAPIs_m(runtime_g,constants_a.content),!o)throw new Error("[files.deleteCloudStorageFolder] channelId name cannot be null or empty");if(!n)throw new Error("[files.deleteCloudStorageFolder] folderToDelete cannot be null or empty");if(!a)throw new Error("[files.deleteCloudStorageFolder] Callback cannot be null");communication_$(telemetry_s(files_d,"files.deleteCloudStorageFolder"),"files.deleteCloudStorageFolder",[o,n],a)}function files_v(o,n,a){if(internalAPIs_m(runtime_g,constants_a.content),!o||!n)throw new Error("[files.getCloudStorageFolderContents] folder/providerCode name cannot be null or empty");if(!a)throw new Error("[files.getCloudStorageFolderContents] Callback cannot be null");if("isSubdirectory"in o&&!o.isSubdirectory)throw new Error("[files.getCloudStorageFolderContents] provided folder is not a subDirectory");communication_$(telemetry_s(files_d,"files.getCloudStorageFolderContents"),"files.getCloudStorageFolderContents",[o,n],a)}function files_F(o,n,a){if(internalAPIs_m(runtime_g,constants_a.content),!o||!n)throw new Error("[files.openCloudStorageFile] file/providerCode cannot be null or empty");if(o.isSubdirectory)throw new Error("[files.openCloudStorageFile] provided file is a subDirectory");communication_$(telemetry_s(files_d,"files.openCloudStorageFile"),"files.openCloudStorageFile",[o,n,a])}function files_h(o=!1,n){if(internalAPIs_m(runtime_g,constants_a.content),!n)throw new Error("[files.getExternalProviders] Callback cannot be null");communication_$(telemetry_s(files_d,"files.getExternalProviders"),"files.getExternalProviders",[o],n)}function files_p(o,n,a,s,c=!1,f){if(internalAPIs_m(runtime_g,constants_a.content),!o||0===o.length)throw new Error("[files.copyMoveFiles] selectedFiles cannot be null or empty");if(!n)throw new Error("[files.copyMoveFiles] providerCode cannot be null or empty");if(!a)throw new Error("[files.copyMoveFiles] destinationFolder cannot be null or empty");if(!s)throw new Error("[files.copyMoveFiles] destinationProviderCode cannot be null or empty");if(!f)throw new Error("[files.copyMoveFiles] callback cannot be null");communication_$(telemetry_s(files_d,"files.copyMoveFiles"),"files.copyMoveFiles",[o,n,a,s,c],f)}function files_m(o){if(internalAPIs_m(runtime_g,constants_a.content),!o)throw new Error("[files.getFileDownloads] Callback cannot be null");communication_$(telemetry_s(files_d,"files.getFileDownloads"),"files.getFileDownloads",[],o)}function files_b(o=void 0,n){if(internalAPIs_m(runtime_g,constants_a.content),!n)throw new Error("[files.openDownloadFolder] Callback cannot be null");communication_$(telemetry_s(files_d,"files.openDownloadFolder"),"files.openDownloadFolder",[o],n)}function files_E(o){if(internalAPIs_m(runtime_g,constants_a.content),!o)throw files_G(E.INVALID_ARGUMENTS,"[files.addCloudStorageProvider] callback cannot be null");communication_$(telemetry_s(files_d,"files.addCloudStorageProvider"),"files.addCloudStorageProvider",[],o)}function files_P(o,a){if(internalAPIs_m(runtime_g,constants_a.content),!a)throw files_G(E.INVALID_ARGUMENTS,"[files.removeCloudStorageProvider] callback cannot be null");if(!o||!o.content)throw files_G(E.INVALID_ARGUMENTS,"[files.removeCloudStorageProvider] 3P cloud storage provider request content is missing");communication_$(telemetry_s(files_d,"files.removeCloudStorageProvider"),"files.removeCloudStorageProvider",[o],a)}function files_D(o,a){if(internalAPIs_m(runtime_g,constants_a.content),!a)throw files_G(E.INVALID_ARGUMENTS,"[files.addCloudStorageProviderFile] callback cannot be null");if(!o||!o.content)throw files_G(E.INVALID_ARGUMENTS,"[files.addCloudStorageProviderFile] 3P cloud storage provider request content is missing");communication_$(telemetry_s(files_d,"files.addCloudStorageProviderFile"),"files.addCloudStorageProviderFile",[o],a)}function files_I(o,a){if(internalAPIs_m(runtime_g,constants_a.content),!a)throw files_G(E.INVALID_ARGUMENTS,"[files.renameCloudStorageProviderFile] callback cannot be null");if(!o||!o.content)throw files_G(E.INVALID_ARGUMENTS,"[files.renameCloudStorageProviderFile] 3P cloud storage provider request content is missing");communication_$(telemetry_s(files_d,"files.renameCloudStorageProviderFile"),"files.renameCloudStorageProviderFile",[o],a)}function files_A(o,a){if(internalAPIs_m(runtime_g,constants_a.content),!a)throw files_G(E.INVALID_ARGUMENTS,"[files.deleteCloudStorageProviderFile] callback cannot be null");if(!(o&&o.content&&o.content.itemList&&o.content.itemList.length>0))throw files_G(E.INVALID_ARGUMENTS,"[files.deleteCloudStorageProviderFile] 3P cloud storage provider request content details are missing");communication_$(telemetry_s(files_d,"files.deleteCloudStorageProviderFile"),"files.deleteCloudStorageProviderFile",[o],a)}function files_N(o,a){if(internalAPIs_m(runtime_g,constants_a.content),!a)throw files_G(E.INVALID_ARGUMENTS,"[files.downloadCloudStorageProviderFile] callback cannot be null");if(!(o&&o.content&&o.content.itemList&&o.content.itemList.length>0))throw files_G(E.INVALID_ARGUMENTS,"[files.downloadCloudStorageProviderFile] 3P cloud storage provider request content details are missing");communication_$(telemetry_s(files_d,"files.downloadCloudStorageProviderFile"),"files.downloadCloudStorageProviderFile",[o],a)}function files_y(o,a){if(internalAPIs_m(runtime_g,constants_a.content),!a)throw files_G(E.INVALID_ARGUMENTS,"[files.uploadCloudStorageProviderFile] callback cannot be null");if(!(o&&o.content&&o.content.itemList&&o.content.itemList.length>0))throw files_G(E.INVALID_ARGUMENTS,"[files.uploadCloudStorageProviderFile] 3P cloud storage provider request content details are missing");if(!o.content.destinationFolder)throw files_G(E.INVALID_ARGUMENTS,"[files.uploadCloudStorageProviderFile] Invalid destination folder details");communication_$(telemetry_s(files_d,"files.uploadCloudStorageProviderFile"),"files.uploadCloudStorageProviderFile",[o],a)}function files_L(e){if(internalAPIs_m(runtime_g),!e)throw new Error("[registerCloudStorageProviderListChangeHandler] Handler cannot be null");handlers_p(telemetry_s(files_d,"files.registerCloudStorageProviderListChangeHandler"),"files.cloudStorageProviderListChange",e)}function files_M(e){if(internalAPIs_m(runtime_g),!e)throw new Error("[registerCloudStorageProviderContentChangeHandler] Handler cannot be null");handlers_p(telemetry_s(files_d,"files.registerCloudStorageProviderContentChangeHandler"),"files.cloudStorageProviderContentChange",e)}function files_G(e,o){return{errorCode:e,message:o}}!function(e){e.Dropbox="DROPBOX",e.Box="BOX",e.Sharefile="SHAREFILE",e.GoogleDrive="GOOGLEDRIVE",e.Egnyte="EGNYTE",e.SharePoint="SharePoint"}(files_a||(files_a={})),function(e){e[e.Sharepoint=0]="Sharepoint",e[e.WopiIntegration=1]="WopiIntegration",e[e.Google=2]="Google",e[e.OneDrive=3]="OneDrive",e[e.Recent=4]="Recent",e[e.Aggregate=5]="Aggregate",e[e.FileSystem=6]="FileSystem",e[e.Search=7]="Search",e[e.AllFiles=8]="AllFiles",e[e.SharedWithMe=9]="SharedWithMe"}(files_s||(files_s={})),function(e){e.ClassMaterials="classMaterials"}(files_c||(files_c={})),function(e){e.Readonly="readonly"}(files_f||(files_f={})),function(e){e.Downloaded="Downloaded",e.Downloading="Downloading",e.Failed="Failed"}(files_u||(files_u={})),function(e){e.Download="DOWNLOAD",e.Upload="UPLOAD",e.Delete="DELETE"}(files_g||(files_g={}));

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/meetingRoom.js
const meetingRoom_m="v1";function meetingRoom_a(){return new Promise((o=>{if(internalAPIs_m(runtime_g),!meetingRoom_l())throw constants_m;o(communication_P(telemetry_s(meetingRoom_m,"meetingRoom.getPairedMeetingRoomInfo"),"meetingRoom.getPairedMeetingRoomInfo"))}))}function meetingRoom_g(o){return new Promise((a=>{if(!o||0==o.length)throw new Error("[meetingRoom.sendCommandToPairedMeetingRoom] Command name cannot be null or empty");if(internalAPIs_m(runtime_g),!meetingRoom_l())throw constants_m;a(communication_P(telemetry_s(meetingRoom_m,"meetingRoom.sendCommandToPairedMeetingRoom"),"meetingRoom.sendCommandToPairedMeetingRoom",o))}))}function meetingRoom_s(e){if(!e)throw new Error("[meetingRoom.registerMeetingRoomCapabilitiesUpdateHandler] Handler cannot be null");if(internalAPIs_m(runtime_g),!meetingRoom_l())throw constants_m;handlers_p(telemetry_s(meetingRoom_m,"meetingRoom.registerMeetingRoomCapabilitiesUpdateHandler"),"meetingRoom.meetingRoomCapabilitiesUpdate",(o=>{internalAPIs_m(runtime_g),e(o)}))}function meetingRoom_d(e){if(!e)throw new Error("[meetingRoom.registerMeetingRoomStatesUpdateHandler] Handler cannot be null");if(internalAPIs_m(runtime_g),!meetingRoom_l())throw constants_m;handlers_p(telemetry_s(meetingRoom_m,"meetingRoom.registerMeetingRoomStatesUpdateHandler"),"meetingRoom.meetingRoomStatesUpdate",(o=>{internalAPIs_m(runtime_g),e(o)}))}function meetingRoom_l(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.meetingRoom)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/messageChannels/messageChannels.js
function messageChannels_s(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.messageChannels)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/nestedAppAuth/nestedAppAuthBridge.js
const nestedAppAuthBridge_t="1.0.0",nestedAppAuthBridge_o={onMessage:function(e,t){if(!e||!e.data||"object"!=typeof e.data||null===e.data)return void nestedAppAuthBridge_a("Invalid message format, ignoring. Message: %o",e);if(!function(e,t){if(e&&e!==window.top)return nestedAppAuthBridge_a("Should not process message because it is not coming from the top window"),!1;if(t===nestedAppAuthBridge_n)try{return"https:"===new URL(t).protocol}catch(e){return nestedAppAuthBridge_d("Invalid message origin URL:",e),!1}return!1}(e.source,e.origin))return void nestedAppAuthBridge_a("Message source/origin not allowed, ignoring.");const{args:o}=e.data,[,r]=null!=o?o:[],i=(()=>{try{return JSON.parse(r)}catch(e){return nestedAppAuthBridge_d("Failed to parse response message:",e),null}})();if(!i||"NestedAppAuthResponse"!==i.messageType)return void nestedAppAuthBridge_a("Invalid response format, ignoring. Message: %o",e);t(r)}};let nestedAppAuthBridge_n=null,nestedAppAuthBridge_r=!1;function nestedAppAuthBridge_i(t,i,p=!1){if(nestedAppAuthBridge_r=p,!t)throw new Error("Cannot polyfill nestedAppAuthBridge as the current window does not exist");if(!i)throw new Error("Top origin is required to initialize the Nested App Auth Bridge");try{const e=new URL(i);if("https:"!==e.protocol)throw new Error(`Invalid top origin: ${i}. Only HTTPS origins are allowed.`);nestedAppAuthBridge_n=e.origin}catch(e){throw new Error(`Failed to initialize bridge: invalid top origin: ${i}`)}const u=t;if(u.nestedAppAuthBridge)return void nestedAppAuthBridge_a("Nested App Auth Bridge is already present");const g=function(t){const r=new WeakMap,{onMessage:i}=nestedAppAuthBridge_o,p=e=>t=>i(t,e);return{addEventListener:(e,o)=>{if("message"===e){const n=p(o);r.set(o,n),t.addEventListener(e,n)}else nestedAppAuthBridge_a(`Event ${e} is not supported by nestedAppAuthBridge`)},postMessage:o=>{if(!t.top)throw new Error("window.top is not available for posting messages");try{const r=JSON.parse(o);if("object"==typeof r&&"NestedAppAuthRequest"===r.messageType){const r=function(t){const o=Date.now();return{id:nestedAppAuthBridge_s(),uuid:v4_t(),func:"nestedAppAuth.execute",timestamp:o,apiVersionTag:"v2_nestedAppAuth.execute",monotonicTimestamp:o,args:[],data:t}}(o);if(t===t.top||!nestedAppAuthBridge_n)return void nestedAppAuthBridge_d("Not in an embedded iframe; skipping postMessage.");t.top.postMessage(r,nestedAppAuthBridge_n)}}catch(e){return void nestedAppAuthBridge_d("Failed to parse message:",e,"Original message:",o)}},removeEventListener:(e,o)=>{const n=r.get(o);n&&(t.removeEventListener(e,n),r.delete(o))}}}(u);g&&(u.nestedAppAuthBridge=g)}function nestedAppAuthBridge_s(){return"undefined"!=typeof crypto&&crypto.randomUUID?crypto.randomUUID():Math.random().toString(36).substring(2,11)}function nestedAppAuthBridge_a(...e){nestedAppAuthBridge_r&&console.log(...e)}function nestedAppAuthBridge_d(...e){nestedAppAuthBridge_r&&console.error(...e)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/otherAppStateChange.js
const otherAppStateChange_m="v2";function otherAppStateChange_a(t){if(!otherAppStateChange_A())throw new Error(E.NOT_SUPPORTED_ON_PLATFORM.toString());if(typeCheckUtilities_n(t))throw new Error(E.INVALID_ARGUMENTS.toString());handlers_p(telemetry_s(otherAppStateChange_m,"otherApp.install"),"otherApp.install",t)}function otherAppStateChange_f(){if(!otherAppStateChange_A())throw new Error(E.NOT_SUPPORTED_ON_PLATFORM.toString());communication_$(telemetry_s(otherAppStateChange_m,"otherApp.unregisterInstall"),"otherApp.unregisterInstall"),handlers_g("otherApp.install")}function otherAppStateChange_h(t){if(!otherAppStateChange_A())throw new Error(E.NOT_SUPPORTED_ON_PLATFORM.toString());return communication_A("otherApp.notifyInstallCompleted",[t.toString()],telemetry_s(otherAppStateChange_m,"otherApp.notifyInstallCompleted"))}function otherAppStateChange_A(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.otherAppStateChange)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/remoteCamera.js
const remoteCamera_l="v1";var remoteCamera_i,remoteCamera_C,remoteCamera_s;function remoteCamera_d(e){if(!e)throw new Error("[remoteCamera.getCapableParticipants] Callback cannot be null");if(internalAPIs_m(runtime_g,constants_a.sidePanel),!remoteCamera_b())throw constants_m;communication_$(telemetry_s(remoteCamera_l,"remoteCamera.getCapableParticipants"),"remoteCamera.getCapableParticipants",e)}function remoteCamera_c(e,i){if(!e)throw new Error("[remoteCamera.requestControl] Participant cannot be null");if(!i)throw new Error("[remoteCamera.requestControl] Callback cannot be null");if(internalAPIs_m(runtime_g,constants_a.sidePanel),!remoteCamera_b())throw constants_m;communication_$(telemetry_s(remoteCamera_l,"remoteCamera.requestControl"),"remoteCamera.requestControl",[e],i)}function remoteCamera_u(e,i){if(!e)throw new Error("[remoteCamera.sendControlCommand] ControlCommand cannot be null");if(!i)throw new Error("[remoteCamera.sendControlCommand] Callback cannot be null");if(internalAPIs_m(runtime_g,constants_a.sidePanel),!remoteCamera_b())throw constants_m;communication_$(telemetry_s(remoteCamera_l,"remoteCamera.sendControlCommand"),"remoteCamera.sendControlCommand",[e],i)}function remoteCamera_f(e){if(!e)throw new Error("[remoteCamera.terminateSession] Callback cannot be null");if(internalAPIs_m(runtime_g,constants_a.sidePanel),!remoteCamera_b())throw constants_m;communication_$(telemetry_s(remoteCamera_l,"remoteCamera.terminateSession"),"remoteCamera.terminateSession",e)}function remoteCamera_h(r){if(!r)throw new Error("[remoteCamera.registerOnCapableParticipantsChangeHandler] Handler cannot be null");if(internalAPIs_m(runtime_g,constants_a.sidePanel),!remoteCamera_b())throw constants_m;handlers_p(telemetry_s(remoteCamera_l,"remoteCamera.registerOnCapableParticipantsChangeHandler"),"remoteCamera.capableParticipantsChange",r)}function remoteCamera_w(r){if(!r)throw new Error("[remoteCamera.registerOnErrorHandler] Handler cannot be null");if(internalAPIs_m(runtime_g,constants_a.sidePanel),!remoteCamera_b())throw constants_m;handlers_p(telemetry_s(remoteCamera_l,"remoteCamera.registerOnErrorHandler"),"remoteCamera.handlerError",r)}function remoteCamera_E(r){if(!r)throw new Error("[remoteCamera.registerOnDeviceStateChangeHandler] Handler cannot be null");if(internalAPIs_m(runtime_g,constants_a.sidePanel),!remoteCamera_b())throw constants_m;handlers_p(telemetry_s(remoteCamera_l,"remoteCamera.registerOnDeviceStateChangeHandler"),"remoteCamera.deviceStateChange",r)}function remoteCamera_p(r){if(!r)throw new Error("[remoteCamera.registerOnSessionStatusChangeHandler] Handler cannot be null");if(internalAPIs_m(runtime_g,constants_a.sidePanel),!remoteCamera_b())throw constants_m;handlers_p(telemetry_s(remoteCamera_l,"remoteCamera.registerOnSessionStatusChangeHandler"),"remoteCamera.sessionStatusChange",r)}function remoteCamera_b(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.remoteCamera)}!function(r){r.Reset="Reset",r.ZoomIn="ZoomIn",r.ZoomOut="ZoomOut",r.PanLeft="PanLeft",r.PanRight="PanRight",r.TiltUp="TiltUp",r.TiltDown="TiltDown"}(remoteCamera_i||(remoteCamera_i={})),function(r){r[r.CommandResetError=0]="CommandResetError",r[r.CommandZoomInError=1]="CommandZoomInError",r[r.CommandZoomOutError=2]="CommandZoomOutError",r[r.CommandPanLeftError=3]="CommandPanLeftError",r[r.CommandPanRightError=4]="CommandPanRightError",r[r.CommandTiltUpError=5]="CommandTiltUpError",r[r.CommandTiltDownError=6]="CommandTiltDownError",r[r.SendDataError=7]="SendDataError"}(remoteCamera_C||(remoteCamera_C={})),function(r){r[r.None=0]="None",r[r.ControlDenied=1]="ControlDenied",r[r.ControlNoResponse=2]="ControlNoResponse",r[r.ControlBusy=3]="ControlBusy",r[r.AckTimeout=4]="AckTimeout",r[r.ControlTerminated=5]="ControlTerminated",r[r.ControllerTerminated=6]="ControllerTerminated",r[r.DataChannelError=7]="DataChannelError",r[r.ControllerCancelled=8]="ControllerCancelled",r[r.ControlDisabled=9]="ControlDisabled",r[r.ControlTerminatedToAllowOtherController=10]="ControlTerminatedToAllowOtherController"}(remoteCamera_s||(remoteCamera_s={}));

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/internal/videoFrameTick.js
class videoFrameTick_e{static setTimeout(s,a){const o=performance.now(),c=utils_c();return videoFrameTick_e.setTimeoutCallbacks[c]={callback:s,timeoutInMs:a,startedAtInMs:o},c}static clearTimeout(t){delete videoFrameTick_e.setTimeoutCallbacks[t]}static setInterval(t,s){videoFrameTick_e.setTimeout((function a(){t(),videoFrameTick_e.setTimeout(a,s)}),s)}static tick(){const t=performance.now(),s=[];for(const a in videoFrameTick_e.setTimeoutCallbacks){const o=videoFrameTick_e.setTimeoutCallbacks[a];t-o.startedAtInMs>=o.timeoutInMs&&s.push(a)}for(const t of s){videoFrameTick_e.setTimeoutCallbacks[t].callback(),delete videoFrameTick_e.setTimeoutCallbacks[t]}}}videoFrameTick_e.setTimeoutCallbacks={};

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/internal/videoPerformanceStatistics.js
class videoPerformanceStatistics_s{constructor(t,s){this.reportStatisticsResult=s,this.sampleCount=0,this.distributionBins=new Uint32Array(t)}processStarts(s,e,i,r){videoFrameTick_e.tick(),this.suitableForThisSession(s,e,i,r)||this.reportAndResetSession(this.getStatistics(),s,r,e,i),this.start()}processEnds(){const t=performance.now()-this.frameProcessingStartedAt,s=Math.floor(Math.max(0,Math.min(this.distributionBins.length-1,t)));this.distributionBins[s]+=1,this.sampleCount+=1}getStatistics(){return this.currentSession?{effectId:this.currentSession.effectId,effectParam:this.currentSession.effectParam,frameHeight:this.currentSession.frameHeight,frameWidth:this.currentSession.frameWidth,duration:performance.now()-this.currentSession.startedAtInMs,sampleCount:this.sampleCount,distributionBins:this.distributionBins.slice()}:null}start(){this.frameProcessingStartedAt=performance.now()}suitableForThisSession(t,s,e,i){return this.currentSession&&this.currentSession.effectId===t&&this.currentSession.effectParam===i&&this.currentSession.frameWidth===s&&this.currentSession.frameHeight===e}reportAndResetSession(s,e,i,r,n){s&&this.reportStatisticsResult(s),this.resetCurrentSession(this.getNextTimeout(e,this.currentSession),e,i,r,n),this.timeoutId&&videoFrameTick_e.clearTimeout(this.timeoutId),this.timeoutId=videoFrameTick_e.setTimeout((()=>this.reportAndResetSession(this.getStatistics(),e,i,r,n)).bind(this),this.currentSession.timeoutInMs)}resetCurrentSession(t,s,e,i,r){this.currentSession={startedAtInMs:performance.now(),timeoutInMs:t,effectId:s,effectParam:e,frameWidth:i,frameHeight:r},this.sampleCount=0,this.distributionBins.fill(0)}getNextTimeout(t,e){return e&&e.effectId===t?Math.min(videoPerformanceStatistics_s.maxSessionTimeoutInMs,2*e.timeoutInMs):videoPerformanceStatistics_s.initialSessionTimeoutInMs}}videoPerformanceStatistics_s.initialSessionTimeoutInMs=1e3,videoPerformanceStatistics_s.maxSessionTimeoutInMs=3e4;

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/internal/videoPerformanceMonitor.js
const videoPerformanceMonitor_i="v2";class videoPerformanceMonitor_s{constructor(t){this.reportPerformanceEvent=t,this.isFirstFrameProcessed=!1,this.frameProcessTimeLimit=100,this.frameProcessingStartedAt=0,this.frameProcessingTimeCost=0,this.processedFrameCount=0,this.performanceStatistics=new videoPerformanceStatistics_s(videoPerformanceMonitor_s.distributionBinSize,(t=>this.reportPerformanceEvent(telemetry_s(videoPerformanceMonitor_i,"videoPerformanceMonitor.performanceDataGenerated"),"video.performance.performanceDataGenerated",[t])))}startMonitorSlowFrameProcessing(){videoFrameTick_e.setInterval((()=>{if(0===this.processedFrameCount)return;const t=this.frameProcessingTimeCost/this.processedFrameCount;t>this.frameProcessTimeLimit&&this.reportPerformanceEvent(telemetry_s(videoPerformanceMonitor_i,"videoPerformanceMonitor.startMonitorSlowFrameProcessing"),"video.performance.frameProcessingSlow",[t]),this.frameProcessingTimeCost=0,this.processedFrameCount=0}),videoPerformanceMonitor_s.calculateFPSInterval)}setFrameProcessTimeLimit(e){this.frameProcessTimeLimit=e}reportApplyingVideoEffect(e,t){var r,i;(null===(r=this.applyingEffect)||void 0===r?void 0:r.effectId)===e&&(null===(i=this.applyingEffect)||void 0===i?void 0:i.effectParam)===t||(this.applyingEffect={effectId:e,effectParam:t},this.appliedEffect=void 0)}reportVideoEffectChanged(e,t){void 0===this.applyingEffect||this.applyingEffect.effectId!==e&&this.applyingEffect.effectParam!==t||(this.appliedEffect={effectId:e,effectParam:t},this.applyingEffect=void 0,this.isFirstFrameProcessed=!1)}reportStartFrameProcessing(e,r){videoFrameTick_e.tick(),this.appliedEffect&&(this.frameProcessingStartedAt=performance.now(),this.performanceStatistics.processStarts(this.appliedEffect.effectId,e,r,this.appliedEffect.effectParam))}reportFrameProcessed(){var t;this.appliedEffect&&(this.processedFrameCount++,this.frameProcessingTimeCost+=performance.now()-this.frameProcessingStartedAt,this.performanceStatistics.processEnds(),this.isFirstFrameProcessed||(this.isFirstFrameProcessed=!0,this.reportPerformanceEvent(telemetry_s(videoPerformanceMonitor_i,"videoPerformanceMonitor.reportFrameProcessed"),"video.performance.firstFrameProcessed",[Date.now(),this.appliedEffect.effectId,null===(t=this.appliedEffect)||void 0===t?void 0:t.effectParam])))}reportGettingTextureStream(e){this.gettingTextureStreamStartedAt=performance.now(),this.currentStreamId=e}reportTextureStreamAcquired(){if(void 0!==this.gettingTextureStreamStartedAt){const t=performance.now()-this.gettingTextureStreamStartedAt;this.reportPerformanceEvent(telemetry_s(videoPerformanceMonitor_i,"videoPerformanceMonitor.reportTextureStreamAcquired"),"video.performance.textureStreamAcquired",[this.currentStreamId,t])}}}videoPerformanceMonitor_s.distributionBinSize=1e3,videoPerformanceMonitor_s.calculateFPSInterval=1e3;

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/videoEffects.js
const videoEffects_u="v2",videoEffects_p=utils_g()?void 0:new videoPerformanceMonitor_s(communication_$);var videoEffects_F,videoEffects_E,videoEffects_g;function videoEffects_h(d){if(internalAPIs_m(runtime_g,constants_a.sidePanel),!videoEffects_b())throw constants_m;if(!d.videoFrameHandler||!d.videoBufferHandler)throw new Error("Both videoFrameHandler and videoBufferHandler must be provided");if(handlers_p(telemetry_s(videoEffects_u,"videoEffects.setFrameProcessTimeLimitHandler"),"video.setFrameProcessTimeLimit",(e=>null==videoEffects_p?void 0:videoEffects_p.setFrameProcessTimeLimit(e.timeLimit)),!1),videoEffects_j())!function(i,d){if(internalAPIs_m(runtime_g,constants_a.sidePanel),!videoEffects_b()||!videoEffects_j())throw constants_m;handlers_p(telemetry_s(videoEffects_u,"videoEffects.startVideoExtensibilityVideoStreamHandler"),"video.startVideoExtensibilityVideoStream",(r=>tslib_es6_n(this,void 0,void 0,(function*(){const{streamId:o}=r,t=function(i,r){return o=>tslib_es6_n(this,void 0,void 0,(function*(){const e=o.videoFrame;null==r||r.reportStartFrameProcessing(e.codedWidth,e.codedHeight);const t=yield i(o);return null==r||r.reportFrameProcessed(),t}))}(i,videoEffects_p);yield videoEffectsUtils_h(o,t,videoEffects_V,videoEffects_p)}))),!1),communication_$(telemetry_s(videoEffects_u,"videoEffects.mediaStream.registerForVideoFrame"),"video.mediaStream.registerForVideoFrame",[d])}(d.videoFrameHandler,d.config);else{if(!videoEffects_S())throw constants_m;!function(e,d){if(internalAPIs_m(runtime_g,constants_a.sidePanel),!videoEffects_b()||!videoEffects_S())throw constants_m;handlers_p(telemetry_s(videoEffects_u,"videoEffects.registerForVideoBufferHandler"),"video.newVideoFrame",(o=>{if(o){const t=o.timestamp;null==videoEffects_p||videoEffects_p.reportStartFrameProcessing(o.width,o.height),e(function(e){if("videoFrameBuffer"in e)return e;{const{data:r}=e,o=tslib_es6_t(e,["data"]);return Object.assign(Object.assign({},o),{videoFrameBuffer:r})}}(o),(()=>{null==videoEffects_p||videoEffects_p.reportFrameProcessed(),function(e){communication_$(telemetry_s(videoEffects_u,"videoEffects.notifyVideoFrameProcessed"),"video.videoFrameProcessed",[e])}(t)}),videoEffects_V)}}),!1),communication_$(telemetry_s(videoEffects_u,"videoEffects.registerForVideoFrame"),"video.registerForVideoFrame",[d])}(d.videoBufferHandler,d.config)}null==videoEffects_p||videoEffects_p.startMonitorSlowFrameProcessing()}function videoEffects_P(e,i){if(internalAPIs_m(runtime_g,constants_a.sidePanel),!videoEffects_b())throw constants_m;communication_$(telemetry_s(videoEffects_u,"videoEffects.notifySelectedVideoEffectChanged"),"video.videoEffectChanged",[e,i])}function videoEffects_w(e){if(internalAPIs_m(runtime_g,constants_a.sidePanel),!videoEffects_b())throw constants_m;handlers_p(telemetry_s(videoEffects_u,"videoEffects.registerEffectParameterChangeHandler"),"video.effectParameterChange",videoEffectsUtils_p(e,videoEffects_p),!1),communication_$(telemetry_s(videoEffects_u,"videoEffects.registerForVideoEffect"),"video.registerForVideoEffect")}function videoEffects_V(e){communication_$(telemetry_s(videoEffects_u,"videoEffects.notifyError"),"video.notifyError",[e])}function videoEffects_b(){return internalAPIs_m(runtime_g)&&!!runtime_g.supports.video&&(!!runtime_g.supports.video.mediaStream||!!runtime_g.supports.video.sharedFrame)}function videoEffects_j(){var e;return internalAPIs_m(runtime_g,constants_a.sidePanel)&&function(){var e,i,r,o;return!(!(null===(i=null===(e=utils_w().chrome)||void 0===e?void 0:e.webview)||void 0===i?void 0:i.getTextureStream)||!(null===(o=null===(r=utils_w().chrome)||void 0===r?void 0:r.webview)||void 0===o?void 0:o.registerTextureStream))}()&&!!(null===(e=runtime_g.supports.video)||void 0===e?void 0:e.mediaStream)}function videoEffects_S(){var e;return internalAPIs_m(runtime_g,constants_a.sidePanel)&&!!(null===(e=runtime_g.supports.video)||void 0===e?void 0:e.sharedFrame)}!function(e){e.NV12="NV12"}(videoEffects_F||(videoEffects_F={})),function(e){e.EffectChanged="EffectChanged",e.EffectDisabled="EffectDisabled"}(videoEffects_E||(videoEffects_E={})),function(e){e.InvalidEffectId="InvalidEffectId",e.InitializationFailure="InitializationFailure"}(videoEffects_g||(videoEffects_g={}));

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/internal/videoEffectsUtils.js
const videoEffectsUtils_d="v2";function videoEffectsUtils_h(t,r,i,o){var a,s;return tslib_es6_n(this,void 0,void 0,(function*(){const e=videoEffectsUtils_f();!utils_g()&&(null===(s=null===(a=window.chrome)||void 0===a?void 0:a.webview)||void 0===s||s.registerTextureStream(t,e)),videoEffectsUtils_l(yield videoEffectsUtils_u(t,i,o),new videoEffectsUtils_m(i,r),e.writable)}))}function videoEffectsUtils_c(t,r,i,o){var a,s;return tslib_es6_n(this,void 0,void 0,(function*(){const e=videoEffectsUtils_f();!utils_g()&&(null===(s=null===(a=window.chrome)||void 0===a?void 0:a.webview)||void 0===s||s.registerTextureStream(t,e)),videoEffectsUtils_l(yield videoEffectsUtils_u(t,i,o),new videoEffectsUtils_v(i,r),e.writable)}))}function videoEffectsUtils_u(r,i,o){return tslib_es6_n(this,void 0,void 0,(function*(){if(utils_g())throw constants_m;const e=utils_w().chrome;try{null==o||o.reportGettingTextureStream(r);const t=(yield e.webview.getTextureStream(r)).getVideoTracks();if(0===t.length)throw new Error(`No video track in stream ${r}`);return null==o||o.reportTextureStreamAcquired(),t[0]}catch(e){throw i(`Failed to get video track from stream ${r}, error: ${e}`),new Error(`Internal error: can't get video track from stream ${r}`)}}))}function videoEffectsUtils_f(){if(utils_g())throw constants_m;const e=window.MediaStreamTrackGenerator;if(!e)throw constants_m;return new e({kind:"video"})}function videoEffectsUtils_l(e,t,r){new(0,utils_w().MediaStreamTrackProcessor)({track:e}).readable.pipeThrough(new TransformStream(t)).pipeTo(r)}class videoEffectsUtils_m{constructor(t,r){this.notifyError=t,this.videoFrameHandler=r,this.transform=(t,r)=>tslib_es6_n(this,void 0,void 0,(function*(){const e=t.timestamp;if(null!==e)try{const i=yield this.videoFrameHandler({videoFrame:t}),o=new VideoFrame(i,{timestamp:e});r.enqueue(o),t.close(),i.close()}catch(e){t.close(),this.notifyError(e)}else this.notifyError("timestamp of the original video frame is null")}))}}class videoEffectsUtils_w{constructor(e,t){if(this.headerBuffer=e,this.notifyError=t,this.ONE_TEXTURE_INPUT_ID=1869900081,this.INVALID_HEADER_ERROR="Invalid video frame header",this.UNSUPPORTED_LAYOUT_ERROR="Unsupported texture layout",this.headerDataView=new Uint32Array(e),this.headerDataView.length<8)throw this.notifyError(this.INVALID_HEADER_ERROR),new Error(this.INVALID_HEADER_ERROR);if(this.headerDataView[0]!==this.ONE_TEXTURE_INPUT_ID)throw this.notifyError(this.UNSUPPORTED_LAYOUT_ERROR),new Error(this.UNSUPPORTED_LAYOUT_ERROR)}get oneTextureLayoutId(){return this.headerDataView[0]}get version(){return this.headerDataView[1]}get frameRowOffset(){return this.headerDataView[2]}get frameFormat(){return this.headerDataView[3]}get frameWidth(){return this.headerDataView[4]}get frameHeight(){return this.headerDataView[5]}get multiStreamHeaderRowOffset(){return this.headerDataView[6]}get multiStreamCount(){return this.headerDataView[7]}}class videoEffectsUtils_E{constructor(e,t){this.metadataMap=new Map,this.AUDIO_INFERENCE_RESULT_STREAM_ID=828664161,this.ATTRIBUTE_ID_MAP_STREAM_ID=1296320833;const r=new Uint32Array(e);for(let i=0,o=0;i<t;i++){const t=r[o++],i=r[o++],a=r[o++],n=new Uint8Array(e,i,a);this.metadataMap.set(t,n)}}get audioInferenceResult(){return this.metadataMap.get(this.AUDIO_INFERENCE_RESULT_STREAM_ID)}get attributes(){const e=this.metadataMap.get(this.ATTRIBUTE_ID_MAP_STREAM_ID);if(void 0===e)return;const t=new Map,r=new TextDecoder("utf-8");let i=0;const o=e[i]+(e[++i]<<8)+(e[++i]<<16)+(e[++i]<<24);for(let a=0;a<o&&i<e.length-1;a++){const o=e[++i]+(e[++i]<<8)+(e[++i]<<16)+(e[++i]<<24),a=e.findIndex(((e,t,r)=>0==e&&t>i)),n=r.decode(e.slice(++i,a)),s=this.metadataMap.get(o);void 0!==s&&t.set(n,s);i=a+(4-(a-i)%4-1)}return t}}class videoEffectsUtils_v{constructor(r,i){this.notifyError=r,this.videoFrameHandler=i,this.shouldDiscardAudioInferenceResult=!1,this.transform=(t,r)=>tslib_es6_n(this,void 0,void 0,(function*(){const e=t.timestamp;if(null!==e)try{const{videoFrame:i,metadata:{audioInferenceResult:o,attributes:a}={}}=yield this.extractVideoFrameAndMetadata(t),n=yield this.videoFrameHandler({videoFrame:i,audioInferenceResult:o,attributes:a}),s=new VideoFrame(n,{timestamp:e});r.enqueue(s),i.close(),t.close(),n.close()}catch(e){t.close(),this.notifyError(e)}else this.notifyError("timestamp of the original video frame is null")})),this.extractVideoFrameAndMetadata=r=>tslib_es6_n(this,void 0,void 0,(function*(){if(utils_g())throw constants_m;if("NV12"!==r.format)throw this.notifyError("Unsupported video frame pixel format"),new Error("Unsupported video frame pixel format");const e={x:0,y:0,width:r.codedWidth,height:2},i=new ArrayBuffer(e.width*e.height*3/2);yield r.copyTo(i,{rect:e});const o=new videoEffectsUtils_w(i,this.notifyError),a={x:0,y:o.multiStreamHeaderRowOffset,width:r.codedWidth,height:r.codedHeight-o.multiStreamHeaderRowOffset},s=new ArrayBuffer(a.width*a.height*3/2);yield r.copyTo(s,{rect:a});const d=new videoEffectsUtils_E(s,o.multiStreamCount);return{videoFrame:new VideoFrame(r,{timestamp:r.timestamp,visibleRect:{x:0,y:o.frameRowOffset,width:o.frameWidth,height:o.frameHeight}}),metadata:{audioInferenceResult:this.shouldDiscardAudioInferenceResult?void 0:d.audioInferenceResult,attributes:d.attributes}}})),handlers_p(telemetry_s(videoEffectsUtils_d,"videoEffectsUtils.transformerWithMetadata.constructor"),"video.mediaStream.audioInferenceDiscardStatusChange",(({discardAudioInferenceResult:e})=>{this.shouldDiscardAudioInferenceResult=e}))}}function videoEffectsUtils_p(e,t){return(o,n)=>{null==t||t.reportApplyingVideoEffect(o||"",n),e(o,n).then((()=>{null==t||t.reportVideoEffectChanged(o||"",n),communication_$(telemetry_s(videoEffectsUtils_d,"videoEffectsUtils.reportVideoEffectChanged"),"video.videoEffectReadiness",[!0,o,void 0,n])})).catch((e=>{const t=e in videoEffects_g?e:videoEffects_g.InitializationFailure;communication_$(telemetry_s(videoEffectsUtils_d,"videoEffectsUtils.effectFailure"),"video.videoEffectReadiness",[!1,o,t,n])}))}}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/videoEffectsEx.js
const videoEffectsEx_u="v2",videoEffectsEx_p=2e3,videoEffectsEx_E=utils_g()?void 0:new videoPerformanceMonitor_s(communication_$);var videoEffectsEx_F;function videoEffectsEx_g(n){var d,f;if(!videoEffectsEx_x())throw constants_m;if(!n.videoFrameHandler||!n.videoBufferHandler)throw new Error("Both videoFrameHandler and videoBufferHandler must be provided");if(internalAPIs_m(runtime_g,constants_a.sidePanel)){if(handlers_p(telemetry_s(videoEffectsEx_u,"videoEffectsEX.registerSetFrameProcessTimeLimitHandler"),"video.setFrameProcessTimeLimit",(e=>null==videoEffectsEx_E?void 0:videoEffectsEx_E.setFrameProcessTimeLimit(e)),!1),null===(d=runtime_g.supports.video)||void 0===d?void 0:d.mediaStream)handlers_p(telemetry_s(videoEffectsEx_u,"videoEffectsEX.registerStartVideoExtensibilityVideoStreamHandler"),"video.startVideoExtensibilityVideoStream",(r=>tslib_es6_n(this,void 0,void 0,(function*(){const{streamId:i,metadataInTexture:o}=r,t=videoEffectsEx_E?function(r,i){return o=>tslib_es6_n(this,void 0,void 0,(function*(){const e=o.videoFrame;i.reportStartFrameProcessing(e.codedWidth,e.codedHeight);const t=videoEffectsEx_h(),n=yield r(o);return t(),i.reportFrameProcessed(),n}))}(n.videoFrameHandler,videoEffectsEx_E):n.videoFrameHandler;o?yield videoEffectsUtils_c(i,t,videoEffectsEx_y,videoEffectsEx_E):yield videoEffectsUtils_h(i,t,videoEffectsEx_y,videoEffectsEx_E)}))),!1),communication_$(telemetry_s(videoEffectsEx_u,"videoEffectsEX.mediaStream.registerForVideoFrame"),"video.mediaStream.registerForVideoFrame",[n.config]);else{if(!(null===(f=runtime_g.supports.video)||void 0===f?void 0:f.sharedFrame))throw constants_m;handlers_p(telemetry_s(videoEffectsEx_u,"videoEffectsEx.registerNewVideoFrameHandler"),"video.newVideoFrame",(e=>{if(e){null==videoEffectsEx_E||videoEffectsEx_E.reportStartFrameProcessing(e.width,e.height);const i=videoEffectsEx_h(),o=e.timestamp;n.videoBufferHandler(function(e){return e.videoFrameBuffer=e.videoFrameBuffer||e.data,delete e.data,e}(e),(()=>{i(),null==videoEffectsEx_E||videoEffectsEx_E.reportFrameProcessed(),function(e){communication_$(telemetry_s(videoEffectsEx_u,"videoEffectsEx.notifyVideoFrameProcessed"),"video.videoFrameProcessed",[e])}(o)}),videoEffectsEx_y)}}),!1),communication_$(telemetry_s(videoEffectsEx_u,"videoEffectsEx.registerForVideoFrame"),"video.registerForVideoFrame",[n.config])}null==videoEffectsEx_E||videoEffectsEx_E.startMonitorSlowFrameProcessing()}}function videoEffectsEx_h(){const e=setTimeout((()=>{videoEffectsEx_y(`Frame not processed in ${videoEffectsEx_p}ms`,videoEffectsEx_F.Warn)}),videoEffectsEx_p);return function(){clearTimeout(e)}}function videoEffectsEx_P(e,i,n){if(internalAPIs_m(runtime_g,constants_a.sidePanel),!videoEffectsEx_x())throw constants_m;communication_$(telemetry_s(videoEffectsEx_u,"videoEffectsEx.notifySelectedVideoEffectChanged"),"video.videoEffectChanged",[e,i,n])}function videoEffectsEx_w(e){if(internalAPIs_m(runtime_g,constants_a.sidePanel),!videoEffectsEx_x())throw constants_m;handlers_p(telemetry_s(videoEffectsEx_u,"videoEffectsEx.registerEffectParamterChangeHandler"),"video.effectParameterChange",videoEffectsUtils_p(e,videoEffectsEx_E),!1),communication_$(telemetry_s(videoEffectsEx_u,"videoEffectsEx.registerForVideoEffect"),"video.registerForVideoEffect")}function videoEffectsEx_V(e){if(internalAPIs_m(runtime_g,constants_a.sidePanel),!videoEffects_b())throw constants_m;communication_$(telemetry_s(videoEffectsEx_u,"videoEffectsEx.updatePersonalizedEffects"),"video.personalizedEffectsChanged",[e])}function videoEffectsEx_x(){return internalAPIs_m(runtime_g),videoEffects_b()}function videoEffectsEx_y(e,i=videoEffectsEx_F.Warn){communication_$(telemetry_s(videoEffectsEx_u,"videoEffectsEx.notifyError"),"video.notifyError",[e,i])}function videoEffectsEx_H(e){if(internalAPIs_m(runtime_g),!videoEffects_b())throw constants_m;videoEffectsEx_y(e,videoEffectsEx_F.Fatal)}!function(e){e.Fatal="fatal",e.Warn="warn"}(videoEffectsEx_F||(videoEffectsEx_F={}));

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/private/store.js
const store_l="v2",store_u="Invalid store dialog size";function store_c(e){return tslib_es6_n(this,void 0,void 0,(function*(){store_v();const{size:t}=null!=e?e:{};return communication_A("store.openFullStore",[store_b(t)],telemetry_s(store_l,"store.openFullStore"))}))}function store_d(e){return tslib_es6_n(this,void 0,void 0,(function*(){store_v();const{size:t,appId:r}=e;if(!(r instanceof appId_i))throw new Error("No App Id present, but AppId needed to open AppDetail store");return communication_A("store.openAppDetail",[store_b(t),r],telemetry_s(store_l,"store.openAppDetail"))}))}function store_f(e){return tslib_es6_n(this,void 0,void 0,(function*(){store_v();const{size:t,appCapability:i,appMetaCapabilities:r,installationScope:p,filteredOutAppIds:s}=null!=e?e:{};return communication_A("store.openInContextStore",[store_b(t),i,r,p,null==s?void 0:s.map((t=>t.toString()))],telemetry_s(store_l,"store.openInContextStore"))}))}function store_a(e){return tslib_es6_n(this,void 0,void 0,(function*(){store_v();const{size:t,collectionId:i}=e;if(void 0===i)throw new Error("No Collection Id present, but CollectionId needed to open a store specific to a collection");return communication_A("store.openSpecificStore",[store_b(t),i],telemetry_s(store_l,"store.openSpecificStore"))}))}function store_m(){return internalAPIs_m(runtime_g)&&!!runtime_g.supports.store}function store_v(){if(internalAPIs_m(runtime_g,constants_a.content,constants_a.sidePanel,constants_a.meetingStage),!store_m())throw constants_m}function store_b(t){if(void 0===t)return;const{width:o,height:e}=t;if(void 0!==o&&"number"==typeof o&&o<0)throw new Error(store_u);if(void 0!==e&&"number"==typeof e&&e<0)throw new Error(store_u);return JSON.stringify(t)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/internal/emailAddressValidation.js
function emailAddressValidation_e(e){const n=!e||e.length<=0,o=null==e?void 0:e.indexOf("@"),t=null==e?void 0:e.indexOf(".",o);if(n||-1===o||-1===t)throw new Error("Input email address does not have the correct format.")}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/emailAddress.js
class emailAddress_r{constructor(r){this.val=r,emailAddressValidation_e(r)}toString(){return this.val}}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/adaptiveCards.js
function adaptiveCards_r(){return runtime_g.hostVersionsInfo?runtime_g.hostVersionsInfo.adaptiveCardSchemaVersion:void 0}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/liveShareHost.js
const liveShareHost_o="v2";var liveShareHost_a,liveShareHost_s;function liveShareHost_d(){return!(!internalAPIs_m(runtime_g,constants_a.meetingStage,constants_a.sidePanel,constants_a.content)||!runtime_g.supports.interactive)}!function(e){e.guest="Guest",e.attendee="Attendee",e.presenter="Presenter",e.organizer="Organizer"}(liveShareHost_a||(liveShareHost_a={})),function(e){e.added="Added",e.alreadyExists="AlreadyExists",e.conflict="Conflict",e.notFound="NotFound"}(liveShareHost_s||(liveShareHost_s={}));class liveShareHost_l{getFluidTenantInfo(){return liveShareHost_u(),new Promise((t=>{t(communication_P(telemetry_s(liveShareHost_o,"interactive.getFluidTenantInfo"),"interactive.getFluidTenantInfo"))}))}getFluidToken(t){return liveShareHost_u(),new Promise((i=>{i(communication_P(telemetry_s(liveShareHost_o,"interactive.getFluidToken"),"interactive.getFluidToken",t))}))}getFluidContainerId(){return liveShareHost_u(),new Promise((t=>{t(communication_P(telemetry_s(liveShareHost_o,"interactive.getFluidContainerId"),"interactive.getFluidContainerId"))}))}setFluidContainerId(t){return liveShareHost_u(),new Promise((i=>{i(communication_P(telemetry_s(liveShareHost_o,"interactive.setFluidContainerId"),"interactive.setFluidContainerId",t))}))}getNtpTime(){return liveShareHost_u(),new Promise((t=>{t(communication_P(telemetry_s(liveShareHost_o,"interactive.getNtpTime"),"interactive.getNtpTime"))}))}registerClientId(t){return liveShareHost_u(),new Promise((i=>{i(communication_P(telemetry_s(liveShareHost_o,"interactive.registerClientId"),"interactive.registerClientId",t))}))}getClientRoles(t){return liveShareHost_u(),new Promise((i=>{i(communication_P(telemetry_s(liveShareHost_o,"interactive.getClientRoles"),"interactive.getClientRoles",t))}))}getClientInfo(t){return liveShareHost_u(),new Promise((i=>{i(communication_P(telemetry_s(liveShareHost_o,"interactive.getClientInfo"),"interactive.getClientInfo",t))}))}static create(){return liveShareHost_u(),new liveShareHost_l}}function liveShareHost_u(){if(!liveShareHost_d())throw new Error("LiveShareHost Not supported")}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/appInstallDialog.js
function appInstallDialog_p(p){return new Promise((l=>{if(internalAPIs_m(runtime_g,constants_a.content,constants_a.sidePanel,constants_a.settings,constants_a.task,constants_a.stage,constants_a.meetingStage),!appInstallDialog_s())throw new Error("Not supported");const m=telemetry_s("v1","appInstallDialog.openAppInstallDialog");runtime_g.isLegacyTeams?l(communication_R(m,"executeDeepLink",deepLinkUtilities_h(p.appId))):(communication_$(m,"appInstallDialog.openAppInstallDialog",[p]),l())}))}function appInstallDialog_s(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.appInstallDialog)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/barCode.js
const barCode_c="v2";function barCode_f(m){return new Promise((f=>{if(internalAPIs_m(runtime_g,constants_a.content,constants_a.task),!barCode_d())throw constants_m;if(!mediaUtil_v(m))throw{errorCode:E.INVALID_ARGUMENTS};f(communication_P(telemetry_s(barCode_c,"barCode.scanBarCode"),"media.scanBarCode",m))}))}function barCode_p(){if(internalAPIs_m(runtime_g,constants_a.content,constants_a.task),!barCode_d())throw constants_m;const t=O.Media;return new Promise((o=>{o(communication_P(telemetry_s(barCode_c,"barCode.hasPermission"),"permissions.has",t))}))}function barCode_u(){if(internalAPIs_m(runtime_g,constants_a.content,constants_a.task),!barCode_d())throw constants_m;const t=O.Media;return new Promise((o=>{o(communication_P(telemetry_s(barCode_c,"barCode.requestPermission"),"permissions.request",t))}))}function barCode_d(){return!!(internalAPIs_m(runtime_g)&&runtime_g.supports.barCode&&runtime_g.supports.permissions)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/secondaryBrowser.js
function secondaryBrowser_a(a){if(internalAPIs_m(runtime_g,constants_a.content),!secondaryBrowser_l())throw constants_m;if(!a||!utils_m(a))throw{errorCode:E.INVALID_ARGUMENTS,message:"Invalid Url: Only https URL is allowed"};return communication_P(telemetry_s("v2","secondaryBrowser.openUrl"),"secondaryBrowser.open",a.toString())}function secondaryBrowser_l(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.secondaryBrowser)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/calendar.js
function calendar_m(t){return new Promise((m=>{if(internalAPIs_m(runtime_g,constants_a.content),!calendar_s())throw new Error("Not supported");if(!t.itemId||!t.itemId.trim())throw new Error("Must supply an itemId to openCalendarItem");m(communication_R(telemetry_s("v2","calendar.openCalendarItem"),"calendar.openCalendarItem",t))}))}function calendar_a(m){return new Promise((a=>{if(internalAPIs_m(runtime_g,constants_a.content),!calendar_s())throw new Error("Not supported");const p=telemetry_s("v2","calendar.composeMeeting");runtime_g.isLegacyTeams?a(communication_R(p,"executeDeepLink",deepLinkUtilities_U(m.attendees,m.startTime,m.endTime,m.subject,m.content))):a(communication_R(p,"calendar.composeMeeting",m))}))}function calendar_s(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.calendar)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/mail/handoff.js
function handoff_s(o){o&&0!==o.length&&o.forEach((o=>{emailAddressValidation_e(o)}))}function handoff_m(t){if(internalAPIs_m(runtime_g,constants_a.content),!handoff_f())throw new Error("Not supported");return function(o){if(!o.handoffId||0==o.handoffId.trim().length||""===o.handoffId.trim())throw new Error("handoffId should not be null or empty string.");const t=o.composeMailParams;t.type===mail_a.New&&(handoff_s(t.toRecipients),handoff_s(t.ccRecipients),handoff_s(t.bccRecipients))}(t),communication_A("mail.handoff.composeMail",[new handoff_c(t)],telemetry_s("v2","mail.handoff.composeMail"))}function handoff_f(){return!!(internalAPIs_m(runtime_g)&&runtime_g.supports.mail&&runtime_g.supports.mail.handoff)}class handoff_c{constructor(o){this.composeMailParamsWithHandoff=o}serialize(){return this.composeMailParamsWithHandoff}}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/mail/mail.js
function mail_m(i){return new Promise((m=>{if(internalAPIs_m(runtime_g,constants_a.content),!mail_l())throw new Error("Not supported");if(!i.itemId||!i.itemId.trim())throw new Error("Must supply an itemId to openMailItem");m(communication_R(telemetry_s("v2","mail.openMailItem"),"mail.openMailItem",i))}))}function mail_p(i){return new Promise((m=>{if(internalAPIs_m(runtime_g,constants_a.content),!mail_l())throw new Error("Not supported");m(communication_R(telemetry_s("v2","mail.composeMail"),"mail.composeMail",i))}))}function mail_l(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.mail)}var mail_a;!function(r){r.New="new",r.Reply="reply",r.ReplyAll="replyAll",r.Forward="forward"}(mail_a||(mail_a={}));

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/internal/profileUtil.js
function profileUtil_e(e){return e?e.modality&&"string"!=typeof e.modality?[!1,"modality must be a string"]:e.targetElementBoundingRect&&"object"==typeof e.targetElementBoundingRect?e.triggerType&&"string"==typeof e.triggerType?function(e){if(!e)return[!1,"persona object must be provided"];if(e.displayName&&"string"!=typeof e.displayName)return[!1,"displayName must be a string"];if(!e.identifiers||"object"!=typeof e.identifiers)return[!1,"persona identifiers object must be provided"];if(!e.identifiers.AadObjectId&&!e.identifiers.Smtp&&!e.identifiers.Upn)return[!1,"at least one valid identifier must be provided"];if(e.identifiers.AadObjectId&&"string"!=typeof e.identifiers.AadObjectId)return[!1,"AadObjectId identifier must be a string"];if(e.identifiers.Smtp&&"string"!=typeof e.identifiers.Smtp)return[!1,"Smtp identifier must be a string"];if(e.identifiers.Upn&&"string"!=typeof e.identifiers.Upn)return[!1,"Upn identifier must be a string"];return[!0,void 0]}(e.persona):[!1,"triggerType must be a valid string"]:[!1,"targetElementBoundingRect must be a DOMRect"]:[!1,"A request object is required"]}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/profile.js
function profile_s(s){return internalAPIs_m(runtime_g,constants_a.content),new Promise((e=>{const[n,m]=profileUtil_e(s);if(!n)throw{errorCode:E.INVALID_ARGUMENTS,message:m};const l={modality:s.modality,persona:s.persona,triggerType:s.triggerType,targetRectangle:{x:s.targetElementBoundingRect.x,y:s.targetElementBoundingRect.y,width:s.targetElementBoundingRect.width,height:s.targetElementBoundingRect.height}};e(communication_P(telemetry_s("v2","profile.showProfile"),"profile.showProfile",l))}))}function profile_l(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.profile)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/internal/visualMediaHelpers.js
const visualMediaHelpers_o=10;

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/visualMedia/image.js
function image_l(o){return tslib_es6_n(this,void 0,void 0,(function*(){internalAPIs_m(runtime_g,constants_a.content,constants_a.task),image_c(),image_f(o);const i=yield communication_P(telemetry_s("v2","visualMedia.image.captureImages"),"visualMedia.image.captureImages",o);return image_v(o.maxVisualMediaCount,i),i}))}function image_p(o){return tslib_es6_n(this,void 0,void 0,(function*(){internalAPIs_m(runtime_g,constants_a.content,constants_a.task),image_c(),image_f(o);const i=yield communication_P(telemetry_s("v2","visualMedia.image.retrieveImages"),"visualMedia.image.retrieveImages",o);return image_v(o.maxVisualMediaCount,i),i}))}function image_d(){return!!(internalAPIs_m(runtime_g)&&runtime_g.supports.visualMedia&&runtime_g.supports.visualMedia.image&&runtime_g.supports.permissions)}function image_c(){if(!image_d())throw constants_m}function image_f(i){if(!i||i.maxVisualMediaCount>visualMediaHelpers_o||i.maxVisualMediaCount<1)throw l}function image_v(i,t){if(t.length>i)throw c}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/visualMedia/visualMedia.js
var visualMedia_f,visualMedia_l;function visualMedia_c(){if(internalAPIs_m(runtime_g,constants_a.content,constants_a.task),!image_d())throw constants_m;const m=O.Media;return communication_P(telemetry_s("v2","visualMedia.hasPermission"),"permissions.has",m)}function visualMedia_p(){if(internalAPIs_m(runtime_g,constants_a.content,constants_a.task),!image_d())throw constants_m;const m=O.Media;return communication_P(telemetry_s("v2","visualMedia.requestPermission"),"permissions.request",m)}!function(r){r[r.FrontOrRear=1]="FrontOrRear",r[r.FrontOnly=2]="FrontOnly",r[r.RearOnly=3]="RearOnly"}(visualMedia_f||(visualMedia_f={})),function(r){r[r.Camera=1]="Camera",r[r.Gallery=2]="Gallery"}(visualMedia_l||(visualMedia_l={}));

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/appInitialization.js
const appInitialization_r="v1";function appInitialization_s(){appHelpers_k(telemetry_s(appInitialization_r,"appInitialization.notifyAppLoaded"))}function appInitialization_f(){communication_$(telemetry_s(appInitialization_r,"appInitialization.notifySuccess"),app_N.Success,[version_o])}function appInitialization_m(i){appHelpers_F(telemetry_s(appInitialization_r,"appInitialization.notifyFailure"),i)}function appInitialization_c(i){appHelpers_A(telemetry_s(appInitialization_r,"appInitialization.notifyExpectedFailure"),i)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/thirdPartyCloudStorage.js
const thirdPartyCloudStorage_c=telemetry_u("thirdPartyCloudStorage");class thirdPartyCloudStorage_f{constructor(e,r){this.fileType=e,this.assembleAttachment=r}}let thirdPartyCloudStorage_d=[],thirdPartyCloudStorage_h=null,thirdPartyCloudStorage_m=!0,thirdPartyCloudStorage_p=null;function thirdPartyCloudStorage_g(t,n){if(!n)throw new Error("[getDragAndDropFiles] Callback cannot be null");if(t&&""!==t){if(internalAPIs_m(runtime_g,constants_a.content,constants_a.task),!thirdPartyCloudStorage_C())throw constants_m;if(thirdPartyCloudStorage_p)throw thirdPartyCloudStorage_p=null,new Error("getDragAndDropFiles cannot be called twice");thirdPartyCloudStorage_p=n,thirdPartyCloudStorage_m=!0,communication_$(telemetry_s("v2","thirdPartyCloudStorage.getDragAndDropFiles"),"thirdPartyCloudStorage.getDragAndDropFiles",[t],thirdPartyCloudStorage_R)}else{n([],{errorCode:E.INVALID_ARGUMENTS})}}function thirdPartyCloudStorage_R(e){if(thirdPartyCloudStorage_p)if(e&&e.error)thirdPartyCloudStorage_p([],e.error),thirdPartyCloudStorage_p=null;else if(e&&e.fileChunk)try{thirdPartyCloudStorage_m||0!==e.fileChunk.chunkSequence||(thirdPartyCloudStorage_c("Last chunk is not received or 'endOfFile' value for previous chunk was not set to true"),thirdPartyCloudStorage_m=!0,thirdPartyCloudStorage_p([],{errorCode:E.INTERNAL_ERROR,message:"error occurred while receiving data"}),thirdPartyCloudStorage_d=[],thirdPartyCloudStorage_p=null);const r=mediaUtil_i(e.fileChunk,e.fileType);if(r?(thirdPartyCloudStorage_h||(thirdPartyCloudStorage_h=new thirdPartyCloudStorage_f(e.fileType,[])),thirdPartyCloudStorage_h.assembleAttachment.push(r)):(thirdPartyCloudStorage_c(`Received a null assemble attachment for when decoding chunk sequence ${e.fileChunk.chunkSequence}; not including the chunk in the assembled file.`),thirdPartyCloudStorage_p?thirdPartyCloudStorage_p([],{errorCode:E.INTERNAL_ERROR,message:"error occurred while receiving data"}):thirdPartyCloudStorage_p=null,thirdPartyCloudStorage_d=[],thirdPartyCloudStorage_p=null,thirdPartyCloudStorage_m=!0),thirdPartyCloudStorage_m=e.fileChunk.endOfFile,e.fileChunk.endOfFile&&thirdPartyCloudStorage_h){const r=mediaUtil_u(thirdPartyCloudStorage_h.assembleAttachment,thirdPartyCloudStorage_h.fileType);if(r){const t=new File([r],e.fileName,{type:r.type});thirdPartyCloudStorage_d.push(t)}e.isLastFile&&thirdPartyCloudStorage_p&&(thirdPartyCloudStorage_p(thirdPartyCloudStorage_d,e.error),thirdPartyCloudStorage_d=[],thirdPartyCloudStorage_p=null,thirdPartyCloudStorage_m=!0),thirdPartyCloudStorage_h=null}}catch(e){thirdPartyCloudStorage_p&&(thirdPartyCloudStorage_p([],{errorCode:E.INTERNAL_ERROR,message:e}),thirdPartyCloudStorage_d=[],thirdPartyCloudStorage_p=null,thirdPartyCloudStorage_m=!0)}else thirdPartyCloudStorage_p([],{errorCode:E.INTERNAL_ERROR,message:"data received is null"}),thirdPartyCloudStorage_d=[],thirdPartyCloudStorage_p=null,thirdPartyCloudStorage_m=!0}function thirdPartyCloudStorage_C(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.thirdPartyCloudStorage)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/settings.js
const settings_l="v1";function settings_c(t){pagesHelpers_T(telemetry_s(settings_l,"settings.setValidityState"),t)}function settings_f(e){internalAPIs_m(runtime_g,constants_a.content,constants_a.settings,constants_a.remove,constants_a.sidePanel),pagesHelpers_C(telemetry_s(settings_l,"settings.getSettings")).then((t=>{e(t)}))}function settings_p(e,n){internalAPIs_m(runtime_g,constants_a.content,constants_a.settings,constants_a.sidePanel);const a=null!=n?n:utils_o();pagesHelpers_L(telemetry_s(settings_l,"settings.setSettings"),e).then((()=>{a(!0)})).catch((t=>{a(!1,t.message)}))}function settings_u(t){config_N(telemetry_s(settings_l,"settings.registerOnSaveHandler"),t)}function settings_j(t){config_w(telemetry_s(settings_l,"settings.registerOnRemoveHandler"),t)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/internal/marketplaceUtils.js
function marketplaceUtils_o(r){try{return r.cartItems=marketplaceUtils_s(r.cartItems),r}catch(r){throw new Error("Error deserializing cart")}}function marketplaceUtils_s(r){return r.map((r=>{if(r.imageURL){const e=new URL(r.imageURL);r.imageURL=e}return r.accessories&&(r.accessories=marketplaceUtils_s(r.accessories)),r}))}const marketplaceUtils_i=e=>{try{return e.map((e=>{const{imageURL:t,accessories:o}=e,s=tslib_es6_t(e,["imageURL","accessories"]),n=Object.assign({},s);return t&&(n.imageURL=t.href),o&&(n.accessories=marketplaceUtils_i(o)),n}))}catch(r){throw new Error("Error serializing cart items")}};function marketplaceUtils_n(r){if(!Array.isArray(r)||0===r.length)throw new Error("cartItems must be a non-empty array");for(const e of r)marketplaceUtils_c(e),marketplaceUtils_a(e.accessories)}function marketplaceUtils_a(r){if(null!=r){if(!Array.isArray(r)||0===r.length)throw new Error("CartItem.accessories must be a non-empty array");for(const e of r){if(e.accessories)throw new Error("Item in CartItem.accessories cannot have accessories");marketplaceUtils_c(e)}}}function marketplaceUtils_c(r){if(!r.id)throw new Error("cartItem.id must not be empty");if(!r.name)throw new Error("cartItem.name must not be empty");marketplaceUtils_u(r.price),marketplaceUtils_f(r.quantity)}function marketplaceUtils_m(r){if(null!=r){if(!r)throw new Error("id must not be empty");if(!1===validate_e(r))throw new Error("id must be a valid UUID")}}function marketplaceUtils_u(r){if("number"!=typeof r||r<0)throw new Error(`price ${r} must be a number not less than 0`);if(parseFloat(r.toFixed(3))!==r)throw new Error(`price ${r} must have at most 3 decimal places`)}function marketplaceUtils_f(r){if("number"!=typeof r||r<=0||parseInt(r.toString())!==r)throw new Error(`quantity ${r} must be an integer greater than 0`)}function marketplaceUtils_p(r){if(!Object.values(marketplace_f).includes(r))throw new Error(`cartStatus ${r} is not valid`)}

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/public/marketplace.js
const marketplace_l="v2",marketplace_u={majorVersion:1,minorVersion:1};var marketplace_p,marketplace_f;function marketplace_I(){if(internalAPIs_m(runtime_g,constants_a.content,constants_a.task),!marketplace_h())throw constants_m;return communication_P(telemetry_s(marketplace_l,"marketplace.getCart"),"marketplace.getCart",marketplace_u).then(marketplaceUtils_o)}function marketplace_v(o){if(internalAPIs_m(runtime_g,constants_a.content,constants_a.task),!marketplace_h())throw constants_m;if(!o)throw new Error("addOrUpdateCartItemsParams must be provided");return marketplaceUtils_m(null==o?void 0:o.cartId),marketplaceUtils_n(null==o?void 0:o.cartItems),communication_P(telemetry_s(marketplace_l,"marketplace.addOrUpdateCartItems"),"marketplace.addOrUpdateCartItems",Object.assign(Object.assign({},o),{cartItems:marketplaceUtils_i(o.cartItems),cartVersion:marketplace_u})).then(marketplaceUtils_o)}function marketplace_C(n){if(internalAPIs_m(runtime_g,constants_a.content,constants_a.task),!marketplace_h())throw constants_m;if(!n)throw new Error("removeCartItemsParams must be provided");if(marketplaceUtils_m(null==n?void 0:n.cartId),!Array.isArray(null==n?void 0:n.cartItemIds)||0===(null==n?void 0:n.cartItemIds.length))throw new Error("cartItemIds must be a non-empty array");return communication_P(telemetry_s(marketplace_l,"marketplace.removeCartItems"),"marketplace.removeCartItems",Object.assign(Object.assign({},n),{cartVersion:marketplace_u})).then(marketplaceUtils_o)}function marketplace_k(n){if(internalAPIs_m(runtime_g,constants_a.content,constants_a.task),!marketplace_h())throw constants_m;if(!n)throw new Error("updateCartStatusParams must be provided");return marketplaceUtils_m(null==n?void 0:n.cartId),marketplaceUtils_p(null==n?void 0:n.cartStatus),communication_P(telemetry_s(marketplace_l,"marketplace.updateCartStatus"),"marketplace.updateCartStatus",Object.assign(Object.assign({},n),{cartVersion:marketplace_u})).then(marketplaceUtils_o)}function marketplace_h(){return!(!internalAPIs_m(runtime_g)||!runtime_g.supports.marketplace)}!function(t){t.TACAdminUser="TACAdminUser",t.TeamsAdminUser="TeamsAdminUser",t.TeamsEndUser="TeamsEndUser"}(marketplace_p||(marketplace_p={})),function(t){t.Open="Open",t.Processing="Processing",t.Processed="Processed",t.Closed="Closed",t.Error="Error"}(marketplace_f||(marketplace_f={}));

;// CONCATENATED MODULE: ./node_modules/@microsoft/teams-js/dist/esm/packages/teams-js/src/index.js


;// CONCATENATED MODULE: ./src/apiWidgets.ts
var apiWidgets_awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};


// Keep newer widgets discoverable without requiring an upgrade of the bundled SDK.
const sdk = src_namespaceObject;
const sdkUnavailable = "Unavailable in the bundled TeamsJS SDK. Upgrade TeamsJS to enable this widget.";
const firstParty = "Internal API. Requires a Microsoft-owned app (isMicrosoftOwned: true).";
const dialogFrame = "Run inside a URL dialog opened by this app.";
function widget(config) {
    addModule(Object.assign(Object.assign({}, config), { initializedRequired: true, hasOutput: true }));
}
function jsonInput(name, value) {
    return { type: "object", name, defaultValue: JSON.stringify(value, null, 2) };
}
function textInput(name, value = "") {
    return { type: "string", name, defaultValue: value };
}
function report(output, result, voidMessage = "Completed") {
    return apiWidgets_awaiter(this, void 0, void 0, function* () {
        const value = yield result;
        output(value === undefined ? voidMessage : value);
    });
}
function listen(output, register) {
    output("Handler registered; waiting for an event.");
    register((value) => output({ receivedAt: new Date().toISOString(), value }));
}
function channelIdOrCurrent(value) {
    var _a;
    return apiWidgets_awaiter(this, void 0, void 0, function* () {
        if (value.trim()) {
            return value.trim();
        }
        const context = yield app_D();
        if (!((_a = context.channel) === null || _a === void 0 ? void 0 : _a.id)) {
            throw new Error("Enter a channel ID, or run this widget from a channel tab.");
        }
        return context.channel.id;
    });
}
function appIdOrCurrent(value) {
    return apiWidgets_awaiter(this, void 0, void 0, function* () {
        if (value.trim()) {
            return new appId_i(value.trim());
        }
        const context = yield app_D();
        if (!context.app.appId) {
            throw new Error("The current app ID is unavailable. Enter an app ID.");
        }
        return context.app.appId;
    });
}
function initializeApiWidgets(lifecycle) {
    var _a, _b, _c, _d, _e, _f;
    widget({
        name: "app.notifyExpectedFailure",
        description: "Reports an expected initialization failure to the host. This may change the host's loading/error UI.",
        inputs: [jsonInput("request", {
                reason: app_b.Other,
                message: "Expected failure from the SDK playground",
            })],
        action: (request, output) => report(output, app_E(request), "Notification sent (no host acknowledgement)."),
    });
    widget({
        name: "app.registerHostToAppPerformanceMetricsHandler",
        description: "Register, then run another API to inspect host-to-app message timing.",
        action: (output) => listen(output, app_M),
    });
    widget({
        name: "app.registerOnContextChangeHandler",
        description: "Internal API. Observe context updates while the tab remains mounted.",
        unavailableReason: sdk.app.registerOnContextChangeHandler ? undefined : sdkUnavailable,
        action: (output) => listen(output, sdk.app.registerOnContextChangeHandler),
    });
    widget({
        name: "app.lifecycle.registerBeforeSuspendOrTerminateHandler",
        description: "Requires host tab caching. Preserves this app's existing context-save and reload-on-unload behavior.",
        action: (output) => {
            lifecycle_i(() => apiWidgets_awaiter(this, void 0, void 0, function* () {
                try {
                    yield lifecycle.beforeSuspend();
                    output({ event: "beforeSuspendOrTerminate", receivedAt: new Date().toISOString() });
                }
                catch (error) {
                    console.error("Unable to prepare the tab for suspension.", error);
                    output(error);
                }
            }));
            output("Handler registered; navigate away to exercise suspension or termination.");
        },
    });
    widget({
        name: "app.lifecycle.registerOnResumeHandler",
        description: "Requires host tab caching. Preserves re-navigation and the app's normal load notifications.",
        action: (output) => {
            lifecycle_a((context) => {
                output({ event: "resume", entityId: context.entityId, contentUrl: context.contentUrl.href });
                lifecycle.onResume(context);
            });
            output("Handler registered; return to this tab after it has been suspended.");
        },
    });
    widget({
        name: "appInstallDialog.openAppInstallDialog",
        isSupported: appInstallDialog_s,
        inputs: [textInput("appId (blank = current app)")],
        action: (appId, output) => apiWidgets_awaiter(this, void 0, void 0, function* () { return report(output, appInstallDialog_p({ appId: (yield appIdOrCurrent(appId)).toString() })); }),
    });
    widget({
        name: "chat.openChat",
        isSupported: chat_u,
        inputs: [jsonInput("request", { user: "", message: "Hello from the SDK playground" })],
        action: (request, output) => report(output, chat_a(request)),
    });
    const urlDialog = {
        url: new URL("frame.html?displayname=Dialog", window.location.href).href,
        title: "SDK playground dialog",
        size: { width: 600, height: 600 },
    };
    const adaptiveDialog = {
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
        isSupported: url_u,
        description: "Opens this playground as a dialog. Use the child dialog's messaging and submit widgets; results appear here.",
        inputs: [jsonInput("dialogInfo", urlDialog)],
        action: (info, output) => {
            output("Opening dialog; waiting for a message or submission.");
            url_a(info, (result) => output(Object.assign({ event: "submit" }, result)), (message) => output({ event: "messageFromDialog", message }));
        },
    });
    widget({
        name: "dialog.url.submit",
        isSupported: url_u,
        description: `${dialogFrame} Closes it and returns a result to the opener.`,
        inputs: [
            jsonInput("result", { message: "Hello from the dialog" }),
            jsonInput("appIds (empty = opener)", []),
        ],
        action: (result, appIds, output) => report(output, url_p(result, appIds.length ? appIds : undefined), "Submission sent."),
    });
    widget({
        name: "dialog.url.bot.open",
        isSupported: bot_e,
        description: "Requires a valid completionBotId for the bot that receives the submitted result.",
        inputs: [jsonInput("dialogInfo", Object.assign(Object.assign({}, urlDialog), { completionBotId: "" }))],
        action: (info, output) => {
            output("Opening bot dialog; waiting for a message or submission.");
            bot_l(info, (result) => output(Object.assign({ event: "submit" }, result)), (message) => output({ event: "messageFromDialog", message }));
        },
    });
    widget({
        name: "dialog.adaptiveCard.open",
        isSupported: adaptiveCard_f,
        inputs: [jsonInput("dialogInfo", adaptiveDialog)],
        action: (info, output) => {
            output("Opening Adaptive Card; waiting for submission.");
            adaptiveCard_l(info, output);
        },
    });
    widget({
        name: "dialog.adaptiveCard.bot.open",
        isSupported: adaptiveCard_bot_l,
        description: "Requires a valid completionBotId for the bot that receives the submitted result.",
        inputs: [jsonInput("dialogInfo", Object.assign(Object.assign({}, adaptiveDialog), { completionBotId: "" }))],
        action: (info, output) => {
            output("Opening bot Adaptive Card; waiting for submission.");
            bot_p(info, output);
        },
    });
    widget({
        name: "dialog.update.resize",
        isSupported: update_p,
        description: dialogFrame,
        inputs: [jsonInput("size", { width: 700, height: 600 })],
        action: (size, output) => report(output, update_n(size), "Resize requested (no host acknowledgement)."),
    });
    widget({
        name: "dialog.url.parentCommunication.registerOnMessageFromParent",
        isSupported: parentCommunication_p,
        description: `${dialogFrame} Register before sending a message from the opener.`,
        action: (output) => listen(output, parentCommunication_u),
    });
    widget({
        name: "dialog.url.parentCommunication.sendMessageToDialog",
        isSupported: parentCommunication_p,
        description: "Run in the opener after opening a URL dialog and registering its parent-message handler.",
        inputs: [jsonInput("message", { message: "Hello from the opener" })],
        action: (message, output) => report(output, parentCommunication_g(message), "Message sent (no host acknowledgement)."),
    });
    widget({
        name: "dialog.url.parentCommunication.sendMessageToParentFromDialog",
        isSupported: parentCommunication_p,
        description: `${dialogFrame} The message appears in the opener's dialog.url.open output.`,
        inputs: [jsonInput("message", { message: "Hello from the dialog" })],
        action: (message, output) => report(output, parentCommunication_d(message), "Message sent (no host acknowledgement)."),
    });
    widget({
        name: "geoLocation.getCurrentLocation",
        isSupported: geoLocation_u,
        description: "Requires the host's location feature and the user's location permission.",
        action: (output) => report(output, geoLocation_c()),
    });
    widget({
        name: "geoLocation.hasPermission",
        isSupported: geoLocation_u,
        action: (output) => report(output, geoLocation_p()),
    });
    widget({
        name: "geoLocation.map.chooseLocation",
        isSupported: map_m,
        action: (output) => report(output, map_a()),
    });
    widget({
        name: "geoLocation.map.showLocation",
        isSupported: map_m,
        description: "Paste a location returned by chooseLocation or getCurrentLocation.",
        inputs: [jsonInput("location", { latitude: 0, longitude: 0 })],
        action: (location, output) => report(output, map_c(location)),
    });
    widget({
        name: "media.hasPermission",
        description: "Checks media permission using the host permission service.",
        action: (output) => report(output, media_q()),
    });
    widget({
        name: "pages.currentApp.navigateTo",
        isSupported: currentApp_g,
        inputs: [jsonInput("params", { pageId: "", subPageId: "" })],
        action: (params, output) => report(output, currentApp_o(params)),
    });
    widget({
        name: "pages.currentApp.navigateToDefaultPage",
        isSupported: currentApp_g,
        action: (output) => report(output, currentApp_p()),
    });
    widget({
        name: "pages.tabs.navigateToTab",
        isSupported: tabs_m,
        description: "Paste a TabInstance from the existing getTabInstances widget.",
        inputs: [jsonInput("tabInstance", { tabName: "", entityId: "", channelId: "", teamId: "" })],
        action: (tab, output) => report(output, tabs_p(tab)),
    });
    widget({
        name: "profile.showProfile",
        isSupported: profile_l,
        description: "Leave the UPN blank to show the current user's profile. The card is anchored to this widget's button.",
        inputs: [textInput("userPrincipalName (blank = current user)")],
        action: (upn, output) => apiWidgets_awaiter(this, void 0, void 0, function* () {
            var _g;
            const identifiers = upn.trim() ? { Upn: upn.trim() } : { AadObjectId: (_g = (yield app_D()).user) === null || _g === void 0 ? void 0 : _g.id };
            if (!identifiers.Upn && !identifiers.AadObjectId) {
                throw new Error("The current user ID is unavailable. Enter a user principal name.");
            }
            const target = document.getElementById("button-profile.showProfile");
            yield report(output, profile_s({
                persona: { identifiers },
                targetElementBoundingRect: target.getBoundingClientRect(),
                triggerType: "Press",
            }));
        }),
    });
    widget({
        name: "search.unregisterHandlers",
        isSupported: search_d,
        description: "Clears the handlers installed by search.registerHandlers. Search requires SearchQuery.Read.User in the manifest.",
        action: (output) => report(output, search_p(), "Search handlers unregistered."),
    });
    widget({
        name: "mouseRelay.enableMouseRelayCapability",
        description: "Desktop only. Relays mouse navigation buttons to the host.",
        isSupported: (_a = sdk.mouseRelay) === null || _a === void 0 ? void 0 : _a.isSupported,
        unavailableReason: ((_b = sdk.mouseRelay) === null || _b === void 0 ? void 0 : _b.enableMouseRelayCapability) ? undefined : sdkUnavailable,
        action: (output) => report(output, sdk.mouseRelay.enableMouseRelayCapability(), "Mouse relay enabled."),
    });
    widget({
        name: "mouseRelay.disableMouseRelayCapability",
        description: "Desktop only. Stops relaying mouse navigation buttons.",
        isSupported: (_c = sdk.mouseRelay) === null || _c === void 0 ? void 0 : _c.isSupported,
        unavailableReason: ((_d = sdk.mouseRelay) === null || _d === void 0 ? void 0 : _d.disableMouseRelayCapability) ? undefined : sdkUnavailable,
        action: (output) => report(output, sdk.mouseRelay.disableMouseRelayCapability(), "Mouse relay disabled."),
    });
    widget({
        name: "shortcutRelay.enableShortcutRelayCapability",
        description: "Relays host keyboard shortcuts while focus is inside the tab.",
        isSupported: (_e = sdk.shortcutRelay) === null || _e === void 0 ? void 0 : _e.isSupported,
        unavailableReason: ((_f = sdk.shortcutRelay) === null || _f === void 0 ? void 0 : _f.enableShortcutRelayCapability) ? undefined : sdkUnavailable,
        action: (output) => report(output, sdk.shortcutRelay.enableShortcutRelayCapability(), "Keyboard shortcut relay enabled."),
    });
    widget({
        name: "logs.registerGetLogHandler",
        isSupported: logs_p,
        description: `${firstParty} Requires enableLoggingAPIs. Register, then collect diagnostic logs through Teams.`,
        inputs: [textInput("log content", "SDK playground diagnostic log")],
        action: (content, output) => {
            logs_l(() => {
                output({ event: "log.request", returnedCharacters: content.length, receivedAt: new Date().toISOString() });
                return content;
            });
            output("Log handler registered; waiting for the host to request logs.");
        },
    });
    widget({
        name: "messageChannels.telemetry.getTelemetryPort",
        isSupported: messageChannels_telemetry_u,
        description: `${firstParty} Requests the host telemetry MessagePort without sending test telemetry or closing the SDK-cached port.`,
        action: (output) => apiWidgets_awaiter(this, void 0, void 0, function* () {
            const port = yield telemetry_p();
            output({ receivedMessagePort: port instanceof MessagePort });
        }),
    });
    widget({
        name: "store.openFullStore",
        isSupported: store_m,
        description: `${firstParty} Opens the Teams app store, not marketplace.`,
        inputs: [jsonInput("params", {})],
        action: (params, output) => report(output, store_c(params)),
    });
    widget({
        name: "store.openAppDetail",
        isSupported: store_m,
        description: firstParty,
        inputs: [textInput("appId (blank = current app)")],
        action: (appId, output) => apiWidgets_awaiter(this, void 0, void 0, function* () { return report(output, store_d({ appId: yield appIdOrCurrent(appId) })); }),
    });
    widget({
        name: "store.openInContextStore",
        isSupported: store_m,
        description: firstParty,
        inputs: [
            jsonInput("params", {
                appCapability: "Tab",
                installationScope: "Personal",
            }),
            jsonInput("filteredOutAppIds", []),
        ],
        action: (params, appIds, output) => report(output, store_f(Object.assign(Object.assign({}, params), { filteredOutAppIds: appIds.map((id) => new appId_i(id)) }))),
    });
    widget({
        name: "store.openSpecificStore",
        isSupported: store_m,
        description: firstParty,
        inputs: [jsonInput("params", { collectionId: "" })],
        action: (params, output) => report(output, store_a(params)),
    });
    widget({
        name: "files.getExternalProviders",
        description: `${firstParty} Provider availability depends on host and tenant settings.`,
        inputs: [{ type: "boolean", name: "excludeAddedProviders", defaultValue: false }],
        action: (exclude, output) => new Promise((resolve, reject) => {
            files_h(exclude, (error, providers) => {
                if (error) {
                    reject(error);
                }
                else {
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
        action: (channelId, output) => apiWidgets_awaiter(this, void 0, void 0, function* () {
            const id = yield channelIdOrCurrent(channelId);
            return new Promise((resolve, reject) => {
                files_S(id, (error, folders) => {
                    if (error) {
                        reject(error);
                    }
                    else {
                        output(folders);
                        resolve();
                    }
                });
            });
        }),
    });
    const folder = {
        id: "",
        title: "",
        folderId: "",
        providerType: files_s.Sharepoint,
        providerCode: files_a.SharePoint,
        ownerDisplayName: "",
    };
    widget({
        name: "files.getCloudStorageFolderContents",
        description: `${firstParty} Paste a folder returned by getCloudStorageFolders, or a subdirectory returned here.`,
        inputs: [jsonInput("folder", folder), textInput("providerCode", files_a.SharePoint)],
        action: (value, provider, output) => new Promise((resolve, reject) => {
            files_v(value, provider, (error, items) => {
                if (error) {
                    reject(error);
                }
                else {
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
        action: (channelId, output) => apiWidgets_awaiter(this, void 0, void 0, function* () {
            const id = yield channelIdOrCurrent(channelId);
            return new Promise((resolve, reject) => {
                files_C(id, (error, isFolderAdded, folders) => {
                    if (error) {
                        reject(error);
                    }
                    else {
                        output({ isFolderAdded, folders });
                        resolve();
                    }
                });
            });
        }),
    });
    widget({
        name: "files.deleteCloudStorageFolder",
        description: `${firstParty} Removes a folder association from the channel. Paste a folder returned by getCloudStorageFolders.`,
        inputs: [
            channelInput(),
            jsonInput("folderToDelete", folder),
            { type: "boolean", name: "Confirm removal from the channel", defaultValue: false },
        ],
        action: (channelId, value, confirmed, output) => apiWidgets_awaiter(this, void 0, void 0, function* () {
            if (!confirmed) {
                throw new Error("Confirm removal from the channel before deleting the folder association.");
            }
            const id = yield channelIdOrCurrent(channelId);
            return new Promise((resolve, reject) => {
                files_w(id, value, (error, isFolderDeleted) => {
                    if (error) {
                        reject(error);
                    }
                    else {
                        output({ isFolderDeleted });
                        resolve();
                    }
                });
            });
        }),
    });
    widget({
        name: "files.openCloudStorageFile",
        description: `${firstParty} Paste a file returned by getCloudStorageFolderContents. No host acknowledgement is available.`,
        inputs: [
            jsonInput("file", {
                id: "", title: "", isSubdirectory: false, type: "", lastModifiedTime: "", size: 0, objectUrl: "",
            }),
            textInput("providerCode", files_a.SharePoint),
            textInput("fileOpenPreference (web or inline)", n.Web),
        ],
        action: (file, provider, preference, output) => {
            if (preference !== n.Web && preference !== n.Inline) {
                throw new Error("fileOpenPreference must be web or inline.");
            }
            files_F(file, provider, preference);
            output("Open-file request sent (no host acknowledgement).");
        },
    });
    widget({
        name: "registerUserSettingsChangeHandler",
        namespace: "app",
        description: "Internal API. Register, then change the Teams theme or file-open preference.",
        inputs: [jsonInput("settingTypes", [
                private_interfaces_i.theme,
                private_interfaces_i.fileOpenPreference,
            ])],
        action: (settingTypes, output) => {
            privateAPIs_f(settingTypes, (settingType, value) => {
                output({ settingType, value, receivedAt: new Date().toISOString() });
            });
            output("User-settings handler registered; waiting for a change.");
        },
    });
}

;// CONCATENATED MODULE: ./src/app.ts
var app_awaiter = (undefined && undefined.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};




const renderPage = (params, displayName, renderBasicPage = false) => {
    console.log(`>>>>> Test tab app on ${window.location.href}`);
    try {
        // Map cloud parameter to extra origins
        const cloudOriginMap = {
            'FR': 'https://teams.sovcloud.fr',
            'DE': 'https://teams.sovcloud.de',
            'CN': 'https://teams.microsoftonline.cn'
        };
        const cloudParam = params.get("cloud");
        const validOrigins = [];
        if (cloudParam && cloudOriginMap[cloudParam.toUpperCase()]) {
            validOrigins.push(cloudOriginMap[cloudParam.toUpperCase()]);
            console.log(`Adding valid origin for cloud: ${cloudParam} -> ${cloudOriginMap[cloudParam.toUpperCase()]}`);
        }
        app_L(validOrigins.length > 0 ? validOrigins : undefined)
            .then(() => {
            initializeTheme().catch((err) => {
                console.error("Unable to initialize the Teams theme.", err);
            });
            registerAppCachingHandlers();
            setStageViewDefaultInput();
            // This tests a specific scenario where the tab is reloaded on unload
            handleReloadOnUnload(privateAPIs_c);
        });
        const simulateTimeout = params.get("simulateTimeout");
        const simulateFailure = params.get("simulateFailure");
        if (!simulateTimeout && !simulateFailure) {
            app_k();
        }
        if (displayName) {
            document.title = displayName;
            const heading = document.getElementById("pageDisplayName");
            if (heading) {
                heading.innerText = displayName;
            }
        }
        if (renderBasicPage) {
            initializeBaseModulesForVisualTests();
        }
        else {
            initializeAppModules();
        }
        if (simulateTimeout) {
            console.log("Simulating timeout by not calling notifySuccess");
        }
        else if (simulateFailure) {
            app_V({
                reason: app_O.Other
            });
        }
        else {
            app_U();
        }
    }
    catch (err) {
        console.error(`Failed during app initialization. Error: ${err.message || err}`);
        app_V({
            reason: app_O.Other,
            message: err.message,
        });
    }
};
const setStageViewDefaultInput = () => {
    const stageViewInput = document.getElementById("input-stageView.open-0");
    if (!(stageViewInput instanceof HTMLTextAreaElement)) {
        return;
    }
    app_D()
        .then((context) => {
        const appId = context.app.appId;
        if (!(appId === null || appId === void 0 ? void 0 : appId.appIdAsString)) {
            console.error("Unable to set the stageView.open default because the app ID is unavailable.");
            return;
        }
        stageViewInput.value = JSON.stringify({
            appId: appId.appIdAsString,
            contentUrl: window.location.href,
            title: document.title,
        }, null, 2);
    })
        .catch((err) => {
        console.error(`Unable to set the stageView.open default. Error: ${err.message || err}`);
    });
};
const registerAppCachingHandlers = () => {
    teamsAPIs_u((readyToUnload) => {
        const result = beforeUnloadHandler(readyToUnload);
        return result;
    });
    teamsAPIs_p((data) => {
        loadHandler(data);
    });
};
const beforeUnloadHandler = (readyToUnload) => {
    prepareForUnload()
        .then(() => {
        if (appCacheMode !== 'ReloadOnUnload') {
            readyToUnload();
        }
    });
    return true;
};
const prepareForUnload = () => app_awaiter(void 0, void 0, void 0, function* () {
    const context = yield app_D();
    localStorage.setItem(LocalStorageContextKey, JSON.stringify(context));
    if (appCacheMode === 'ReloadOnUnload') {
        console.log(`>>>>> Test tab app reloading page during unload state.`);
        localStorage.setItem(LocalStorageUnloadKey, 'true');
        window.location.reload();
        // The reloaded page sends readyToUnload; do not let the lifecycle API acknowledge it early.
        yield new Promise(() => { });
    }
});
const loadHandler = (data) => {
    printRecentLocalStoredAppContext();
    const url = new URL(data.contentUrl);
    if (url.href !== window.location.href) {
        window.location.replace(url.href);
        return;
    }
    const params = new URLSearchParams(url.search);
    const simulateTimeout = params.get("simulateTimeout");
    const simulateFailure = params.get("simulateFailure");
    const timeout = 1000;
    setTimeout(() => {
        if (simulateTimeout) {
            console.log("Simulating timeout by not calling notifySuccess");
        }
        else if (simulateFailure) {
            app_V({
                reason: app_O.Other
            });
        }
        else {
            app_U();
        }
    }, timeout);
};
const initializeBaseModulesForVisualTests = () => {
    addModule({
        name: "app.getContext",
        initializedRequired: true,
        hasOutput: true,
        action: function (output) {
            app_D().then(output);
        },
    });
};
const initializeAppModules = () => {
    var childWindow;
    let totalStates = 0;
    let attachmentArray;
    initialieCacheToggleButton();
    initializeDownloadLinks();
    outputTabRenderedLocation(publicAPIs_E);
    initializeApiWidgets({
        beforeSuspend: prepareForUnload,
        onResume: (context) => loadHandler({ entityId: context.entityId, contentUrl: context.contentUrl.href }),
    });
    addModule({
        name: "hasStorageAccess",
        initializedRequired: true,
        hasOutput: true,
        onClick: () => app_awaiter(void 0, void 0, void 0, function* () {
            const perm = yield document.hasStorageAccess();
            console.log(perm);
            return perm;
        }),
    });
    addModule({
        name: "popOut",
        initializedRequired: true,
        hasOutput: true,
        onClick: () => {
            window.open(window.location.href);
        },
    });
    addModule({
        name: "setUnpartitionedCookie",
        initializedRequired: true,
        hasOutput: true,
        onClick: () => app_awaiter(void 0, void 0, void 0, function* () {
            document.cookie = document.cookie + `myCookie${Math.random() % 100}=helloworld`;
            return document.cookie;
        }),
    });
    addModule({
        name: "readUnpartitionedCookie",
        initializedRequired: true,
        hasOutput: true,
        onClick: () => app_awaiter(void 0, void 0, void 0, function* () {
            console.log(document.cookie);
            return document.cookie;
        }),
    });
    addModule({
        name: "requestStorageAccess",
        initializedRequired: true,
        hasOutput: true,
        onClick: () => app_awaiter(void 0, void 0, void 0, function* () {
            const perm = yield document.requestStorageAccess();
            console.log(perm);
            return perm;
        }),
    });
    // Local Network Access Permission Testing Widgets
    addModule({
        name: "localNetworkAccess.queryPermission",
        initializedRequired: true,
        hasOutput: true,
        onClick: () => app_awaiter(void 0, void 0, void 0, function* () {
            try {
                if (!navigator.permissions) {
                    return JSON.stringify({
                        error: "Permissions API not supported",
                        supported: false,
                        message: "Your browser does not support the Permissions API"
                    }, null, 2);
                }
                const result = yield navigator.permissions.query({
                    name: "local-network-access"
                });
                return JSON.stringify({
                    state: result.state,
                    timestamp: new Date().toISOString(),
                    supported: true,
                    message: `Permission state: ${result.state}`
                }, null, 2);
            }
            catch (error) {
                return JSON.stringify({
                    error: error.message || "Unknown error",
                    supported: false,
                    message: "local-network-access permission is not supported in this browser. Supported in Chrome 142+ and Edge 142+."
                }, null, 2);
            }
        }),
    });
    addModule({
        name: "localNetworkAccess.testLocalhost",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "string",
                name: "Port",
                defaultValue: "8080",
            },
        ],
        onClick: (port) => app_awaiter(void 0, void 0, void 0, function* () {
            const startTime = performance.now();
            try {
                const portNum = parseInt(port, 10);
                if (isNaN(portNum) || portNum < 1 || portNum > 65535) {
                    return JSON.stringify({
                        error: "Invalid port number",
                        message: "Port must be a number between 1 and 65535"
                    }, null, 2);
                }
                const url = `http://localhost:${portNum}`;
                // targetAddressSpace is a Chrome-specific option
                const response = yield fetch(url, {
                    mode: 'cors',
                    targetAddressSpace: 'private'
                });
                const duration = Math.round(performance.now() - startTime);
                const headers = {};
                response.headers.forEach((value, key) => {
                    headers[key] = value;
                });
                return JSON.stringify({
                    success: true,
                    url: url,
                    status: response.status,
                    statusText: response.statusText,
                    headers: headers,
                    duration: `${duration}ms`,
                    timestamp: new Date().toISOString(),
                    message: "Request successful! The permission was granted and the server responded."
                }, null, 2);
            }
            catch (error) {
                const duration = Math.round(performance.now() - startTime);
                return JSON.stringify({
                    success: false,
                    error: error.message || "Unknown error",
                    errorType: error.name || "Error",
                    duration: `${duration}ms`,
                    timestamp: new Date().toISOString(),
                    troubleshooting: {
                        permissionDenied: "If permission was denied, you may need to reset it in browser settings",
                        serverNotRunning: "Make sure a server is running on localhost:" + port,
                        corsIssue: "The server must send 'Access-Control-Allow-Origin' and 'Access-Control-Allow-Private-Network: true' headers"
                    }
                }, null, 2);
            }
        }),
    });
    addModule({
        name: "localNetworkAccess.testPrivateIP",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "string",
                name: "IP Address",
                defaultValue: "192.168.1.1",
            },
            {
                type: "string",
                name: "Port",
                defaultValue: "80",
            },
        ],
        onClick: (ipAddress, port) => app_awaiter(void 0, void 0, void 0, function* () {
            const startTime = performance.now();
            try {
                // Validate IP address format
                const ipRegex = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/;
                const match = ipAddress.match(ipRegex);
                if (!match) {
                    return JSON.stringify({
                        error: "Invalid IP address format",
                        message: "IP address must be in the format: xxx.xxx.xxx.xxx"
                    }, null, 2);
                }
                const octets = match.slice(1).map(Number);
                if (octets.some(octet => octet > 255)) {
                    return JSON.stringify({
                        error: "Invalid IP address",
                        message: "Each octet must be between 0 and 255"
                    }, null, 2);
                }
                // Identify IP range type
                let ipRangeType = "unknown";
                if (octets[0] === 10) {
                    ipRangeType = "Class A Private (10.0.0.0/8)";
                }
                else if (octets[0] === 172 && octets[1] >= 16 && octets[1] <= 31) {
                    ipRangeType = "Class B Private (172.16.0.0/12)";
                }
                else if (octets[0] === 192 && octets[1] === 168) {
                    ipRangeType = "Class C Private (192.168.0.0/16)";
                }
                else if (octets[0] === 169 && octets[1] === 254) {
                    ipRangeType = "Link-local (169.254.0.0/16)";
                }
                else if (octets[0] === 127) {
                    ipRangeType = "Loopback (127.0.0.0/8)";
                }
                const portNum = parseInt(port, 10);
                if (isNaN(portNum) || portNum < 1 || portNum > 65535) {
                    return JSON.stringify({
                        error: "Invalid port number",
                        message: "Port must be a number between 1 and 65535"
                    }, null, 2);
                }
                const url = `http://${ipAddress}:${portNum}`;
                // targetAddressSpace is a Chrome-specific option
                const response = yield fetch(url, {
                    mode: 'cors',
                    targetAddressSpace: 'private'
                });
                const duration = Math.round(performance.now() - startTime);
                const headers = {};
                response.headers.forEach((value, key) => {
                    headers[key] = value;
                });
                return JSON.stringify({
                    success: true,
                    url: url,
                    ipAddress: ipAddress,
                    ipRangeType: ipRangeType,
                    status: response.status,
                    statusText: response.statusText,
                    headers: headers,
                    duration: `${duration}ms`,
                    timestamp: new Date().toISOString(),
                    message: "Request successful! The permission was granted and the device responded."
                }, null, 2);
            }
            catch (error) {
                const duration = Math.round(performance.now() - startTime);
                return JSON.stringify({
                    success: false,
                    error: error.message || "Unknown error",
                    errorType: error.name || "Error",
                    duration: `${duration}ms`,
                    timestamp: new Date().toISOString(),
                    troubleshooting: {
                        permissionDenied: "If permission was denied, you may need to reset it in browser settings",
                        deviceNotReachable: "Make sure the device at " + ipAddress + " is online and reachable",
                        firewallBlocking: "Check if firewall is blocking the connection",
                        corsIssue: "The device must send 'Access-Control-Allow-Origin' and 'Access-Control-Allow-Private-Network: true' headers"
                    }
                }, null, 2);
            }
        }),
    });
    addModule({
        name: "localNetworkAccess.testCustomURL",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "string",
                name: "URL",
                defaultValue: "http://localhost:3000/api/health",
            },
            {
                type: "string",
                name: "Method",
                defaultValue: "GET",
            },
        ],
        onClick: (url, method) => app_awaiter(void 0, void 0, void 0, function* () {
            const startTime = performance.now();
            try {
                // Validate URL format
                let urlObj;
                try {
                    urlObj = new URL(url);
                }
                catch (_a) {
                    return JSON.stringify({
                        error: "Invalid URL format",
                        message: "Please provide a valid URL (e.g., http://localhost:3000)"
                    }, null, 2);
                }
                // Check if URL is local/private
                const hostname = urlObj.hostname;
                let isLocal = false;
                let addressType = "public";
                if (hostname === "localhost" || hostname === "127.0.0.1" || hostname === "::1") {
                    isLocal = true;
                    addressType = "localhost";
                }
                else {
                    const ipRegex = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/;
                    const match = hostname.match(ipRegex);
                    if (match) {
                        const octets = match.slice(1).map(Number);
                        if (octets[0] === 10 ||
                            (octets[0] === 172 && octets[1] >= 16 && octets[1] <= 31) ||
                            (octets[0] === 192 && octets[1] === 168) ||
                            (octets[0] === 169 && octets[1] === 254)) {
                            isLocal = true;
                            addressType = "private IP";
                        }
                    }
                }
                const validMethods = ["GET", "POST", "PUT", "DELETE", "PATCH", "HEAD", "OPTIONS"];
                const upperMethod = method.toUpperCase();
                if (!validMethods.includes(upperMethod)) {
                    return JSON.stringify({
                        error: "Invalid HTTP method",
                        message: `Method must be one of: ${validMethods.join(", ")}`
                    }, null, 2);
                }
                // targetAddressSpace is a Chrome-specific option
                const response = yield fetch(url, {
                    method: upperMethod,
                    mode: 'cors',
                    targetAddressSpace: isLocal ? 'private' : undefined
                });
                const duration = Math.round(performance.now() - startTime);
                const headers = {};
                response.headers.forEach((value, key) => {
                    headers[key] = value;
                });
                const contentType = response.headers.get("content-type") || "";
                let bodyPreview = "";
                try {
                    const text = yield response.text();
                    bodyPreview = text.length > 500 ? text.substring(0, 500) + "... (truncated)" : text;
                }
                catch (_b) {
                    bodyPreview = "(unable to read response body)";
                }
                return JSON.stringify({
                    success: true,
                    url: url,
                    method: upperMethod,
                    isLocalAddress: isLocal,
                    addressType: addressType,
                    status: response.status,
                    statusText: response.statusText,
                    headers: headers,
                    contentType: contentType,
                    bodyPreview: bodyPreview,
                    duration: `${duration}ms`,
                    timestamp: new Date().toISOString(),
                    message: "Request successful!"
                }, null, 2);
            }
            catch (error) {
                const duration = Math.round(performance.now() - startTime);
                return JSON.stringify({
                    success: false,
                    error: error.message || "Unknown error",
                    errorType: error.name || "Error",
                    duration: `${duration}ms`,
                    timestamp: new Date().toISOString(),
                    troubleshooting: {
                        permissionDenied: "If accessing local/private address, permission may have been denied",
                        serverNotReachable: "Make sure the server is running and accessible",
                        corsIssue: "For local/private addresses, server must send 'Access-Control-Allow-Origin' and 'Access-Control-Allow-Private-Network: true' headers",
                        networkError: "Check your network connection and firewall settings"
                    }
                }, null, 2);
            }
        }),
    });
    addModule({
        name: "enablePrintCapability",
        initializedRequired: true,
        hasOutput: false,
        action: function () {
            teamsAPIs_m();
        },
    });
    addModule({
        name: "print",
        initializedRequired: true,
        hasOutput: false,
        action: function () {
            teamsAPIs_f();
        },
    });
    addModule({
        name: "app.getContext",
        initializedRequired: true,
        hasOutput: true,
        action: function (output) {
            app_D().then(output);
        },
    });
    addModule({
        name: "getContext",
        initializedRequired: true,
        hasOutput: true,
        action: function (output) {
            publicAPIs_E(output);
        },
    });
    addModule({
        name: "getTabInstances",
        initializedRequired: true,
        hasOutput: true,
        action: function (output) {
            tabs_i()
                .then(output);
        },
    });
    addModule({
        name: "getMRUTabInstances",
        initializedRequired: true,
        hasOutput: true,
        action: function (output) {
            tabs_u()
                .then(output);
        },
    });
    addModule({
        name: "navigateCrossDomain",
        initializedRequired: true,
        inputs: [
            {
                type: "string",
                name: "url",
            },
        ],
        action: function (url) {
            pages_D(url);
        },
    });
    addModule({
        name: "pages.registerFocusEnterHandler",
        initializedRequired: true,
        hasOutput: true,
        action: function (output) {
            pages_N((navigateForward) => {
                if (navigateForward) {
                    output("Focus entered forward");
                }
                else {
                    output("Focus entered backward");
                }
                var searchInput = document.getElementById("searchInput");
                searchInput.focus();
            });
        }
    });
    addModule({
        name: "pages.returnFocus",
        initializedRequired: true,
        inputs: [
            {
                type: "boolean",
                name: "navigateForward",
            },
        ],
        action: function (navigateForward) {
            pages_w(navigateForward);
        },
    });
    addModule({
        name: "navigateCrossDomain",
        initializedRequired: true,
        inputs: [
            {
                type: "string",
                name: "url",
            },
        ],
        action: function (url) {
            pages_D(url);
        },
    });
    addModule({
        name: "registerOnThemeChangeHandler",
        initializedRequired: true,
        hasOutput: true,
        action: function (output) {
            registerThemeChangeHandler(output);
        },
    });
    addModule({
        name: "registerChangeSettingsHandler",
        initializedRequired: true,
        hasOutput: true,
        action: function (output) {
            config_H(function () {
                output("Change Settings Event recieved");
            });
        },
    });
    addModule({
        name: "registerAppButtonClickHandler",
        initializedRequired: true,
        hasOutput: true,
        action: function (output) {
            appButton_i(function () {
                output("Click event received");
            });
        },
    });
    addModule({
        name: "registerAppButtonHoverEnterHandler",
        initializedRequired: true,
        hasOutput: true,
        action: function (output) {
            appButton_s(function () {
                output(`Hover enter event received`);
            });
        },
    });
    addModule({
        name: "registerAppButtonHoverLeaveHandler",
        initializedRequired: true,
        hasOutput: true,
        action: function (output) {
            appButton_u(function () {
                output(`Hover leave event received`);
            });
        },
    });
    addModule({
        name: "shareDeepLink",
        initializedRequired: true,
        inputs: [
            {
                type: "object",
                name: "deepLinkParameters",
            },
        ],
        action: function (deepLinkParameters) {
            pages_E(deepLinkParameters);
        },
    });
    addModule({
        name: "executeDeepLink",
        initializedRequired: true,
        inputs: [
            {
                type: "string",
                name: "deepLink",
            },
        ],
        action: function (deepLink) {
            app_W(deepLink);
        },
    });
    addModule({
        name: "navigateToApp",
        initializedRequired: true,
        inputs: [
            {
                type: "object",
                name: "navigateToAppParameters",
            },
        ],
        action: (navigateToAppParameters) => {
            pages_G(navigateToAppParameters);
        },
    });
    addModule({
        name: "authentication.authenticate",
        initializedRequired: true,
        inputs: [
            {
                type: "string",
                name: "url",
            },
        ],
        hasOutput: true,
        action: function (url, output) {
            //TODO: Convert callback to promise, for more info, please refer to https://aka.ms/teamsfx-callback-to-promise.
            authentication_k({
                url: url,
            }).then((result) => {
                output("Success:" + result);
            }).catch((reason) => {
                output("Failure:" + reason);
            });
        },
    });
    addModule({
        name: "authentication_externalBrowser",
        initializedRequired: true,
        inputs: [
            {
                type: "boolean",
                name: "mockOAuth", // do not go to the actual oauth provider, for scenario testing purpose
            },
        ],
        hasOutput: true,
        action: function (mockOAuth, output) {
            //TODO: Convert callback to promise, for more info, please refer to https://aka.ms/teamsfx-callback-to-promise.
            authentication_k({
                url: `auth_start.html?oauthRedirectMethod={oauthRedirectMethod}&authId=${mockOAuth ? "1" : "{authId}"}&mockOAuth=${mockOAuth}&hostRedirectUrl={hostRedirectUrl}`,
                isExternal: true
            }).then((result) => {
                output("Success:" + result);
            }).catch((reason) => {
                output("Failure:" + reason);
            });
        },
    });
    addModule({
        name: "tasks.startTask and listen for task module messages",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "object",
                name: "taskInfo",
                defaultValue: '{"title": "Test Task Module", "height": "medium", "width": "medium", "url": "https://teams-test-tab.azurewebsites.net"}',
            },
        ],
        action: function (taskInfo, output) {
            childWindow = tasks_c(taskInfo);
            childWindow.addEventListener("message", function (message) {
                output("Message from task module: " + message);
                childWindow.postMessage("tab received - " + message);
            });
        },
    });
    addModule({
        name: "send message to Child Window(tab to task module)",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "string",
                name: "message",
            },
        ],
        action: function (message, output) {
            if (childWindow) {
                childWindow.postMessage(message);
            }
            else {
                output("child window not available");
            }
        },
    });
    addModule({
        name: "send message to parent Window(task module to tab)",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "string",
                name: "message",
            },
        ],
        action: function (message, output) {
            var parentWindow = appWindow_m.Instance;
            if (parentWindow) {
                parentWindow.postMessage(message);
                output("message sent to parent(tab)");
            }
            else {
                output("parent window not available");
            }
        },
    });
    addModule({
        name: "register listener for parent message(tab to task module)",
        initializedRequired: true,
        hasOutput: true,
        action: function (output) {
            var parentWindow = appWindow_m.Instance;
            if (parentWindow) {
                parentWindow.addEventListener("message", function (message) {
                    output("message from tab: " + message);
                });
            }
            else {
                output("parent window not available");
            }
        },
    });
    addModule({
        name: "downloadFile ShowNotificationOnly",
        initializedRequired: true,
        inputs: [
            {
                type: "object",
                name: "showNotificationParameters",
            },
        ],
        action: function (showNotificationParameters) {
            notifications_m(showNotificationParameters);
        },
    });
    addModule({
        name: "authentication.getAuthToken",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "object",
                name: "getAuthTokenParameters",
            },
        ],
        action: function (getAuthTokenParameters, output) {
            //TODO: Convert callback to promise, for more info, please refer to https://aka.ms/teamsfx-callback-to-promise.
            authentication_p(getAuthTokenParameters)
                .then((token) => {
                output("Success: " + token);
            }).catch((reason) => {
                output("Failure: " + reason);
            });
        },
    });
    addModule({
        name: "authentication.getUser",
        initializedRequired: true,
        hasOutput: true,
        action: function (output) {
            //TODO: Convert callback to promise, for more info, please refer to https://aka.ms/teamsfx-callback-to-promise.
            authentication_C()
                .then(output)
                .catch(output);
        },
    });
    addModule({
        name: "authentication.notifyFailure",
        initializedRequired: true,
        inputs: [
            {
                type: "string",
                name: "reason",
            },
        ],
        action: function (reason) {
            authentication_g(reason);
        },
    });
    addModule({
        name: "authentication.notifySuccess",
        initializedRequired: true,
        inputs: [
            {
                type: "string",
                name: "result",
            },
        ],
        action: function (result) {
            authentication_w(result);
        },
    });
    addModule({
        name: "settings.getSettings",
        initializedRequired: true,
        hasOutput: true,
        action: function (output) {
            pages_S().then(output);
        },
    });
    addModule({
        name: "settings.registerOnSaveHandler",
        initializedRequired: true,
        hasOutput: true,
        action: function (output) {
            config_S(function (saveEvent) {
                window.saveEvent = saveEvent;
                const configUrl = window.location.href;
                config_y({
                    websiteUrl: configUrl,
                    contentUrl: configUrl,
                    entityId: "tabconfig",
                    suggestedDisplayName: "Test Tab RegisterOnSave",
                }).then(() => {
                    output("SaveEvent recieved");
                });
            });
        },
    });
    addModule({
        name: "settings.registerOnSaveHandler.notifyFailure",
        initializedRequired: true,
        inputs: [
            {
                type: "string",
                name: "reason",
            },
        ],
        action: function (reason) {
            window.saveEvent &&
                window.saveEvent.notifyFailure(reason);
        },
    });
    addModule({
        name: "settings.registerOnSaveHandler.notifySuccess",
        initializedRequired: true,
        action: function () {
            window.saveEvent && window.saveEvent.notifySuccess();
        },
    });
    addModule({
        name: "settings.setSettings",
        initializedRequired: true,
        inputs: [
            {
                type: "object",
                name: "settings",
                defaultValue: '{"contentUrl": "https://teams-test-tab.azurewebsites.net/", "entityId": "someEntity", "websiteUrl": "https://teams-test-tab.azurewebsites.net/"}',
            },
        ],
        hasOutput: true,
        action: function (settings, output) {
            config_y(settings);
        },
    });
    addModule({
        name: "settings.setValidityState",
        initializedRequired: true,
        inputs: [
            {
                type: "boolean",
                name: "validityState",
            },
        ],
        action: function (validityState) {
            config_d(validityState);
        },
    });
    addModule({
        name: "settings.registerOnRemoveHandler",
        initializedRequired: true,
        hasOutput: true,
        action: function (output) {
            config_j(function (removeEvent) {
                window.removeEvent = removeEvent;
                output("RemoveEvent recieved");
            });
        },
    });
    addModule({
        name: "settings.registerOnRemoveHandler.notifyFailure",
        initializedRequired: true,
        inputs: [
            {
                type: "string",
                name: "reason",
            },
        ],
        action: function (reason) {
            window.removeEvent &&
                window.removeEvent.notifyFailure(reason);
        },
    });
    addModule({
        name: "settings.registerOnRemoveHandler.notifySuccess",
        initializedRequired: true,
        action: function () {
            window.removeEvent &&
                window.removeEvent.notifySuccess();
        },
    });
    addModule({
        name: "sendCustomMessage",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "string",
                name: "actionName",
            },
            {
                type: "object",
                name: "args",
                defaultValue: "[]",
            },
        ],
        action: function (actionName, args, output) {
            if (!Array.isArray(args)) {
                output("args must be a JSON array");
                return;
            }
            privateAPIs_c(actionName, args, (...responseArgs) => {
                output(responseArgs);
            });
        },
    });
    addModule({
        name: "openFilePreview",
        initializedRequired: true,
        inputs: [
            {
                type: "object",
                name: "filePreviewParameters",
            },
        ],
        action: function (filePreviewParameters) {
            privateAPIs_w(filePreviewParameters);
        },
    });
    addModule({
        name: "task.submitTask",
        initializedRequired: true,
        inputs: [
            {
                type: "string",
                name: "result",
            },
            {
                type: "string",
                name: "appId",
            },
        ],
        action: function (result, appId) {
            tasks_f(result, appId);
        },
    });
    addModule({
        name: "tasks.startTask",
        initializedRequired: true,
        inputs: [
            {
                type: "object",
                name: "taskInfo",
                defaultValue: '{"title": "Test Task Module", "height": "medium", "width": "medium", "url": "https://teams-test-tab.azurewebsites.net"}',
            },
        ],
        hasOutput: true,
        action: function (taskInfo, output) {
            tasks_c(taskInfo, (error, result) => {
                if (error) {
                    output("Error: " + error);
                }
                else {
                    output("Result: " + result);
                }
            });
        },
    });
    addModule({
        name: "tasks.updateTask",
        initializedRequired: true,
        inputs: [
            {
                type: "object",
                name: "taskInfo",
                defaultValue: '{"title": "Large Test Task Module", "height": "large", "width": "large"}',
            },
        ],
        action: function (taskInfo) {
            tasks_p(taskInfo);
        },
    });
    addModule({
        name: "downloadFile ShowNotificationOnly",
        initializedRequired: true,
        inputs: [
            {
                type: "object",
                name: "showNotificationParameters",
            },
        ],
        action: function (showNotificationParameters) {
            notifications_m(showNotificationParameters);
        },
    });
    addModule({
        name: "getChatMembers",
        initializedRequired: true,
        hasOutput: true,
        action: function (output) {
            conversations_u().then(output);
        },
    });
    addModule({
        name: "getUserJoinedTeams",
        initializedRequired: true,
        hasOutput: true,
        action: function (output) {
            joinedTeams_p()
                .then(output);
        },
    });
    addModule({
        name: "readyToUnload",
        initializedRequired: true,
        action: function () {
            window.readyToUnload && window.readyToUnload();
        },
    });
    addModule({
        name: "add states",
        initializedRequired: true,
        inputs: [
            {
                type: "boolean",
                name: "includeHistory",
                defaultValue: true,
            },
        ],
        hasOutput: true,
        action: function (includeHistory, output) {
            totalStates++;
            if (includeHistory) {
                window.history.pushState({ some: "state", id: totalStates }, "tab state" + totalStates, "/testTab");
            }
            output("total States: " + totalStates);
            let historyStates = totalStates;
            window.addEventListener("popstate", function (event) {
                historyStates--;
                output("onpopstate: back button clicked. total remaining state: " +
                    historyStates);
            }, false);
        },
    });
    addModule({
        name: "registerBackButtonHandler",
        initializedRequired: true,
        hasOutput: true,
        action: function (output) {
            output("total States: " + totalStates);
            backStack_u(function () {
                if (totalStates > 0) {
                    totalStates--;
                    output("back button clicked. total remaining state: " + totalStates);
                    return true;
                }
                return false;
            });
        },
    });
    addModule({
        name: "navigateBack",
        initializedRequired: true,
        action: function () {
            backStack_f();
        },
    });
    addModule({
        name: "returnFocus",
        initializedRequired: true,
        inputs: [
            {
                type: "boolean",
                name: "navigateForward",
            },
        ],
        action: function (navigateForward) {
            pages_w(navigateForward);
        },
    });
    addModule({
        name: "conversations.openConversation",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "object",
                name: "openConversationRequest",
            },
        ],
        action: function (openConversationRequest, output) {
            openConversationRequest.onStartConversation = (conversationResponse) => {
                output("Start Conversation Subentity Id " +
                    conversationResponse.subEntityId +
                    " Conversation Id: " +
                    conversationResponse.conversationId +
                    " Entity Id: " +
                    conversationResponse.entityId +
                    " Channel Id: " +
                    conversationResponse.channelId);
            };
            openConversationRequest.onCloseConversation = (conversationResponse) => {
                output("Start Conversation Subentity Id " +
                    conversationResponse.subEntityId +
                    " Conversation Id: " +
                    conversationResponse.conversationId +
                    " Entity Id: " +
                    conversationResponse.entityId +
                    " Channel Id: " +
                    conversationResponse.channelId);
            };
            try {
                conversations_d(openConversationRequest);
            }
            catch (e) {
                output("Error" + e);
            }
        },
    });
    addModule({
        name: "conversations.closeConversation",
        initializedRequired: true,
        action: function () {
            conversations_m();
        },
    });
    addModule({
        name: "captureImage",
        initializedRequired: true,
        hasOutput: true,
        action: (output) => {
            media_G((err, files) => {
                if (err) {
                    output(err);
                    return;
                }
                const file = files[0];
                let content = "";
                let len = 20;
                if (file.content) {
                    len = Math.min(len, file.content.length);
                    content = file.content.substr(0, len);
                }
                output("format: " +
                    file.format +
                    ", size: " +
                    file.size +
                    ", mimeType: " +
                    file.mimeType +
                    ", content: " +
                    content);
            });
        },
    });
    addModule({
        name: "selectMedia",
        initializedRequired: true,
        hasSelectMedia: true,
        inputs: [{
                type: "object",
                name: "mediaInputs",
                defaultValue: '{"mediaType":1,"maxMediaCount":5,"imageProps":{"sources":[1,2],"startMode":1,"ink":true,"cameraSwitcher":true,"textSticker":true,"enableFilter":false}}',
            }],
        action: (mediaInputs, output) => {
            media_$(mediaInputs, (error, attachments) => {
                if (error) {
                    if (error.message) {
                        alert(" ErrorCode: " + error.errorCode + error.message);
                    }
                    else {
                        alert(" ErrorCode: " + error.errorCode);
                    }
                }
                else if (attachments) {
                    let imageArr = [];
                    attachmentArray = attachments;
                    for (let i = 0; i < attachments.length; i++)
                        if (attachments[i].mimeType.includes("image")) {
                            console.log("***debug***attach", attachments[i]);
                            imageArr.push("data:" + attachments[i].mimeType + ";base64," + attachments[i].preview);
                            output(imageArr);
                        }
                }
            });
        }
    });
    addModule({
        name: "getMedia",
        initializedRequired: true,
        hasGetMedia: true,
        action: (output) => {
            if (attachmentArray == null || attachmentArray.length < 0) {
                alert("You haven't selected anything");
            }
            else {
                let mediaInput = attachmentArray[0];
                mediaInput.getMedia((error, blob) => {
                    if (blob) {
                        if (blob.type.includes("image")) {
                            output(URL.createObjectURL(blob));
                        }
                    }
                    if (error) {
                        if (error.message) {
                            alert(" ErrorCode: " + error.errorCode + error.message);
                        }
                        else {
                            alert(" ErrorCode: " + error.errorCode);
                        }
                    }
                });
            }
        }
    });
    addModule({
        name: "viewImagesWithId",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "object",
                name: "selectMediaInputs",
                defaultValue: '{"mediaType":1,"maxMediaCount":5,"imageProps":{"sources":[1,2],"startMode":1,"ink":true,"cameraSwitcher":true,"textSticker":true,"enableFilter":false}}',
            },
        ],
        action: (selectMediaInputs, output) => {
            media_$(selectMediaInputs, (err, medias) => {
                if (err) {
                    output(err);
                    return;
                }
                const urlList = [];
                for (let i = 0; i < medias.length; i++) {
                    const media = medias[i];
                    urlList.push({
                        value: media.content,
                        type: 1, //microsoftTeams.ImageUriType.ID
                    });
                }
                media_K(urlList, (gmErr) => {
                    if (gmErr) {
                        output(gmErr);
                        return;
                    }
                    output("Success");
                });
            });
        },
    });
    addModule({
        name: "viewImagesWithUrls",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "object",
                name: "imageUrls",
                defaultValue: '["https://www.w3schools.com/images/picture.jpg","https://www.w3schools.com/images/picture.jpg"]',
            },
        ],
        action: (imageUrls, output) => {
            const urlList = [];
            for (let i = 0; i < imageUrls.length; i++) {
                const imageUrl = imageUrls[i];
                urlList.push({
                    value: imageUrl,
                    type: 2, //microsoftTeams.ImageUriType.URL
                });
            }
            media_K(urlList, (err) => {
                if (err) {
                    output(err);
                    return;
                }
                output("Success");
            });
        },
    });
    addModule({
        name: "getLocation",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "object",
                name: "locationProps",
                defaultValue: '{"allowChooseLocation":true,"showMap":true}',
            },
        ],
        action: (locationProps, output) => {
            location_s(locationProps, (err, location) => {
                if (err) {
                    output(err);
                    return;
                }
                output(JSON.stringify(location));
            });
        },
    });
    addModule({
        name: "showLocation",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "object",
                name: "location",
                defaultValue: '{"latitude":17,"longitude":17}',
            },
        ],
        action: (location, output) => {
            location_f(location, (err, result) => {
                if (err) {
                    output(err);
                    return;
                }
                output(result);
            });
        },
    });
    addModule({
        name: "geoLocation.requestPermission",
        initializedRequired: true,
        hasOutput: true,
        action: function (output) {
            output(""); // Clear output
            geoLocation_f()
                .then((value) => output(`Consented: ${value}`))
                .catch((err) => output(err));
        },
    });
    addModule({
        name: "media.requestPermission",
        initializedRequired: true,
        hasOutput: true,
        action: function (output) {
            output(""); // Clear output
            media_H()
                .then((value) => output(`Consented: ${value}`))
                .catch((err) => output(err));
        },
    });
    addModule({
        name: "webStorage.isWebStorageClearedOnUserLogOut",
        initializedRequired: true,
        hasOutput: true,
        action: function (output) {
            output(""); // Clear output
            webStorage_a()
                .then((value) => output(`Response: ${value}`))
                .catch((err) => output(err));
        },
    });
    addModule({
        name: "hostEntity.tab.getAll",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "object",
                name: "hostEntityIds",
                defaultValue: '{"threadId":"threadId", "messageId":"messageId"}',
            }
        ],
        action: (hostEntityIds, output) => {
            tab_m(hostEntityIds)
                .then((result) => {
                output(JSON.stringify(result));
            })
                .catch((error) => {
                output(`Error Response: ${error}`);
            });
        },
    });
    addModule({
        name: "hostEntity.tab.reconfigure",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "object",
                name: "tab",
                defaultValue: '{}',
            },
            {
                type: "object",
                name: "hostEntityIds",
                defaultValue: '{"threadId":"threadId", "messageId":"messageId"}',
            }
        ],
        action: (tab, hostEntityIds, output) => {
            tab_b(tab, hostEntityIds)
                .then((result) => {
                output(JSON.stringify(result));
            })
                .catch((error) => {
                output(`Error Response: ${error}`);
            });
        },
    });
    addModule({
        name: "hostEntity.tab.rename",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "object",
                name: "tab",
                defaultValue: '{}',
            },
            {
                type: "object",
                name: "hostEntityIds",
                defaultValue: '{"threadId":"threadId", "messageId":"messageId"}',
            }
        ],
        action: (tab, hostEntityIds, output) => {
            tab_T(tab, hostEntityIds)
                .then((result) => {
                output(JSON.stringify(result));
            })
                .catch((error) => {
                output(`Error Response: ${error}`);
            });
        },
    });
    addModule({
        name: "hostEntity.tab.remove",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "object",
                name: "tab",
                defaultValue: '{}',
            },
            {
                type: "object",
                name: "hostEntityIds",
                defaultValue: '{"threadId":"threadId", "messageId":"messageId"}',
            }
        ],
        action: (tab, hostEntityIds, output) => {
            tab_w(tab, hostEntityIds)
                .then((result) => {
                output(`Response: ${result}`);
            })
                .catch((error) => {
                output(`Error Response: ${error}`);
            });
        },
    });
    addModule({
        name: "hostEntity.tab.AddAndConfigure",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "object",
                name: "hostEntityIds",
                defaultValue: '{"threadId":"threadId", "messageId":"messageId"}',
            },
            {
                type: "object",
                name: "appTypes",
                defaultValue: '[""]',
            },
        ],
        action: (hostEntityIds, appTypes, output) => {
            tab_f(hostEntityIds, appTypes)
                .then((result) => {
                output(JSON.stringify(result));
            })
                .catch((error) => {
                output(`Error Response: ${error}`);
            });
        },
    });
    addModule({
        name: "media.scanBarCode",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "object",
                name: "scanBarCodeConfig",
                defaultValue: '{"timeOutIntervalInSec":30}',
            },
        ],
        action: (scanBarCodeConfig, output) => {
            media_Q((err, result) => {
                if (err) {
                    output(err);
                    return;
                }
                output(result);
            }, scanBarCodeConfig);
        },
    });
    addModule({
        name: "call.startCall",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "object",
                name: "startCallParams",
                defaultValue: '{"requestedModalities":["audio"],"targets":["yudogan@microsoft.com"]}',
            },
        ],
        action: function (startCallParams, output) {
            call_c(startCallParams)
                .then(() => output("Success"))
                .catch((err) => output(`Error: ${err}`));
        },
    });
    addModule({
        name: "meeting.getMeetingDetails",
        initializedRequired: true,
        hasOutput: true,
        action: function (output) {
            meeting_w((err, meetingDetailsResponse) => {
                if (err) {
                    output(err);
                    return;
                }
                output(meetingDetailsResponse);
            });
        },
    });
    addModule({
        name: "meeting.shareAppContentToStage",
        initializedRequired: true,
        hasOutput: true,
        action: function (output) {
            meeting_P((err, result) => {
                if (err) {
                    output(err);
                    return;
                }
                output(result);
            }, window.location.href);
        },
    });
    addModule({
        name: "meeting.stopSharingAppContentToStage",
        initializedRequired: true,
        hasOutput: true,
        action: function (output) {
            meeting_q((err, result) => {
                if (err) {
                    output(err);
                    return;
                }
                output(result);
            });
        },
    });
    addModule({
        name: "meeting.getAppContentStageSharingState",
        initializedRequired: true,
        hasOutput: true,
        action: function (output) {
            meeting_T((err, appContentStageSharingState) => {
                if (err) {
                    output(err);
                    return;
                }
                output(appContentStageSharingState);
            });
        },
    });
    addModule({
        name: "meeting.getAppContentStageSharingCapabilities",
        initializedRequired: true,
        hasOutput: true,
        action: function (output) {
            meeting_j((err, appContentStageSharingCapabilities) => {
                if (err) {
                    output(err);
                    return;
                }
                output(appContentStageSharingCapabilities);
            });
        },
    });
    addModule({
        name: "monetization.openPurchaseExperience",
        initializedRequired: true,
        hasOutput: true,
        action: function (output) {
            monetization_p((err) => {
                if (err) {
                    output(err);
                    return;
                }
                output(null);
            });
        },
    });
    addModule({
        name: "getIncomingClientAudioState",
        initializedRequired: true,
        hasOutput: true,
        action: function (output) {
            meeting_b((err, result) => {
                if (err) {
                    output(err);
                    return;
                }
                output(result);
            });
        },
    });
    addModule({
        name: "toggleIncomingClientAudio",
        initializedRequired: true,
        hasOutput: true,
        action: function (output) {
            meeting_A((err, result) => {
                if (err) {
                    output(err);
                    return;
                }
                output(result);
            });
        },
    });
    addModule({
        name: "meeting.getAuthenticationTokenForAnonymousUser",
        initializedRequired: true,
        hasOutput: true,
        action: function (output) {
            meeting_H((err, authenticationTokenOfAnonymousUser) => {
                if (err) {
                    output(err);
                    return;
                }
                output(authenticationTokenOfAnonymousUser);
            });
        },
    });
    addModule({
        name: "people.selectPeople",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "object",
                name: "peoplePickerInputs",
                defaultValue: '{"title":"", "setSelected":[], "openOrgWideSearchInChatOrChannel":false, "singleSelect":false}',
            },
        ],
        action: (peoplePickerInputs, output) => {
            people_a((err, people) => {
                if (err) {
                    output(err);
                    return;
                }
                output("People length: " + people.length + " " + JSON.stringify(people));
            }, peoplePickerInputs);
        },
    });
    addModule({
        name: "setFrameContext",
        initializedRequired: true,
        inputs: [
            {
                type: "object",
                name: "frameContext",
                defaultValue: '{"contentUrl":"", "websiteUrl":""}',
            },
        ],
        action: (frameContext) => {
            pages_b(frameContext);
        },
    });
    addModule({
        name: "navigateToTab",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "object",
                name: "tabInstance",
            },
        ],
        action: (tabInstance, output) => {
            navigation_l(tabInstance, (status, reason) => {
                if (reason) {
                    output(reason);
                    return;
                }
                output(status);
            });
        },
    });
    addModule({
        name: "sharing.shareWebContent",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "object",
                name: "shareWebContentRequest",
                defaultValue: '{"content":[{"type":"URL","url":"https://teams-test-tab.azurewebsites.net/"}]}',
            },
        ],
        action: (shareWebContentRequest, output) => {
            // Clear the output box prior to action
            output("");
            sharing_f(shareWebContentRequest, (err) => {
                if (err) {
                    output(err.message);
                    return;
                }
                output("Sharing was successful.");
            });
        },
    });
    addModule({
        name: "stageView.open",
        initializedRequired: true,
        inputs: [
            {
                type: "object",
                name: "stageViewParams",
            },
        ],
        action: function (stageViewParams) {
            stageView_m(stageViewParams);
        },
    });
    addModule({
        name: "closeStageView",
        initializedRequired: true,
        action: function () {
            self_s();
        }
    });
    addModule({
        name: "setNavBarMenu",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "object",
                name: "navBarMenuItems",
                defaultValue: '[{"id":"submenu1","title":"SubMenu1","displayMode":1,"icon":"PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNNC4wNjkgMTNoLTQuMDY5di0yaDQuMDY5Yy0uMDQxLjMyOC0uMDY5LjY2MS0uMDY5IDFzLjAyOC42NzIuMDY5IDF6bTMuMDM0LTcuMzEybC0yLjg4MS0yLjg4MS0xLjQxNCAxLjQxNCAyLjg4MSAyLjg4MWMuNDExLS41MjkuODg1LTEuMDAzIDEuNDE0LTEuNDE0em0xMS4yMDkgMS40MTRsMi44ODEtMi44ODEtMS40MTQtMS40MTQtMi44ODEgMi44ODFjLjUyOC40MTEgMS4wMDIuODg2IDEuNDE0IDEuNDE0em0tNi4zMTItMy4xMDJjLjMzOSAwIC42NzIuMDI4IDEgLjA2OXYtNC4wNjloLTJ2NC4wNjljLjMyOC0uMDQxLjY2MS0uMDY5IDEtLjA2OXptMCAxNmMtLjMzOSAwLS42NzItLjAyOC0xLS4wNjl2NC4wNjloMnYtNC4wNjljLS4zMjguMDQxLS42NjEuMDY5LTEgLjA2OXptNy45MzEtOWMuMDQxLjMyOC4wNjkuNjYxLjA2OSAxcy0uMDI4LjY3Mi0uMDY5IDFoNC4wNjl2LTJoLTQuMDY5em0tMy4wMzMgNy4zMTJsMi44OCAyLjg4IDEuNDE1LTEuNDE0LTIuODgtMi44OGMtLjQxMi41MjgtLjg4NiAxLjAwMi0xLjQxNSAxLjQxNHptLTExLjIxLTEuNDE1bC0yLjg4IDIuODggMS40MTQgMS40MTQgMi44OC0yLjg4Yy0uNTI4LS40MTEtMS4wMDMtLjg4NS0xLjQxNC0xLjQxNHptMi4zMTItNC44OTdjMCAyLjIwNiAxLjc5NCA0IDQgNHM0LTEuNzk0IDQtNC0xLjc5NC00LTQtNC00IDEuNzk0LTQgNHptMTAgMGMwIDMuMzE0LTIuNjg2IDYtNiA2cy02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiA2IDIuNjg2IDYgNnoiLz48L3N2Zz4=","contentDescription":"SubMenu1","enabled":"true"},{"id":"submenu2","title":"SubMenu2","icon":"PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTEgMTFoLTExdi0yaDExYy41NTIgMCAxLS40NDggMS0xcy0uNDQ4LTEtMS0xYy0uNDAzIDAtLjc0Ny4yNDItLjkwNS41ODdsLTEuNzQ5LS45NTZjLjQ5OS0uOTY1IDEuNDk0LTEuNjMxIDIuNjU0LTEuNjMxIDMuOTcxIDAgMy45NjkgNiAwIDZ6bTcgN2MwLTEuNjU2LTEuMzQ0LTMtMy0zaC0xNXYyaDE1Yy41NTIgMCAxIC40NDggMSAxcy0uNDQ4IDEtMSAxYy0uNDAzIDAtLjc0Ny0uMjQyLS45MDUtLjU4N2wtMS43NDkuOTU2Yy40OTkuOTY1IDEuNDk0IDEuNjMxIDIuNjU0IDEuNjMxIDEuNjU2IDAgMy0xLjM0NCAzLTN6bTEuMDE0LTcuNjU1Yy4wODItLjc1My43MTItMS4zNDUgMS40ODYtMS4zNDUuODI3IDAgMS41LjY3MyAxLjUgMS41cy0uNjczIDEuNS0xLjUgMS41aC0yMC41djJoMjAuNWMxLjkzMiAwIDMuNS0xLjU2OCAzLjUtMy41cy0xLjU2OC0zLjUtMy41LTMuNWMtMS42MjQgMC0yLjk3NyAxLjExNi0zLjM3MiAyLjYxN2wxLjg4Ni43Mjh6bS0xMy43NjQtNy44NDVjLS40MTUgMC0uNzUuMzM2LS43NS43NXMuMzM1Ljc1Ljc1Ljc1Ljc1LS4zMzYuNzUtLjc1LS4zMzUtLjc1LS43NS0uNzV6bS0zLjUtMS41Yy0uNDE1IDAtLjc1LjMzNi0uNzUuNzVzLjMzNS43NS43NS43NS43NS0uMzM2Ljc1LS43NS0uMzM1LS43NS0uNzUtLjc1em0uNSAxOC41Yy0uNDE1IDAtLjc1LjMzNi0uNzUuNzVzLjMzNS43NS43NS43NS43NS0uMzM2Ljc1LS43NS0uMzM1LS43NS0uNzUtLjc1em0xMC41IDJjLS40MTUgMC0uNzUuMzM2LS43NS43NXMuMzM1Ljc1Ljc1Ljc1Ljc1LS4zMzYuNzUtLjc1LS4zMzUtLjc1LS43NS0uNzV6bS0zLTNjLS40MTUgMC0uNzUuMzM2LS43NS43NXMuMzM1Ljc1Ljc1Ljc1Ljc1LS4zMzYuNzUtLjc1LS4zMzUtLjc1LS43NS0uNzV6bTExIC41Yy0uNDE1IDAtLjc1LjMzNi0uNzUuNzVzLjMzNS43NS43NS43NS43NS0uMzM2Ljc1LS43NS0uMzM1LS43NS0uNzUtLjc1em0tLjUtNGMtLjQxNSAwLS43NS4zMzYtLjc1Ljc1cy4zMzUuNzUuNzUuNzUuNzUtLjMzNi43NS0uNzUtLjMzNS0uNzUtLjc1LS43NXptLTEuNSA2LjVjLS40MTUgMC0uNzUuMzM2LS43NS43NXMuMzM1Ljc1Ljc1Ljc1Ljc1LS4zMzYuNzUtLjc1LS4zMzUtLjc1LS43NS0uNzV6bS0xMy0zYy0uNDE1IDAtLjc1LjMzNi0uNzUuNzVzLjMzNS43NS43NS43NS43NS0uMzM2Ljc1LS43NS0uMzM1LS43NS0uNzUtLjc1em0xNy41LTJjLS40MTUgMC0uNzUuMzM2LS43NS43NXMuMzM1Ljc1Ljc1Ljc1Ljc1LS4zMzYuNzUtLjc1LS4zMzUtLjc1LS43NS0uNzV6bS0xNy0xMWMtLjQxNSAwLS43NS4zMzYtLjc1Ljc1cy4zMzUuNzUuNzUuNzUuNzUtLjMzNi43NS0uNzUtLjMzNS0uNzUtLjc1LS43NXptLTQgMGMtLjQxNSAwLS43NS4zMzYtLjc1Ljc1cy4zMzUuNzUuNzUuNzUuNzUtLjMzNi43NS0uNzUtLjMzNS0uNzUtLjc1LS43NXptNi00LjVjLS40MTUgMC0uNzUuMzM2LS43NS43NXMuMzM1Ljc1Ljc1Ljc1Ljc1LS4zMzYuNzUtLjc1LS4zMzUtLjc1LS43NS0uNzV6bTMgMS41Yy0uNDE1IDAtLjc1LjMzNi0uNzUuNzVzLjMzNS43NS43NS43NS43NS0uMzM2Ljc1LS43NS0uMzM1LS43NS0uNzUtLjc1em0xMiAuOTY5Yy0uNDE1IDAtLjc1LjMzNi0uNzUuNzVzLjMzNS43NS43NS43NS43NS0uMzM3Ljc1LS43NS0uMzM1LS43NS0uNzUtLjc1em0tMyAxLjAzMWMtLjQxNSAwLS43NS4zMzYtLjc1Ljc1cy4zMzUuNzUuNzUuNzUuNzUtLjMzNi43NS0uNzUtLjMzNS0uNzUtLjc1LS43NXptMC0zLjVjLS40MTUgMC0uNzUuMzM2LS43NS43NXMuMzM1Ljc1Ljc1Ljc1Ljc1LS4zMzYuNzUtLjc1LS4zMzUtLjc1LS43NS0uNzV6bS00LjUgOC41Yy0uNDE1IDAtLjc1LjMzNi0uNzUuNzVzLjMzNS43NS43NS43NS43NS0uMzM2Ljc1LS43NS0uMzM1LS43NS0uNzUtLjc1em0xLjUtN2MtLjQxNSAwLS43NS4zMzYtLjc1Ljc1cy4zMzUuNzUuNzUuNzUuNzUtLjMzNi43NS0uNzUtLjMzNS0uNzUtLjc1LS43NXptLTEgM2MtLjQxNSAwLS43NS4zMzYtLjc1Ljc1cy4zMzUuNzUuNzUuNzUuNzUtLjMzNi43NS0uNzUtLjMzNS0uNzUtLjc1LS43NXptLTItNGMtLjQxNSAwLS43NS4zMzYtLjc1Ljc1cy4zMzUuNzUuNzUuNzUuNzUtLjMzNi43NS0uNzUtLjMzNS0uNzUtLjc1LS43NXptLTkuNSAyMGMtLjQxNSAwLS43NS4zMzYtLjc1Ljc1cy4zMzUuNzUuNzUuNzUuNzUtLjMzNi43NS0uNzUtLjMzNS0uNzUtLjc1LS43NXptMy41IDBjLS40MTUgMC0uNzUuMzM2LS43NS43NXMuMzM1Ljc1Ljc1Ljc1Ljc1LS4zMzYuNzUtLjc1LS4zMzUtLjc1LS43NS0uNzV6bTE1IDBjLS40MTUgMC0uNzUuMzM2LS43NS43NXMuMzM1Ljc1Ljc1Ljc1Ljc1LS4zMzYuNzUtLjc1LS4zMzUtLjc1LS43NS0uNzV6Ii8+PC9zdmc+","contentDescription":"SubMenu2","enabled":"true"},{"id":"submenu3","title":"SubMenu3","icon":"PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMjEuMTkyIDQuMjIxbC0yLjg4MSAyLjg4MWMtLjQxMS0uNTI4LS44ODYtMS4wMDMtMS40MTQtMS40MTRsMi44ODEtMi44ODEgMS40MTQgMS40MTR6bS04LjE5Mi0uMTUydi00LjA2OWgtMnY0LjA2OWMuMzI4LS4wNDEuNjYxLS4wNjkgMS0uMDY5cy42NzIuMDI4IDEgLjA2OXptNi45MzEgNi45MzFjLjA0MS4zMjguMDY5LjY2MS4wNjkgMXMtLjAyOC42NzItLjA2OSAxaDQuMDY5di0yaC00LjA2OXptLTEuOTMxIDFjMCAuMzQxLS4wMzUuNjc0LS4wOSAxaC0xMS44MmMtLjA1NS0uMzI2LS4wOS0uNjU5LS4wOS0xIDAtMy4zMTQgMi42ODYtNiA2LTZzNiAyLjY4NiA2IDZ6bS0xMC44OTctNi4zMTJsLTIuODgxLTIuODgxLTEuNDE0IDEuNDE0IDIuODgxIDIuODgxYy40MTEtLjUyOS44ODUtMS4wMDMgMS40MTQtMS40MTR6bS03LjEwMyA1LjMxMnYyaDQuMDY5Yy0uMDQxLS4zMjgtLjA2OS0uNjYxLS4wNjktMXMuMDI4LS42NzIuMDY5LTFoLTQuMDY5em05LjA2MiAxMS42NjdjLTEuMjA1LTEuMTk1LTEuMzY0LTEuODkzLS4zMTItMy4yNi4zNy0uNDgxLjUzLS45NDIuNTMtMS40IDAtLjk1OS0uNjk5LTEuOTA2LTEuNjIzLTMuMDA2bC0xLjQ0OSAxLjM3OWMxLjM3NSAxLjYgMS4yNDcgMS43NzIuMjYgMy4xODQtLjMxNi40NTMtLjQ0Ni45MDgtLjQ0NiAxLjM1NSAwIDEuMTU5Ljg3NiAyLjI1OSAxLjY2NSAzLjA4MmwxLjM3NS0xLjMzNHptOC42ODggMGMtMS4yMDUtMS4xOTUtMS4zNjQtMS44OTMtLjMxMi0zLjI2LjM3LS40ODEuNTI5LS45NDIuNTI5LTEuNCAwLS45NTktLjY5OS0xLjkwNi0xLjYyMi0zLjAwNmwtMS40NDggMS4zNzljMS4zNzUgMS42IDEuMjQ2IDEuNzcyLjI2IDMuMTg0LS4zMTYuNDUzLS40NDYuOTA4LS40NDYgMS4zNTUgMCAxLjE1OS44NzYgMi4yNTkgMS42NjUgMy4wODJsMS4zNzQtMS4zMzR6bS00LjM5NiAwYy0xLjIwNS0xLjE5NS0xLjM2NC0xLjg5My0uMzEyLTMuMjYuMzctLjQ4MS41MjktLjk0Mi41MjktMS40IDAtLjk1OS0uNjk5LTEuOTA2LTEuNjIyLTMuMDA2bC0xLjQ0OCAxLjM3OWMxLjM3NSAxLjYgMS4yNDYgMS43NzIuMjYgMy4xODQtLjMxNi40NTMtLjQ0Ni45MDgtLjQ0NiAxLjM1NSAwIDEuMTU5Ljg3NiAyLjI1OSAxLjY2NSAzLjA4MmwxLjM3NC0xLjMzNHoiLz48L3N2Zz4","contentDescription":"SubMenu3","enabled":"true"},{"id":"submenu4","title":"SubMenu4","icon":"PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMTcuNSAyYy44MjcgMCAxLjUuNjczIDEuNSAxLjV2Ny41MjVjMCAxLjU2OS41MTQgMi4yODcgMS40MTEgMy4wNSAxLjAxLjg1OCAxLjU4OSAyLjEwNiAxLjU4OSAzLjQyNSAwIDIuNDgxLTIuMDE5IDQuNS00LjUgNC41cy00LjUtMi4wMTktNC41LTQuNWMwLTEuMzE5LjU3OS0yLjU2NyAxLjU5LTMuNDI1Ljg5Ni0uNzYxIDEuNDEtMS40NzkgMS40MS0zLjA1di03LjUyNWMwLS44MjcuNjczLTEuNSAxLjUtMS41em0wLTJjLTEuOTMzIDAtMy41IDEuNTY3LTMuNSAzLjV2Ny41MjVjMCAuNTg3LS4yNTggMS4xNDYtLjcwNSAxLjUyNS0xLjQwMyAxLjE5Mi0yLjI5NSAyLjk2NS0yLjI5NSA0Ljk1IDAgMy41OSAyLjkwOSA2LjUgNi41IDYuNXM2LjUtMi45MSA2LjUtNi41YzAtMS45ODUtLjg5Mi0zLjc1OC0yLjI5NS00Ljk1LS40NDctLjM4LS43MDUtLjkzOC0uNzA1LTEuNTI1di03LjUyNWMwLTEuOTMzLTEuNTY3LTMuNS0zLjUtMy41em0yLjEwNyAxNC43MThjLTEuMDEyLS44OS0xLjYwNy0xLjczNC0xLjYwNy0zLjIydi02LjQ5OGgtMXY2LjQ5OGMwIDEuNDg0LS41OTcgMi4zMzItMS42MDcgMy4yMi0uNzk0LjY5OC0xLjM5MyAxLjY0Mi0xLjM5MyAyLjc4MiAwIDEuOTMzIDEuNTY3IDMuNSAzLjUgMy41czMuNS0xLjU2NyAzLjUtMy41YzAtMS4xNC0uNTk5LTIuMDgzLTEuMzkzLTIuNzgyem0tOS42MDctNi4yMThjMCAxLjkzMy0xLjU2NyAzLjUtMy41IDMuNXMtMy41LTEuNTY3LTMuNS0zLjUgMS41NjctMy41IDMuNS0zLjUgMy41IDEuNTY3IDMuNSAzLjV6bS04IDBjMC0uMTcxLjAzMi0uMzMzLjA1MS0uNWgtMi4wNTF2MWgyLjA1MWMtLjAxOS0uMTY3LS4wNTEtLjMyOS0uMDUxLS41em0xLjcwNS0zLjUwMWwtMS40NDgtMS40NDktLjcwNy43MDcgMS40NDggMS40NDhjLjIxLS4yNjEuNDQ1LS40OTcuNzA3LS43MDZ6bTYuMjk3LjcwNmwxLjQ0Ny0xLjQ0OC0uNzA3LS43MDctMS40NDggMS40NDhjLjI2My4yMS40OTguNDQ1LjcwOC43MDd6bS0zLjUwMi0xLjcwNWMuMTcxIDAgLjMzNC4wMzIuNS4wNXYtMi4wNWgtMXYyLjA1Yy4xNjYtLjAxOC4zMjktLjA1LjUtLjA1em0wIDljLS4xNzEgMC0uMzM0LS4wMzItLjUtLjA1djIuMDVoMXYtMi4wNWMtLjE2Ni4wMTgtLjMyOS4wNS0uNS4wNXptNC40NDktNWMuMDE5LjE2Ny4wNTEuMzI5LjA1MS41bC0uMDUxLjVoMi4wNTF2LTFoLTIuMDUxem0tNy45NTEgMy4yOTRsLTEuNDQ4IDEuNDQ5LjcwNy43MDcgMS40NDgtMS40NDhjLS4yNjItLjIxLS40OTctLjQ0Ni0uNzA3LS43MDh6bTYuMjk2LjcwOGwxLjQ0OCAxLjQ0OC43MDctLjcwNy0xLjQ0Ny0xLjQ0OGMtLjIxLjI2Mi0uNDQ1LjQ5Ny0uNzA4LjcwN3oiLz48L3N2Zz4=","contentDescription":"SubMenu4","enabled":"true"},{"id":"submenu5","title":"SubMenu5","icon":"PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBkPSJNMi4zOTYgOWgtMi4zOTZ2LTJoMi4zOTZ2MnptNy42MDQtNi40NTh2LTIuNTQyaC0ydjIuNTQyaDJ6bS00Ljc5My44NzZsLTEuODU5LTEuODU5LTEuNDE0IDEuNDE0IDEuODU5IDEuODU5IDEuNDE0LTEuNDE0em05LjIyMi0yLjE1NmwtMS44NzUgMS44NzUgMS40MTQgMS40MTQgMS44NzUtMS44NzUtMS40MTQtMS40MTR6bS0xMS40NiAxMC42NjdsLTIuMDUzIDEuNzczIDEuMzAzIDEuNTE3IDIuMDUzLTEuNzczLTEuMzAzLTEuNTE3em0yMS4wMzEgMi43OTNjMCAyLjM2Mi0xLjk0OSA0LjI3OC00LjM1NCA0LjI3OGgtMTAuMjkyYy0yLjQwNSAwLTQuMzU0LTEuOTE2LTQuMzU0LTQuMjc4IDAtLjc3LjIxMS0xLjQ5LjU3NC0yLjExMy0uOTY1LS45MDctMS41NzQtMi4xOC0xLjU3NC0zLjYwOSAwLTIuNzYyIDIuMjM4LTUgNS01IDEuMzI4IDAgMi41MjMuNTI4IDMuNDE0IDEuMzc2LjY0OC0uMjQgMS4zNS0uMzc2IDIuMDg2LS4zNzYgMy4xNzIgMCA1Ljc1MyAyLjQ0MyA1LjkyMiA1LjUxNiAyLjAzMy4zNTkgMy41NzggMi4xMDUgMy41NzggNC4yMDZ6bS0xOC01LjcyMmMwIC44Ni4zNyAxLjYyOC45NTUgMi4xNzIuNDg0LS4zMTYgMS4wMjktLjU1MSAxLjYyMy0uNjU2LjA4OS0xLjYxLjg0NC0zLjA0MiAxLjk5NC00LjA0Ni0uNDU5LS4yODgtLjk5LS40Ny0xLjU3Mi0uNDctMS42NTQgMC0zIDEuMzQ2LTMgM3ptMTYgNS43MjJjMC0yLjA3Ni0xLjk3OS0yLjYxOC0zLjQ4OC0yLjUxMi4yMTctMS40MzktLjI0MS01LjIxLTQuMDEyLTUuMjEtMy44NzUgMC00LjA2MiAzLjg1NC00LjAxMiA1LjIwOS0xLjM4NC0uMDg0LTMuNDg4LjM5NS0zLjQ4OCAyLjUxMyAwIDEuMjU2IDEuMDU3IDIuMjc4IDIuMzU0IDIuMjc4aDEwLjI5MWMxLjI5OCAwIDIuMzU1LTEuMDIyIDIuMzU1LTIuMjc4em0tMTUuNTggOS4yNzhsLTEuNDEtMS40MSAyLjU5LTIuNTkgMS40MSAxLjQxLTIuNTkgMi41OXptNy41NDMtMi41OWwtMS40MS0xLjQxLTIuNTkgMi41OSAxLjQxIDEuNDEgMi41OS0yLjU5em00Ljg3NSAwbC0xLjQxLTEuNDEtMi41OSAyLjU5IDEuNDEgMS40MSAyLjU5LTIuNTl6Ii8+PC9zdmc+","contentDescription":"SubMenu5","enabled":"true"}]',
            },
        ],
        action: function (navBarMenuItems, output) {
            menus_M(navBarMenuItems, (id) => {
                navBarMenuItems.map((item) => {
                    if (item.id === id) {
                        output("Clicked id is : " + id);
                    }
                });
                return true;
            });
        },
    });
    addModule({
        name: "appEntity.selectAppEntity",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "object",
                name: "selectAppEntityParams",
            },
        ],
        action: function (selectAppEntityParams, output) {
            appEntity_o(selectAppEntityParams.threadId, selectAppEntityParams.categories, selectAppEntityParams.subEntityId, (sdkError, appEntity) => {
                output(sdkError || appEntity);
            });
        },
    });
    addModule({
        name: "chat.openGroupChat",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "object",
                name: "openChatRequest",
                defaultValue: '{"message":"Test Group Chat Message","topic":"Test Group Chat","users":["a@contoso.com","b@contoso.com"]}',
            },
        ],
        action: function (openChatRequest, output) {
            chat_c(openChatRequest)
                .then((result) => {
                output(result);
            })
                .catch((error) => {
                output(error);
            });
        },
    });
    addModule({
        name: "ExternalAppAuthentication.authenticateAndResendRequest",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "string",
                name: "appId",
                defaultValue: "f350a51f-0251-47f2-b355-e0819a1bc44a"
            },
            {
                type: "object",
                name: "authenticateParameters",
                defaultValue: JSON.stringify({ url: new URL("https://www.bing.com") }),
            },
            {
                type: "object",
                name: "originalRequestInfo",
                defaultValue: JSON.stringify({
                    requestType: "QueryMessageExtensionRequest",
                    commandId: "searchNews",
                    parameters: [{
                            name: "searchText",
                            value: "news",
                        }]
                }),
            }
        ],
        action: function (appId, authenticateParameters, originalRequestInfo, output) {
            externalAppAuthentication_g(appId, authenticateParameters, originalRequestInfo)
                .then((result) => {
                output(result);
            })
                .catch((error) => {
                output(error);
            });
        },
    });
    addModule({
        name: "ExternalAppAuthentication.authenticateWithSSO",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "string",
                name: "appId",
                defaultValue: "f350a51f-0251-47f2-b355-e0819a1bc44a"
            },
            {
                type: "object",
                name: "authTokenRequest",
                defaultValue: '{}',
            }
        ],
        action: function (appId, authTokenRequest, output) {
            externalAppAuthentication_I(appId, authTokenRequest)
                .then((result) => {
                output(result);
            })
                .catch((error) => {
                output(error);
            });
        },
    });
    addModule({
        name: "ExternalAppAuthentication.authenticateWithSSOAndResendRequest",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "string",
                name: "appId",
                defaultValue: "f350a51f-0251-47f2-b355-e0819a1bc44a"
            },
            {
                type: "object",
                name: "authTokenRequest",
                defaultValue: '{}',
            },
            {
                type: "object",
                name: "originalRequestInfo",
                defaultValue: JSON.stringify({
                    requestType: "QueryMessageExtensionRequest",
                    commandId: "searchNews",
                    parameters: [{
                            name: "searchText",
                            value: "news",
                        }]
                }),
            }
        ],
        action: function (appId, authTokenRequest, originalRequestInfo, output) {
            externalAppAuthentication_y(appId, authTokenRequest, originalRequestInfo)
                .then((result) => {
                output(result);
            })
                .catch((error) => {
                output(error);
            });
        },
    });
    addModule({
        name: "ExternalAppCardActions.processActionSubmit",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "string",
                name: "appId",
                defaultValue: "f350a51f-0251-47f2-b355-e0819a1bc44a"
            },
            {
                type: "object",
                name: "actionSubmitPayload",
                defaultValue: JSON.stringify({
                    id: "submitActionId",
                    data: {
                        key: "value",
                        key2: "value2"
                    }
                })
            }
        ],
        action: function (appId, actionSubmitPayload, output) {
            externalAppCardActions_a(appId, actionSubmitPayload)
                .then((result) => {
                output(result);
            })
                .catch((error) => {
                output(error);
            });
        },
    });
    addModule({
        name: "ExternalAppCardActions.processActionOpenUrl",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "string",
                name: "appId",
                defaultValue: "f350a51f-0251-47f2-b355-e0819a1bc44a"
            },
            {
                type: "string",
                name: "url",
                defaultValue: "https://bing.com"
            }
        ],
        action: function (appId, url, output) {
            externalAppCardActions_l(appId, new URL(url))
                .then((result) => {
                output(result);
            })
                .catch((error) => {
                output(error);
            });
        },
    });
    addModule({
        name: "clipboard.read",
        initializedRequired: true,
        hasOutput: true,
        action: function (output) {
            clipboard_d()
                .then((result) => {
                output(result);
            })
                .catch((error) => {
                output(error);
            });
        },
    });
    addModule({
        name: "clipboard.write",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "string",
                name: "content",
                defaultValue: "Hello World"
            }
        ],
        action: function (content, output) {
            clipboard_c(content)
                .then((result) => {
                output(result);
            })
                .catch((error) => {
                output(error);
            });
        },
    });
    addModule({
        name: "teams.refreshSiteUrl",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "string",
                name: "threadId"
            }
        ],
        action: function (threadId, output) {
            teams_s(threadId, (error) => {
                if (error) {
                    output("Failure: " + JSON.stringify(error));
                }
                else {
                    output("Success");
                }
            });
        },
    });
    addModule({
        name: "ExternalAppAuthentication.authenticateWithSSOForCEA",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "string",
                name: "appId",
                defaultValue: "1a69c0fd-6ec8-488e-8900-ff3a2fcf5f51"
            },
            {
                type: "string",
                name: "convId",
                defaultValue: "mockConvId"
            },
            {
                type: "object",
                name: "authTokenRequest",
                defaultValue: '{}',
            }
        ],
        action: function (appId, convId, authTokenRequest, output) {
            externalAppAuthenticationForCEA_d(appId, convId, authTokenRequest)
                .then((result) => {
                output(result);
            })
                .catch((error) => {
                output(error);
            });
        },
    });
    addModule({
        name: "ExternalAppAuthentication.authenticateWithOauthForCEA",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "string",
                name: "appId",
                defaultValue: "f46ad259-0fe5-4f12-872d-c737b174bcb4"
            },
            {
                type: "string",
                name: "convId",
                defaultValue: "mockConvId"
            },
            {
                type: "object",
                name: "authenticateParameters",
                defaultValue: JSON.stringify({
                    url: new URL("https://token.botframework.com/api/oauth/signin?signin=78ed2ae53eb6442d8a784554003ca8f3"),
                    isExternal: true,
                }),
            }
        ],
        action: function (appId, convId, authenticateParameters, output) {
            externalAppAuthenticationForCEA_f(appId, convId, authenticateParameters)
                .then((result) => {
                output(result);
            })
                .catch((error) => {
                output(error);
            });
        },
    });
    addModule({
        name: "ExternalAppAuthentication.authenticateWithSSOAndResendRequestForCEA",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "string",
                name: "appId",
                defaultValue: "1a69c0fd-6ec8-488e-8900-ff3a2fcf5f51"
            },
            {
                type: "string",
                name: "convId",
                defaultValue: "mockConvId"
            },
            {
                type: "object",
                name: "authTokenRequest",
                defaultValue: '{}',
            },
            {
                type: "object",
                name: "originalRequestInfo",
                defaultValue: JSON.stringify({
                    requestType: "ActionExecuteInvokeRequest",
                    type: "Action.Execute",
                    id: "mockId",
                    verb: "verb",
                    data: "data",
                }),
            }
        ],
        action: function (appId, convId, authTokenRequest, originalRequestInfo, output) {
            externalAppAuthenticationForCEA_E(appId, convId, authTokenRequest, originalRequestInfo)
                .then((result) => {
                output(result);
            })
                .catch((error) => {
                output(error);
            });
        },
    });
    addModule({
        name: "ExternalAppAuthentication.authenticateWithOauthAndResendRequestForCEA",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "string",
                name: "appId",
                defaultValue: "f46ad259-0fe5-4f12-872d-c737b174bcb4"
            },
            {
                type: "string",
                name: "convId",
                defaultValue: "mockConvId"
            },
            {
                type: "object",
                name: "authenticateParameters",
                defaultValue: JSON.stringify({
                    url: new URL("https://ccmsteams.integrations.adobe.com/auth/v2/login?width=600&height=600&mode=bot"),
                    isExternal: true,
                }),
            },
            {
                type: "object",
                name: "originalRequestInfo",
                defaultValue: JSON.stringify({
                    requestType: "ActionExecuteInvokeRequest",
                    type: "Action.Execute",
                    id: "mockId",
                    verb: "verb",
                    data: "data",
                }),
            }
        ],
        action: function (appId, convId, authenticateParameters, originalRequestInfo, output) {
            externalAppAuthenticationForCEA_x(appId, convId, authenticateParameters, originalRequestInfo)
                .then((result) => {
                output(result);
            })
                .catch((error) => {
                output(error);
            });
        },
    });
    addModule({
        name: "ExternalAppCardActions.processActionSubmitForCEA",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "string",
                name: "appId",
                defaultValue: "f350a51f-0251-47f2-b355-e0819a1bc44a"
            },
            {
                type: "string",
                name: "convId",
                defaultValue: "mockConvId"
            },
            {
                type: "object",
                name: "actionSubmitPayload",
                defaultValue: JSON.stringify({
                    id: "submitActionId",
                    title: "title",
                    data: {
                        msteams: {
                            type: "invoke",
                        }
                    }
                })
            }
        ],
        action: function (appId, convId, actionSubmitPayload, output) {
            externalAppCardActionsForCEA_m(appId, convId, actionSubmitPayload)
                .then((result) => {
                output(result);
            })
                .catch((error) => {
                output(error);
            });
        },
    });
    addModule({
        name: "ExternalAppCardActions.processActionOpenUrlForCEA",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "string",
                name: "appId",
                defaultValue: "f350a51f-0251-47f2-b355-e0819a1bc44a"
            },
            {
                type: "string",
                name: "convId",
                defaultValue: "mockConvId"
            },
            {
                type: "string",
                name: "url",
                defaultValue: "https://bing.com"
            }
        ],
        action: function (appId, convId, url, output) {
            externalAppCardActionsForCEA_l(appId, convId, new URL(url))
                .then((result) => {
                output(result);
            })
                .catch((error) => {
                output(error);
            });
        },
    });
    addModule({
        name: "search.registerHandlers",
        initializedRequired: true,
        hasOutput: true,
        action: function (output) {
            const onCloseHandler = (query) => {
                output("onCloseHandler: " + JSON.stringify(query));
            };
            const onExecuteHandler = (query) => {
                output("onExecuteHandler: " + JSON.stringify(query));
            };
            const onChangeHandler = (query) => {
                output("onChangeHandler: " + JSON.stringify(query));
            };
            search_f(onCloseHandler, onExecuteHandler, onChangeHandler);
        }
    });
    addModule({
        name: "nestedAppAuth.isNAAChannelRecommended",
        initializedRequired: true,
        hasOutput: true,
        action: function (output) {
            output(nestedAppAuth_c());
        },
    });
    // A helper function to encapsulate the actionOpenUrlDialogInfo object
    // to match the expected format for the processActionOpenUrlDialog method
    const encapActionOpenUrlDialogInfo = (actionOpenUrlDialogInfo) => {
        return {
            title: actionOpenUrlDialogInfo.title,
            size: actionOpenUrlDialogInfo.size,
            url: new URL(actionOpenUrlDialogInfo.url),
        };
    };
    addModule({
        name: "ExternalAppCardActions.processExternalAppCardActionsForDA",
        initializedRequired: true,
        hasOutput: true,
        inputs: [
            {
                type: "string",
                name: "appId",
                defaultValue: "f350a51f-0251-47f2-b355-e0819a1bc44a"
            },
            {
                type: "object",
                name: "actionOpenUrlDialogInfo",
                defaultValue: JSON.stringify({
                    url: new URL("https://www.bing.com"),
                    title: "Dialog Title",
                    size: {
                        width: 400,
                        height: 400
                    }
                })
            },
            {
                type: "string",
                name: "traceId",
                defaultValue: "c675e888-f8d8-4421-9ea1-b3fd9370baec"
            }
        ],
        action: function (appId, actionOpenUrlDialogInfo, traceId, output) {
            externalAppCardActionsForDA_m(new appId_i(appId), encapActionOpenUrlDialogInfo(actionOpenUrlDialogInfo), new uuidObject_n(traceId))
                .then((result) => {
                output(result);
            })
                .catch((error) => {
                console.log('microsoft-teams-test-tab:externalAppCardActionsForDA.processActionOpenUrlDialog:', error);
                output(error);
            });
        },
    });
    // Get the modal
    var modal = document.getElementById("myModal");
    // Get the <span> element that closes the modal
    var span = document.getElementsByClassName("close")[0];
    // When the user clicks on <span> (x), close the modal
    span.onclick = function () {
        modal.style.display = "none";
    };
    // When the user clicks anywhere outside of the modal, close it
    window.onclick = function (event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    };
    // Add handling for F6 and Ctrl/Cmd + F6
    document.addEventListener('keydown', (event) => {
        if (event.keyCode === 117) {
            event.cancelBubble = true;
            event.preventDefault();
            event.stopImmediatePropagation();
            const navigateForward = !(event.ctrlKey || event.metaKey);
            pages_w(navigateForward);
        }
    });
};

;// CONCATENATED MODULE: ./src/index.ts




(function () {
    const params = new URLSearchParams(window.location.search);
    const basePage = params.get("basepage");
    const displayName = params.get("displayname");
    initializeThemeSelector();
    renderPage(params, displayName, basePage === "true");
    initializeNavigation(params);
    document.body.appendChild(container);
    // Give the DOM a chance to update from the appendChild above
    setTimeout(restoreState, 0);
    window.addEventListener("beforeunload", saveState);
    window.addEventListener("load", () => {
        downloadHandler();
        filterHandler();
    });
    // Define global functions for use from html files
    window.enablePrintCapability = () => {
        teamsAPIs_m();
    };
    window.printHandler = () => {
        window.print();
    };
})();

/******/ })()
;
//# sourceMappingURL=app.5ba520511c6b97d60304.js.map