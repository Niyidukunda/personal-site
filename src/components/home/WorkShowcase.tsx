"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { GradeLoomArchitectureDiagram } from "@/components/visuals/ArchitectureDiagrams";

type ShowcaseItem =
  | {
      id: string;
      label: string;
      summary: string;
      image: string;
      alt: string;
      href: string;
      external: boolean;
      cta: string;
    }
  | {
      id: string;
      label: string;
      summary: string;
      diagram: "gradeloom";
      href: string;
      external: boolean;
      cta: string;
    };

const SHOWCASE_ITEMS: readonly ShowcaseItem[] = [
  {
    id: "booking",
    label: "Client Booking & Intake",
    summary:
      "Automated appointment scheduling, online intake forms, and CRM follow-ups for service businesses.",
    image: "/images/projects/delegateit-live.png",
    alt: "Live client booking and digital intake platform",
    href: "https://delegateit.live",
    external: true,
    cta: "See live booking system",
  },
  {
    id: "woocommerce",
    label: "Online Stores & Checkout",
    summary:
      "Custom online stores with secure card and EFT checkout, clean product catalogs, and automated order workflows.",
    image: "/images/work/velvet-room-site.png",
    alt: "Custom brand storefront and web build",
    href: "/projects#velvet-room",
    external: false,
    cta: "View storefront work",
  },
  {
    id: "exams",
    label: "Timed Exam Simulator",
    summary:
      "Timed online exam simulator especially useful for UNISA and online MCQ-style exam prep — choose your subject, practise under real time limits, and get instant server-side marking.",
    image: "/images/projects/delegateit-practice.png",
    alt: "Timed online exam simulator interface",
    href: "https://practice.delegateit.live/?view=signin",
    external: true,
    cta: "Open exam dashboard",
  },
  {
    id: "grading",
    label: "AI-Assisted Rubric Grading",
    summary:
      "Multi-format submission extraction (PDF, DOCX, PPTX, ZIP) with configurable rubrics and human-in-the-loop educator review.",
    diagram: "gradeloom",
    href: "/projects#gradeloom",
    external: false,
    cta: "Inspect grading pipeline",
  },
];

export default function WorkShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SHOWCASE_ITEMS.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const active = SHOWCASE_ITEMS[activeIndex];

  return (
    <div
      className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={() => setIsPaused(false)}
    >
      {/* Left: Calm Tab List */}
      <div className="space-y-2.5" role="tablist" aria-label="Systems in use">
        {SHOWCASE_ITEMS.map((item, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <div
              key={item.id}
              className={[
                "rounded-r-xl border-l-2 transition-all duration-300",
                isSelected
                  ? "border-[#0F766E] bg-white shadow-sm"
                  : "border-[#E5E7EB] bg-transparent hover:bg-white/70",
              ].join(" ")}
            >
              <button
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveIndex(idx);
                  setIsPaused(true);
                }}
                className="w-full px-4 py-3.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2"
              >
                <span
                  className={[
                    "block text-[15px] font-semibold transition-colors",
                    isSelected ? "text-[#111827]" : "text-[#4B5563]",
                  ].join(" ")}
                >
                  {item.label}
                </span>
                {isSelected ? (
                  <p className="mt-1.5 text-sm leading-6 text-[#4B5563]">{item.summary}</p>
                ) : null}
              </button>

              {isSelected ? (
                <div className="px-4 pb-3.5">
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex text-sm font-medium text-[#0F766E] hover:underline"
                    >
                      {item.cta} &rarr;
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="inline-flex text-sm font-medium text-[#0F766E] hover:underline"
                    >
                      {item.cta} &rarr;
                    </Link>
                  )}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      {/* Right: Calm Visual Preview Frame */}
      <div className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-[#E5E7EB] bg-[#F8FAFC] px-4 py-2.5">
          <span className="text-xs font-medium text-[#4B5563]">{active.label}</span>
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {SHOWCASE_ITEMS.map((item, idx) => (
              <span
                key={item.id}
                className={[
                  "h-1.5 rounded-full transition-all duration-300",
                  idx === activeIndex ? "w-5 bg-[#0F766E]" : "w-1.5 bg-[#D1D5DB]",
                ].join(" ")}
              />
            ))}
          </div>
        </div>

        <div className="relative aspect-[16/10] w-full bg-[#F8FAFC]">
          {"image" in active ? (
            <Image
              key={active.id}
              src={active.image}
              alt={active.alt}
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover object-top transition-opacity duration-500"
            />
          ) : (
            <div key={active.id} className="h-full w-full transition-opacity duration-500">
              <GradeLoomArchitectureDiagram />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
