// PRELOAD: a safe bridge between the main process (files) and the UI.
// It exposes only two functions to the UI: window.habitsAPI.load() and .save().
import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('habitsAPI', {
  load: () => ipcRenderer.invoke('habits:load'),
  save: (data) => ipcRenderer.invoke('habits:save', data),
});
