"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Article } from "@/lib/writing";

type WritingFeedProps = {
  items: Article[];
  formattedDates: Record<string, string>;
};

export default function WritingFeed({ items, formattedDates }: WritingFeedProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>("All");
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const categories = useMemo(() => {
    const unique = new Set<string>();
    items.forEach((item) => unique.add(item.category));
    return Array.from(unique);
  }, [items]);

  const filterPills = ["All", "Articles", "Updates", ...categories];

  const filteredItems = useMemo(() => {
    if (selectedFilter === "All") return items;
    if (selectedFilter === "Articles") return items.filter((item) => item.type === "article");
    if (selectedFilter === "Updates") return items.filter((item) => item.type === "update");
    return items.filter((item) => item.category === selectedFilter);
  }, [items, selectedFilter]);

  const handleCopyLink = async (slug: string) => {
    const url = `${window.location.origin}/writing/${slug}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedSlug(slug);
      setTimeout(() => setCopiedSlug((prev) => (prev === slug ? null : prev)), 2000);
    } catch {
      // Clipboard blocked; ignore silently
    }
  };

  return (
    <div className="min-w-0 space-y-6">
      {/* Filter pills */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter feed posts">
        {filterPills.map((pill) => {
          const active = selectedFilter === pill;
          return (
            <button
              key={pill}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedFilter(pill)}
              className={[
                "rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2",
                active
                  ? "bg-[#111827] text-white"
                  : "border border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#111827] hover:text-[#111827]",
              ].join(" ")}
            >
              {pill}
            </button>
          );
        })}
      </div>

      {/* Feed stream */}
      {filteredItems.length === 0 ? (
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-8 text-center">
          <p className="ds-body">No posts match this filter yet.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredItems.map((item) => {
            const isUpdate = item.type === "update";
            const dateLabel = formattedDates[item.slug] ?? item.date;

            return (
              <article
                key={item.slug}
                className="rounded-xl border border-[#E5E7EB] bg-white p-6 md:p-7"
              >
                {/* Author / Feed Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-[#E5E7EB] bg-[#F8FAFC]">
                      <Image
                        src="/images/about/about-alt-1.png"
                        alt={item.author}
                        fill
                        sizes="36px"
                        className="object-cover object-[center_20%]"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-1.5 text-sm">
                        <span className="font-semibold text-[#111827]">{item.author}</span>
                        <span className="text-[#6B7280]">{item.handle}</span>
                      </div>
                      <p className="text-xs text-[#6B7280]">
                        <time dateTime={item.date}>{dateLabel}</time>
                        {!isUpdate ? (
                          <>
                            <span aria-hidden="true"> &middot; </span>
                            <span>{item.readingTime}</span>
                          </>
                        ) : null}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 rounded-full bg-[#0F766E]/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#0F766E]">
                    {item.category}
                  </span>
                </div>

                {/* Body */}
                {isUpdate ? (
                  <div className="mt-4 min-w-0 space-y-4">
                    <div
                      className="break-words text-[15px] leading-[1.7] text-[#111827] [&_code]:break-all [&_code]:rounded [&_code]:border [&_code]:border-[#E5E7EB] [&_code]:bg-[#F8FAFC] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-[0.88em] [&_a]:font-medium [&_a]:text-[#0F766E] [&_a]:underline [&_a]:underline-offset-4"
                      dangerouslySetInnerHTML={{ __html: item.html }}
                    />

                    {item.coverImage ? (
                      <div className="overflow-hidden rounded-lg border border-[#E5E7EB] bg-[#F8FAFC]">
                        <div className="relative aspect-[16/9] w-full">
                          <Image
                            src={item.coverImage}
                            alt={item.title}
                            fill
                            sizes="(min-width: 1024px) 640px, 100vw"
                            className="object-cover object-top"
                          />
                        </div>
                        {item.externalUrl && item.externalLabel ? (
                          <a
                            href={item.externalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between gap-2 border-t border-[#E5E7EB] bg-white px-4 py-2.5 text-xs font-medium text-[#111827] transition-colors hover:bg-[#F8FAFC]"
                          >
                            <span className="truncate">{item.externalLabel}</span>
                            <span className="shrink-0 text-[#0F766E]">Open &rarr;</span>
                          </a>
                        ) : null}
                      </div>
                    ) : item.externalUrl && item.externalLabel ? (
                      <a
                        href={item.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-2 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] px-4 py-3 text-xs font-medium text-[#111827] transition-colors hover:border-[#0F766E]"
                      >
                        <span className="truncate">{item.externalLabel}</span>
                        <span className="shrink-0 text-[#0F766E]">Open &rarr;</span>
                      </a>
                    ) : null}
                  </div>
                ) : (
                  <div className="mt-4">
                    <Link
                      href={`/writing/${item.slug}`}
                      className="group block rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-4"
                    >
                      <h2 className="ds-h3 transition-colors group-hover:text-[#0F766E]">
                        {item.title}
                      </h2>
                      <p className="mt-2 text-sm leading-6 text-[#4B5563]">{item.summary}</p>
                    </Link>
                  </div>
                )}

                {/* Footer Actions */}
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E7EB] pt-3.5 text-xs">
                  {isUpdate ? (
                    <Link
                      href={`/writing/${item.slug}`}
                      className="font-medium text-[#4B5563] hover:text-[#111827] hover:underline"
                    >
                      Permalink
                    </Link>
                  ) : (
                    <Link
                      href={`/writing/${item.slug}`}
                      className="font-medium text-[#0F766E] underline underline-offset-4 hover:text-[#115E59]"
                    >
                      Read article &rarr;
                    </Link>
                  )}

                  <button
                    type="button"
                    onClick={() => handleCopyLink(item.slug)}
                    className="rounded-md px-2 py-1 font-medium text-[#6B7280] transition-colors hover:bg-[#F8FAFC] hover:text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
                  >
                    {copiedSlug === item.slug ? "Copied" : "Copy link"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
