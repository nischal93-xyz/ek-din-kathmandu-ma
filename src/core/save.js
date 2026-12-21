// localStorage save, always wrapped in try/catch (private mode, quota, disabled storage).
const KEY = 'ekdin-ktm-save-v1';
const SETTINGS_KEY = 'ekdin-ktm-settings-v1';

function read(key) {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : null; } catch { return null; }
}
function write(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
}
export const loadGame = () => read(KEY);
export const saveGame = (data) => write(KEY, data);
export function clearGame() { try { localStorage.removeItem(KEY); } catch { /* ignore */ } }
export const loadSettings = () => read(SETTINGS_KEY);
export const saveSettings = (s) => write(SETTINGS_KEY, s);
