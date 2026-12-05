import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import WritingFeed from "@/components/writing/WritingFeed";
import { formatArticleDate, getAllFeedItems } from "@/lib/writing";

export const metadata: Metadata = {
  title: "Writing & Feed",
  description:
    "Studio dispatches, engineering notes, and architecture breakdowns from Del IT+Web.",
  alternates: { canonical: "/writing" },
};

export default function WritingPage() {
  const items = getAllFeedItems();
  const formattedDates: Record<string, string> = {};
  items.forEach((item) => {
    formattedDates[item.slug] = formatArticleDate(item.date);
  });

  return (
    <div>
      <Section contained={false} className="border-b border-[#E5E7EB] bg-white py-12 md:py-16">
        <Container>
          <div className="max-w-3xl space-y-3">
            <p className="ds-eyebrow">News &amp; Studio Feed</p>
            <h1 className="ds-h1">Writing &amp; dispatches.</h1>
            <p className="ds-body">
              Short shipping updates alongside longer technical notes from building{" "}
              <a
                href="https://delegateit.live"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#0F766E] underline underline-offset-4"
              >
                delegateiT
              </a>{" "}
              and{" "}
              <a
                href="https://practice.delegateit.live"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#0F766E] underline underline-offset-4"
              >
                DelegateIT Practice
              </a>
              .
            </p>
          </div>
        </Container>
      </Section>

      <Section contained={false} className="bg-[#F8FAFC] py-10 md:py-14">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
            {/* Main Social + Newsfeed Stream */}
            <div className="min-w-0">
              <WritingFeed items={items} formattedDates={formattedDates} />
            </div>

            {/* Sticky Studio Sidebar */}
            <aside className="min-w-0 space-y-6 lg:sticky lg:top-24">
              <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 space-y-3">
                <p className="ds-eyebrow">Studio Feed</p>
                <h2 className="ds-h3">Del IT+Web</h2>
                <p className="text-sm leading-6 text-[#4B5563]">
                  A calm log of releases, architecture decisions, and experiments. Published directly
                  from our Git-backed Markdown pipeline.
                </p>
                <p className="text-xs font-medium text-[#6B7280] pt-1">
                  {items.length} published {items.length === 1 ? "post" : "posts"}
                </p>
              </div>

              <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 space-y-3">
                <p className="ds-eyebrow">Active Ventures</p>
                <ul className="space-y-2.5 text-sm">
                  <li>
                    <a
                      href="https://delegateit.live"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#111827] hover:text-[#0F766E] hover:underline"
                    >
                      delegateiT &rarr;
                    </a>
                    <p className="text-xs text-[#6B7280]">Booking, intake &amp; retail systems</p>
                  </li>
                  <li className="border-t border-[#E5E7EB] pt-2.5">
                    <a
                      href="https://practice.delegateit.live"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#111827] hover:text-[#0F766E] hover:underline"
                    >
                      DelegateIT Practice &rarr;
                    </a>
                    <p className="text-xs text-[#6B7280]">UNISA FAC1502 exam simulator</p>
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 space-y-4">
                <p className="ds-eyebrow">Collaborate</p>
                <p className="text-sm leading-6 text-[#4B5563]">
                  Working on a software project or technical collaboration?
                </p>
                <div className="flex flex-col gap-2.5">
                  <Button href="/contact" variant="primary" className="w-full">
                    Start a conversation
                  </Button>
                  <Link
                    href="/projects"
                    className="text-center text-xs font-medium text-[#0F766E] hover:underline"
                  >
                    Explore projects
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </Section>
    </div>
  );
}
