"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AuthForm } from "@/components/auth-form";
import { hasStudioOrigin, studioHref } from "@/shared/api-base";
import { clientHasAuthFlag } from "@/shared/auth-flag";
import { pendingQuery, savePending, type PendingPrompt } from "@/shared/pending-prompt";
import { routes } from "@/shared/routes";

const pagesBuild = process.env.NEXT_PUBLIC_PAGES === "1";

type HeroPromptComposerProps = {
  shotPrompt: string;
  shotIndex: number;
};

export function HeroPromptComposer({ shotPrompt, shotIndex }: HeroPromptComposerProps) {
  const promptKey = String(shotIndex);
  const [edits, setEdits] = useState<Record<string, string>>({});
  const prompt = edits[promptKey] ?? shotPrompt;
  const [aspect, setAspect] = useState<PendingPrompt["aspect"]>("2.39:1");
  const [count, setCount] = useState(5);
  const [open, setOpen] = useState(false);
  const [authed, setAuthed] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const timer = window.setTimeout(() => setAuthed(clientHasAuthFlag()), 0);
    return () => window.clearTimeout(timer);
  }, []);

  function pending(): PendingPrompt {
    return { prompt: prompt.trim(), aspect, count };
  }

  function goPreview() {
    const next = pending();
    if (next.prompt.length < 12) return;
    savePending(next);
    router.push(`${routes.app}?autorun=1`);
  }

  function goStudio() {
    const next = pending();
    if (next.prompt.length < 12) return;
    savePending(next);
    if (pagesBuild) {
      const appNext = `${routes.app}?${pendingQuery(next)}`;
      if (hasStudioOrigin()) {
        window.location.assign(studioHref(`${routes.signup}?next=${encodeURIComponent(appNext)}`));
        return;
      }
      router.push(`${routes.app}?autorun=1`);
      return;
    }
    if (authed) {
      router.push(`${routes.app}?autorun=1`);
      return;
    }
    setOpen(true);
  }

  return (
    <>
      <form
        className="composer composer-dock"
        onSubmit={(event) => {
          event.preventDefault();
          if (pagesBuild) goPreview();
          else goStudio();
        }}
      >
        <label>
          Describe your scene
          <textarea
            value={prompt}
            onChange={(event) => setEdits((prev) => ({ ...prev, [promptKey]: event.target.value }))}
            minLength={12}
            maxLength={2000}
            required
          />
        </label>
        <details className="composer-more">
          <summary>More options</summary>
          <div className="composer-row">
            <label>
              Aspect
              <select value={aspect} onChange={(event) => setAspect(event.target.value as PendingPrompt["aspect"])}>
                <option>2.39:1</option>
                <option>16:9</option>
                <option>9:16</option>
              </select>
            </label>
            <label>
              Shots
              <select value={count} onChange={(event) => setCount(Number(event.target.value))}>
                <option value={4}>4</option>
                <option value={5}>5</option>
                <option value={6}>6</option>
              </select>
            </label>
          </div>
        </details>
        <div className="composer-row">
          {pagesBuild ? (
            <>
              <button className="btn" type="submit">
                Preview run
              </button>
              <button className="btn-ghost" type="button" onClick={goStudio}>
                Save and continue on full studio
              </button>
            </>
          ) : (
            <button className="btn" type="submit">
              Start in studio
            </button>
          )}
        </div>
      </form>
      {open ? (
        <div className="modal-back" role="presentation" onClick={() => setOpen(false)}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gate-title"
            onClick={(event) => event.stopPropagation()}
          >
            <p className="kicker">Sign in</p>
            <h2 id="gate-title">Run this scene in the studio</h2>
            <p className="muted">Your prompt stays on this browser until you connect an account.</p>
            <AuthForm mode="signup" next={`${routes.app}?${pendingQuery(pending())}`} />
            <button className="btn-ghost" type="button" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
