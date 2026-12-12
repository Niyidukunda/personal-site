import type { Metadata } from "next";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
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
      <section className="border-b border-[#E5E7EB] bg-white py-10 md:py-12">
        <Container>
          <div className="max-w-2xl space-y-2.5">
            <p className="ds-eyebrow">News &amp; Studio Feed</p>
            <h1 className="ds-h1">Writing &amp; dispatches.</h1>
            <p className="ds-body">
              Release notes, architecture breakdowns, and studio updates.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-[#F8FAFC] py-10 md:py-12">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start">
            {/* Main Social + Newsfeed Stream */}
            <div className="min-w-0">
              <WritingFeed items={items} formattedDates={formattedDates} />
            </div>

            {/* Sticky Studio Sidebar */}
            <aside className="min-w-0 space-y-5 lg:sticky lg:top-24">
              <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 space-y-2.5">
                <p className="ds-eyebrow">Studio Feed</p>
                <h2 className="ds-h3">Del IT+Web</h2>
                <p className="text-sm leading-6 text-[#4B5563]">
                  Engineering notes and product dispatches.
                </p>
                <p className="text-xs font-medium text-[#6B7280] pt-1">
                  {items.length} published {items.length === 1 ? "post" : "posts"}
                </p>
              </div>

              <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 space-y-3">
                <p className="ds-eyebrow">Platforms</p>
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
                      href="https://practice.delegateit.live/?view=signin"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#111827] hover:text-[#0F766E] hover:underline"
                    >
                      GradeLoom Prep &rarr;
                    </a>
                    <p className="text-xs text-[#6B7280]">UNISA &amp; online MCQ exam simulator</p>
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 space-y-3">
                <p className="ds-eyebrow">Collaborate</p>
                <p className="text-sm leading-6 text-[#4B5563]">
                  Open to software builds and technical partnerships.
                </p>
                <div className="flex flex-col gap-2">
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
      </section>
    </div>
  );
}
