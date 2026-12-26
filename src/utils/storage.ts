import type { SavedEntry } from '../types/calculator';

const STORAGE_KEY = 'navytape_progress_entries_v1';

export function loadSavedEntries(): SavedEntry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is SavedEntry =>
        typeof item === 'object' &&
        item !== null &&
        typeof item.id === 'string' &&
        typeof item.date === 'string' &&
        (item.gender === 'male' || item.gender === 'female') &&
        typeof item.bfp === 'number' &&
        Number.isFinite(item.bfp) &&
        typeof item.waistCm === 'number' &&
        Number.isFinite(item.waistCm)
    );
  } catch {
    return [];
  }
}

export function saveEntries(entries: SavedEntry[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage quota / privacy mode errors gracefully
  }
}

export function clearSavedEntries(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}
