import { ProjectState } from '../types';

/**
 * Service providing transparent data load/save IPC or API requests.
 * Uses Electron IPC when running inside Electron desktop app,
 * and Express SQLite API (/api/db/*) when running in Web Browser.
 */

export async function loadProjectState(): Promise<ProjectState> {
  // 1. Electron IPC Bridge
  if (window.electronAPI && typeof window.electronAPI.loadProjectState === 'function') {
    try {
      const state = await window.electronAPI.loadProjectState();
      return state;
    } catch (err) {
      console.error('Failed to load state via Electron IPC:', err);
    }
  }

  // 2. Web Express API Bridge
  try {
    const response = await fetch('/api/db/load');
    if (response.ok) {
      const data = await response.json();
      if (data && Array.isArray(data.rooms) && Array.isArray(data.courses)) {
        return data;
      }
    }
  } catch (err) {
    console.error('Failed to load state from Express SQLite API:', err);
  }

  // Fallback to localStorage
  try {
    const saved = localStorage.getItem('smart_routine_maker_project_v2');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && Array.isArray(parsed.rooms)) return parsed;
    }
  } catch (e) {
    console.warn('LocalStorage fallback failed:', e);
  }

  throw new Error('Could not load project state from SQLite.');
}

export async function saveProjectState(state: ProjectState): Promise<boolean> {
  // 1. Electron IPC Bridge
  if (window.electronAPI && typeof window.electronAPI.saveProjectState === 'function') {
    try {
      const res = await window.electronAPI.saveProjectState(state);
      return res.success;
    } catch (err) {
      console.error('Failed to save state via Electron IPC:', err);
      return false;
    }
  }

  // 2. Web Express API Bridge
  try {
    const response = await fetch('/api/db/save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ state }),
    });
    if (response.ok) {
      // Also cache in localStorage for instant web offline load
      localStorage.setItem('smart_routine_maker_project_v2', JSON.stringify(state));
      return true;
    }
  } catch (err) {
    console.error('Failed to save state to Express SQLite API:', err);
  }

  return false;
}
