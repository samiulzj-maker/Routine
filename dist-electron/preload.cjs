// electron/preload.ts
var import_electron = require("electron");
import_electron.contextBridge.exposeInMainWorld("electronAPI", {
  loadProjectState: async () => {
    return await import_electron.ipcRenderer.invoke("db:load-state");
  },
  saveProjectState: async (state) => {
    return await import_electron.ipcRenderer.invoke("db:save-state", state);
  },
  isElectron: true
});
