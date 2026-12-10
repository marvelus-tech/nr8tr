import fs from "node:fs";
import { afterEach, describe, expect, it } from "vitest";
import { appOrigin, hasStudioOrigin, isPagesBuild, studioHref } from "@/shared/api-base";
import { jobStatusLabel } from "@/shared/job-status";
import { pendingQuery, readPendingFromSearch } from "@/shared/pending-prompt";
import { safeNextPath } from "@/shared/routes";

const envKeys = ["NEXT_PUBLIC_PAGES", "NEXT_PUBLIC_APP_ORIGIN", "NEXT_PUBLIC_STUDIO_URL"] as const;
const previous = new Map<string, string | undefined>();

function setEnv(values: Partial<Record<(typeof envKeys)[number], string | undefined>>) {
  for (const key of envKeys) {
    if (!previous.has(key)) previous.set(key, process.env[key]);
  }
  for (const [key, value] of Object.entries(values)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
}

afterEach(() => {
  for (const key of envKeys) {
    const value = previous.get(key);
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
  previous.clear();
});

describe("pages origin helpers", () => {
  it("reads APP_ORIGIN first and STUDIO_URL as alias", () => {
    setEnv({ NEXT_PUBLIC_APP_ORIGIN: "https://studio.example", NEXT_PUBLIC_STUDIO_URL: "https://ignored.example" });
    expect(appOrigin()).toBe("https://studio.example");
    expect(hasStudioOrigin()).toBe(true);
    expect(studioHref("/signup")).toBe("https://studio.example/signup");
  });

  it("falls back to STUDIO_URL and stays relative when unset", () => {
    setEnv({ NEXT_PUBLIC_APP_ORIGIN: "", NEXT_PUBLIC_STUDIO_URL: "https://alias.example" });
    expect(appOrigin()).toBe("https://alias.example");
    setEnv({ NEXT_PUBLIC_APP_ORIGIN: "", NEXT_PUBLIC_STUDIO_URL: "" });
    expect(appOrigin()).toBe("");
    expect(studioHref("/app")).toBe("/app");
  });

  it("flags the Pages build from NEXT_PUBLIC_PAGES", () => {
    setEnv({ NEXT_PUBLIC_PAGES: "1" });
    expect(isPagesBuild()).toBe(true);
    setEnv({ NEXT_PUBLIC_PAGES: undefined });
    expect(isPagesBuild()).toBe(false);
  });
});

describe("auth return paths", () => {
  it("keeps /app query strings used for autorun", () => {
    expect(safeNextPath("/app?autorun=1&prompt=hello%20world")).toBe("/app?autorun=1&prompt=hello%20world");
    expect(safeNextPath("https://evil.example/app")).toBe("/app");
    expect(safeNextPath("//evil.example")).toBe("/app");
  });

  it("round-trips a pending prompt on the query string", () => {
    const query = pendingQuery({ prompt: "A courier waits under a sodium lamp at dawn.", aspect: "16:9", count: 4 });
    const pending = readPendingFromSearch(new URLSearchParams(query));
    expect(pending).toEqual({ prompt: "A courier waits under a sodium lamp at dawn.", aspect: "16:9", count: 4 });
  });
});

describe("plain job labels", () => {
  it("maps worker statuses to normie copy", () => {
    expect(jobStatusLabel("queued")).toBe("Pricing hold");
    expect(jobStatusLabel("running")).toBe("Rendering");
    expect(jobStatusLabel("succeeded")).toBe("Done. Play take");
    expect(jobStatusLabel("failed")).toBe("Failed. Credits returned");
  });
});

describe("pages-safe sources", () => {
  it("keeps volt out of the preview studio and skips Pages API posts", () => {
    const preview = fs.readFileSync("src/components/static-studio-preview.tsx", "utf8");
    const auth = fs.readFileSync("src/components/auth-form.tsx", "utf8");
    const upgrade = fs.readFileSync("src/components/upgrade-modal.tsx", "utf8");
    const pages = fs.readFileSync(".github/workflows/pages.yml", "utf8");
    expect(preview).not.toContain("#d1fe17");
    expect(preview).toContain("Preview credits (this device only)");
    expect(preview).toContain("Sample output in your browser");
    expect(auth).toContain("isPagesBuild");
    expect(auth).toContain("connectDefault = false");
    expect(upgrade).toContain("Sign up on the studio link to buy credits");
    expect(pages).toContain("secrets.NEXT_PUBLIC_APP_ORIGIN");
    expect(fs.existsSync("docs/deploy-hosting.md")).toBe(true);
  });
});
