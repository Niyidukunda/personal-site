import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { formatArticleDate, getAllArticles } from "@/lib/writing";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Technical notes, architecture breakdowns, and studio updates from Del IT+Web.",
  alternates: { canonical: "/writing" },
};

export default function WritingPage() {
  const articles = getAllArticles();

  return (
    <div>
      <Section contained={false} className="border-b border-[#E5E7EB] bg-[#F8FAFC] py-14 md:py-20">
        <Container>
          <div className="max-w-3xl space-y-4">
            <p className="ds-eyebrow">Writing</p>
            <h1 className="ds-h1">Engineering notes &amp; studio updates.</h1>
            <p className="ds-body">
              Practical write-ups on software architecture, deployment workflows, and lessons from
              building products like delegateiT and DelegateIT Practice.
            </p>
          </div>
        </Container>
      </Section>

      <Section contained={false} className="bg-white">
        <Container>
          {articles.length === 0 ? (
            <p className="ds-body">No articles published yet.</p>
          ) : (
            <div className="divide-y divide-[#E5E7EB] border-y border-[#E5E7EB]">
              {articles.map((article) => (
                <article key={article.slug} className="py-8 md:py-10">
                  <Link
                    href={`/writing/${article.slug}`}
                    className="group block rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-4"
                  >
                    <div className="flex flex-wrap items-center gap-3 text-xs text-[#6B7280]">
                      <span className="font-semibold uppercase tracking-[0.08em] text-[#0F766E]">
                        {article.category}
                      </span>
                      <span aria-hidden="true">&middot;</span>
                      <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
                      <span aria-hidden="true">&middot;</span>
                      <span>{article.readingTime}</span>
                    </div>
                    <h2 className="ds-h2 mt-2.5 transition-colors group-hover:text-[#0F766E]">
                      {article.title}
                    </h2>
                    <p className="ds-body mt-3 max-w-3xl">{article.summary}</p>
                    <span className="mt-4 inline-flex text-sm font-medium text-[#0F766E] underline underline-offset-4">
                      Read article
                    </span>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </Container>
      </Section>
    </div>
  );
}
