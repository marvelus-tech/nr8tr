export const PENDING_PROMPT = "nr8r_pending_prompt";
export const PENDING_ASPECT = "nr8r_pending_aspect";
export const PENDING_COUNT = "nr8r_pending_shots";

export type PendingPrompt = { prompt: string; aspect: "2.39:1" | "16:9" | "9:16"; count: number };

export function savePending(input: PendingPrompt): void {
  if (typeof localStorage === "undefined") return;
  localStorage.setItem(PENDING_PROMPT, input.prompt);
  localStorage.setItem(PENDING_ASPECT, input.aspect);
  localStorage.setItem(PENDING_COUNT, String(input.count));
}

export function readPending(): PendingPrompt | null {
  if (typeof localStorage === "undefined") return null;
  const prompt = localStorage.getItem(PENDING_PROMPT)?.trim() ?? "";
  if (prompt.length < 12) return null;
  return {
    prompt,
    aspect: parseAspect(localStorage.getItem(PENDING_ASPECT)),
    count: parseCount(localStorage.getItem(PENDING_COUNT)),
  };
}

export function clearPending(): void {
  if (typeof localStorage === "undefined") return;
  localStorage.removeItem(PENDING_PROMPT);
  localStorage.removeItem(PENDING_ASPECT);
  localStorage.removeItem(PENDING_COUNT);
}

function parseAspect(value: string | null): PendingPrompt["aspect"] {
  return value === "16:9" || value === "9:16" || value === "2.39:1" ? value : "2.39:1";
}

function parseCount(value: string | null): number {
  const count = Number(value || "5");
  return count >= 4 && count <= 6 ? count : 5;
}

export function pendingQuery(input: PendingPrompt): string {
  const params = new URLSearchParams();
  params.set("prompt", input.prompt.slice(0, 1800));
  params.set("aspect", input.aspect);
  params.set("count", String(input.count));
  params.set("autorun", "1");
  return params.toString();
}

export function readPendingFromSearch(search: URLSearchParams): PendingPrompt | null {
  const prompt = search.get("prompt")?.trim() ?? "";
  if (prompt.length < 12) return null;
  return {
    prompt,
    aspect: parseAspect(search.get("aspect")),
    count: parseCount(search.get("count")),
  };
}
