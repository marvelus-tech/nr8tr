"use client";

import Link from "next/link";
import { hasStudioOrigin, isPagesBuild, studioHref } from "@/shared/api-base";
import { routes } from "@/shared/routes";

type StudioLinkProps = {
  path?: string;
  className?: string;
  children?: React.ReactNode;
};

export function StudioLink({ path = routes.app, className = "btn", children = "Open full studio" }: StudioLinkProps) {
  const href = studioHref(path);
  if (isPagesBuild() && hasStudioOrigin()) {
    return (
      <a className={className} href={href} rel="noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link className={className} href={path}>
      {children}
    </Link>
  );
}

export function PagesStudioNote({
  children,
  path = routes.signup,
}: {
  children?: React.ReactNode;
  path?: string;
}) {
  if (!isPagesBuild()) return null;
  const target = hasStudioOrigin() ? path : routes.app;
  return (
    <div className="panel">
      <p className="kicker">Preview site</p>
      <p>
        {children ??
          "You are on the free preview site. Create an account on the full studio to save projects and buy credits."}
      </p>
      <p>
        <StudioLink path={target}>{hasStudioOrigin() ? "Open full studio" : "Open preview studio"}</StudioLink>
      </p>
      {hasStudioOrigin() ? null : (
        <p className="muted">
          Bookmark the studio URL for day-to-day use once the hosted app is live. This preview does not charge a card.
        </p>
      )}
    </div>
  );
}
