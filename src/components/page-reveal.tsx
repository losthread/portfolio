"use client";

import { useEffect, useRef } from "react";

export function PageReveal({
  children,
  triggerOnView = false,
}: {
  children: React.ReactNode;
  triggerOnView?: boolean;
}) {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;

    const elements = content.querySelectorAll<HTMLElement>(
      "h1, h2, h3, p, pre, .page-reveal-card, .page-reveal-link, .page-reveal-image",
    );
    elements.forEach((element, index) => {
      element.style.setProperty("--reveal-index", String(index));
    });

    if (triggerOnView) {
      const observer = new IntersectionObserver((entries) => {
        if (!entries[0]?.isIntersecting) return;
        content.classList.add("page-reveal-ready");
        observer.disconnect();
      });
      observer.observe(content);
      return () => observer.disconnect();
    }

    content.classList.add("page-reveal-ready");
  }, [triggerOnView]);

  return <div ref={contentRef} className="page-reveal">{children}</div>;
}
