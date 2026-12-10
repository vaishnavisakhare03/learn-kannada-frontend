const KEY = "learnKannada.quizSettings";

export const DEFAULT_SETTINGS = { groups: ["vowels"], mode: "g2r", length: 10 };

export function loadSettings() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings) {
  try {
    localStorage.setItem(KEY, JSON.stringify(settings));
  } catch {
    /* storage unavailable: fine, settings just won't be remembered */
  }
}
