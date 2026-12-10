const LABELS: Record<string, string> = {
  queued: "Pricing hold",
  running: "Rendering",
  succeeded: "Done. Play take",
  failed: "Failed. Credits returned",
};

export function jobStatusLabel(status: string): string {
  return LABELS[status] ?? status;
}
