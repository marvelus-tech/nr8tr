"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef } from "react";
import type { FaqItem } from "@/shared/content";
import { publicAsset } from "@/shared/public-asset";

type FaqAccordionProps = {
  items: FaqItem[];
  intro?: string;
  cta?: { label: string; href: string };
  variant: "showcase" | "compact";
};

export function FaqAccordion({ items, intro, cta, variant }: FaqAccordionProps) {
  const rootClass = variant === "compact" ? "faq-luxury faq-luxury-compact" : "faq-luxury";
  const groupName = variant === "showcase" ? "home-faq" : undefined;

  return (
    <div className={rootClass}>
      {intro ? <p className="faq-luxury-intro">{intro}</p> : null}
      <ul className="faq-luxury-list" role="list">
        {items.map((item) => (
          <FaqRow key={item.id} item={item} variant={variant} groupName={groupName} />
        ))}
      </ul>
      {cta ? (
        <p className="faq-luxury-cta">
          <Link href={cta.href} className="faq-luxury-cta-link">
            <span className="faq-luxury-cta-label">{cta.label}</span>
            <span className="faq-luxury-cta-arrow" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 11L11 5M11 5H6M11 5V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </span>
          </Link>
        </p>
      ) : null}
    </div>
  );
}

function FaqRow({
  item,
  variant,
  groupName,
}: {
  item: FaqItem;
  variant: "showcase" | "compact";
  groupName?: string;
}) {
  const summaryRef = useRef<HTMLElement>(null);
  const showImage = variant === "showcase" && item.image;

  const syncExpanded = useCallback((el: HTMLDetailsElement) => {
    const summary = summaryRef.current;
    if (!summary) return;
    summary.setAttribute("aria-expanded", el.open ? "true" : "false");
  }, []);

  return (
    <li className="faq-luxury-item-wrap">
      <details
        className="faq-luxury-item"
        name={groupName}
        onToggle={(e) => syncExpanded(e.currentTarget)}
      >
        <summary ref={summaryRef} aria-expanded="false">
          <span className="faq-luxury-question">{item.question}</span>
          <span className="faq-luxury-toggle" aria-hidden="true">
            <span className="faq-luxury-toggle-icon" />
          </span>
        </summary>
        <div className={showImage ? "faq-luxury-panel faq-luxury-panel-grid" : "faq-luxury-panel"}>
          <p className="faq-luxury-answer">{item.answer}</p>
          {showImage && item.image ? (
            <div className="faq-luxury-media">
              <Image
                src={publicAsset(item.image.src)}
                alt={item.image.alt}
                width={item.image.width}
                height={item.image.height}
                sizes="(max-width: 720px) 280px, 34vw"
                className="faq-luxury-image"
              />
            </div>
          ) : null}
        </div>
      </details>
    </li>
  );
}