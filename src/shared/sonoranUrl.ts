// Side-effect-free helpers (safe to import from the renderer).
export const DEFAULT_SONORAN_WS_URL = "ws://[::1]:33802";

/** True only for a syntactically valid ws:// or wss:// URL. */
export const isValidWebSocketUrl = (value: unknown): value is string => {
  if (typeof value !== "string") return false;
  try {
    const u = new URL(value.trim());
    return (u.protocol === "ws:" || u.protocol === "wss:") && u.hostname.length > 0;
  } catch {
    return false;
  }
};

/** Returns the saved URL if usable, otherwise the default. */
export const resolveWebSocketUrl = (value: unknown): string =>
  isValidWebSocketUrl(value) ? value.trim() : DEFAULT_SONORAN_WS_URL;
