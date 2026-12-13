import { DEFAULTS, PRESETS, type Settings, type Quality } from "./config";

const KEY = "villacana-pilot-settings-v2";

type Listener = (s: Settings, changed: keyof Settings | null) => void;

export class SettingsStore {
  value: Settings;
  private listeners: Listener[] = [];

  constructor(overrides: Partial<Settings> = {}) {
    let stored: Partial<Settings> = {};
    try {
      stored = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Partial<Settings>;
    } catch {
      /* private mode */
    }
    this.value = { ...DEFAULTS, ...stored, ...overrides };
    if (!(this.value.quality in PRESETS)) this.value.quality = DEFAULTS.quality;
  }

  set<K extends keyof Settings>(key: K, v: Settings[K]): void {
    if (this.value[key] === v) return;
    this.value[key] = v;
    try {
      localStorage.setItem(KEY, JSON.stringify(this.value));
    } catch {
      /* ignore */
    }
    for (const l of this.listeners) l(this.value, key);
  }

  on(l: Listener): void {
    this.listeners.push(l);
  }

  /** Phones default to Performance, laptops to Balanced. */
  static defaultQuality(touch: boolean): Quality {
    return touch ? "performance" : "balanced";
  }
}
