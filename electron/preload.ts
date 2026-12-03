import { contextBridge, ipcRenderer } from 'electron';
import { ProjectState } from '../src/types';

// Expose protected IPC database API methods to renderer process
contextBridge.exposeInMainWorld('electronAPI', {
  loadProjectState: async (): Promise<ProjectState> => {
    return await ipcRenderer.invoke('db:load-state');
  },
  saveProjectState: async (state: ProjectState): Promise<{ success: boolean }> => {
    return await ipcRenderer.invoke('db:save-state', state);
  },
  isElectron: true,
});
