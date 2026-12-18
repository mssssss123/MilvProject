import { contextBridge, ipcRenderer, webFrame, type IpcRendererEvent } from "electron";

import { installWindowChrome } from "./preloadChrome";
import type { DesktopCommand, DesktopMenuState } from "./desktopCommands";
import type { DesktopAppearance } from './appearance';
import type { FilePickerRequest, FilePickerResult } from './filePicker';
import type { NotificationPreferences, SystemNotification } from '../../../ui/shared/notifications';

installWindowChrome(process.platform, ipcRenderer);

type RuntimeStatus = {
  phase: string;
  message: string;
  logPath?: string;
  error?: string;
  progress?: number;
  startedAt?: number;
  phaseStartedAt?: number;
};

contextBridge.exposeInMainWorld("meagentDesktop", {
  platform: process.platform,
  reconcileSystemNotifications: (value: { scope: string; ids: string[] }) => ipcRenderer.invoke('meagent:notification-reconcile', value),
  dismissSystemNotification: (value: { scope: string; id: string }) => ipcRenderer.invoke('meagent:notification-dismiss', value),
  onSystemNotificationDismiss: (callback: (value: { scope: string; id: string }) => void) => {
    const listener = (_event: IpcRendererEvent, value: { scope: string; id: string }) => callback(value);
    ipcRenderer.on('meagent:notification-dismissed', listener);
    return () => ipcRenderer.off('meagent:notification-dismissed', listener);
  },
  getUninstallStatus: () => ipcRenderer.invoke('meagent:uninstall-status') as Promise<{ supported: boolean }>,
  uninstall: () => ipcRenderer.invoke('meagent:uninstall') as Promise<{ canceled: boolean }>,
  getNotificationStatus: () => ipcRenderer.invoke('meagent:notification-status'),
  setNotificationPreferences: (value: NotificationPreferences) => ipcRenderer.invoke('meagent:notification-preferences', value),
  showNotification: (value: SystemNotification) => ipcRenderer.invoke('meagent:notification-show', value),
  recordTaskReminder: (value: SystemNotification) => ipcRenderer.invoke('meagent:notification-reminder', value),
  setNotificationScope: (scope: string | null) => ipcRenderer.invoke('meagent:notification-scope', scope),
  openNotificationSettings: () => ipcRenderer.invoke('meagent:notification-settings'),
  onNotificationNavigate: (callback: (data: SystemNotification['data']) => void) => {
    const listener = (_event: IpcRendererEvent, data: SystemNotification['data']) => callback(data);
    ipcRenderer.on('meagent:notification-navigate', listener);
    return () => ipcRenderer.off('meagent:notification-navigate', listener);
  },
  // Zoom roles in the application menu drive these; the renderer polls the
  // factor on window resize to show transient feedback (webFrame has no events).
  getZoomFactor: () => webFrame.getZoomFactor(),
  resetZoom: () => {
    webFrame.setZoomLevel(0);
  },
  setMenuState: (state: DesktopMenuState) => ipcRenderer.invoke("meagent:menu-state", state),
  onCommand: (callback: (command: DesktopCommand) => void) => {
    const listener = (_event: IpcRendererEvent, command: DesktopCommand) => callback(command);
    ipcRenderer.on("meagent:command", listener);
    return () => ipcRenderer.off("meagent:command", listener);
  },
  getAppearance: () => ipcRenderer.sendSync("meagent:get-appearance") as DesktopAppearance | null,
  getAppearanceCapabilities: () => ipcRenderer.invoke('meagent:appearance-capabilities') as Promise<{ hardwareAcceleration: boolean }>,
  setAppearance: (value: Partial<DesktopAppearance>) => ipcRenderer.invoke("meagent:set-appearance", value),
  saveAppearanceImage: (bytes: Uint8Array) => ipcRenderer.invoke('meagent:save-appearance-image', bytes),
  readAppearanceImage: (id: string) => ipcRenderer.invoke('meagent:read-appearance-image', id),
  deleteAppearanceImage: (id: string) => ipcRenderer.invoke('meagent:delete-appearance-image', id),
  checkUpdates: () => ipcRenderer.invoke("meagent:update-check"),
  getUpdateStatus: () => ipcRenderer.invoke("meagent:update-status"),
  startUpdate: () => ipcRenderer.invoke("meagent:update-start"),
  cancelUpdate: () => ipcRenderer.invoke("meagent:update-cancel"),
  pauseUpdate: () => ipcRenderer.invoke("meagent:update-pause"),
  resumeUpdate: () => ipcRenderer.invoke("meagent:update-resume"),
  getRuntimeInfo: () => ipcRenderer.invoke("meagent:get-runtime-info"),
  getRuntimeStatus: () => ipcRenderer.sendSync('meagent:get-runtime-status') as RuntimeStatus | null,
  saveRuntimeLogs: () => ipcRenderer.invoke('meagent:save-runtime-logs') as Promise<{ canceled: boolean }>,
  getAboutInfo: () => ipcRenderer.invoke("meagent:about-info"),
  onRuntimeStatus: (callback: (status: RuntimeStatus) => void) => {
    const listener = (_event: IpcRendererEvent, status: RuntimeStatus) => callback(status);
    ipcRenderer.on("meagent:runtime-status", listener);
    return () => ipcRenderer.off("meagent:runtime-status", listener);
  },
  retryRuntime: () => ipcRenderer.invoke("meagent:retry-runtime"),
  openRuntimeLog: () => ipcRenderer.invoke("meagent:open-runtime-log"),
  pickFolder: () => ipcRenderer.invoke("meagent:pick-folder"),
  pickSshIdentity: () => ipcRenderer.invoke('meagent:pick-ssh-identity') as Promise<string | null>,
  openDirectory: (directory: string) => ipcRenderer.invoke('meagent:open-directory', directory) as Promise<boolean>,
  pickFiles: (request: FilePickerRequest) => ipcRenderer.invoke('meagent:pick-files', request) as Promise<FilePickerResult>,
});
