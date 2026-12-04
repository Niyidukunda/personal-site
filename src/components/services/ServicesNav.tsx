"use client";

import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/analytics";

type NavItem = {
  id: string;
  title: string;
};

type ServicesNavProps = {
  items: readonly NavItem[];
};

/**
 * Scroll-spy anchor navigation for the Services page.
 */
export default function ServicesNav({ items }: ServicesNavProps) {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const intersecting = entries
          .filter((e) => e.isIntersecting)
          .map((e) => e.target.id);

        if (intersecting.length > 0) {
          const first = items.find((item) => intersecting.includes(item.id));
          if (first) setActiveId(first.id);
        }
      },
      {
        rootMargin: "-96px 0px -55% 0px",
        threshold: 0,
      },
    );

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label="Services capabilities" className="flex flex-wrap gap-x-6 gap-y-3">
      {items.map((item) => {
        const isActive = item.id === activeId;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-current={isActive ? "true" : undefined}
            onClick={() => {
              trackEvent("services_anchor_click", { target: item.id });
            }}
            className={[
              "group relative inline-flex rounded-sm text-sm font-medium transition-colors",
              "focus-visible:text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2",
              "after:absolute after:bottom-0 after:left-0 after:h-px after:w-full",
              "after:origin-left after:bg-[#0F766E] after:transition-transform after:duration-200 after:content-['']",
              "hover:text-[#111827] hover:after:scale-x-100 focus-visible:after:scale-x-100",
              isActive
                ? "text-[#0F766E] after:scale-x-100"
                : "text-[#4B5563] after:scale-x-0",
            ].join(" ")}
          >
            {item.title}
          </a>
        );
      })}
    </nav>
  );
}
