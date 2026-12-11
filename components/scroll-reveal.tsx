"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function ScrollReveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (!("IntersectionObserver" in window)) return;

    const observed = new WeakSet<HTMLElement>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const element = entry.target as HTMLElement;
          element.dataset.revealed = "true";
          observer.unobserve(element);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" },
    );

    const observeTarget = (element: HTMLElement) => {
      if (observed.has(element)) return;
      observed.add(element);
      element.dataset.revealReady = "true";
      observer.observe(element);
    };
    const observeWithin = (container: HTMLElement) => {
      if (container.matches("[data-scroll-reveal]")) observeTarget(container);
      container.querySelectorAll<HTMLElement>("[data-scroll-reveal]").forEach(observeTarget);
    };

    observeWithin(root);
    const mutations = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) observeWithin(node);
        });
      });
    });
    mutations.observe(root, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer.disconnect();
    };
  }, []);

  return (
    <div className={className} ref={rootRef}>
      {children}
    </div>
  );
}
