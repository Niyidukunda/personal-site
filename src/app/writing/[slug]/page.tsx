import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { formatArticleDate, getAllSlugs, getArticleBySlug } from "@/lib/writing";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) {
    return { title: "Article not found" };
  }
  return {
    title: article.title,
    description: article.summary,
    alternates: { canonical: `/writing/${article.slug}` },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <article>
      <Section contained={false} className="border-b border-[#E5E7EB] bg-[#F8FAFC] py-14 md:py-20">
        <Container>
          <div className="mx-auto max-w-3xl space-y-4">
            <Link
              href="/writing"
              className="inline-flex text-sm font-medium text-[#0F766E] hover:underline"
            >
              &larr; All writing
            </Link>
            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-[#6B7280]">
              <span className="font-semibold uppercase tracking-[0.08em] text-[#0F766E]">
                {article.category}
              </span>
              <span aria-hidden="true">&middot;</span>
              <time dateTime={article.date}>{formatArticleDate(article.date)}</time>
              <span aria-hidden="true">&middot;</span>
              <span>{article.readingTime}</span>
            </div>
            <h1 className="ds-h1">{article.title}</h1>
            <p className="ds-body text-lg">{article.summary}</p>
          </div>
        </Container>
      </Section>

      <Section contained={false} className="border-b border-[#E5E7EB] bg-white">
        <Container>
          <div
            className="ds-prose mx-auto max-w-3xl"
            dangerouslySetInnerHTML={{ __html: article.html }}
          />
        </Container>
      </Section>

      <Section contained={false} className="bg-[#F8FAFC]">
        <Container>
          <div className="mx-auto flex max-w-3xl flex-col gap-6 rounded-xl border border-[#E5E7EB] bg-white p-7 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <p className="ds-eyebrow">Collaborate</p>
              <h2 className="ds-h3">Building something similar?</h2>
              <p className="text-sm text-[#4B5563]">
                Reach out to discuss software projects or technical collaborations.
              </p>
            </div>
            <Button href="/contact" variant="primary" className="shrink-0">
              Start a conversation
            </Button>
          </div>
        </Container>
      </Section>
    </article>
  );
}
