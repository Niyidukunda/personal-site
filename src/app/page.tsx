import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import {
  CloudPipelineDiagram,
  ComplianceArchitectureDiagram,
} from "@/components/visuals/ArchitectureDiagrams";
import { formatArticleDate, getAllFeedItems } from "@/lib/writing";

export default function HomePage() {
  const latestArticles = getAllFeedItems().slice(0, 3);

  return (
    <div>
      {/* Calm editorial studio hero */}
      <section className="relative flex min-h-[520px] items-center overflow-hidden bg-[#111827] py-20 md:min-h-[580px] md:py-24">
        <Image
          src="/images/studio-hero.jpg"
          alt="Minimalist architectural studio workspace in natural daylight"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(17,24,39,0.88)_0%,rgba(17,24,39,0.68)_52%,rgba(17,24,39,0.22)_100%)]"
        />
        <Container className="relative z-10">
          <div className="max-w-2xl space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5EEAD4]">
              Del IT+Web &middot; Software &amp; Systems Studio
            </p>
            <h1
              className="text-[2.5rem] font-light leading-[1.1] tracking-[-0.02em] text-white md:text-[3.5rem]"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Practical software, systems, and open collaborations.
            </h1>
            <p className="max-w-xl text-base leading-[1.7] text-white/85 md:text-lg">
              Del IT+Web is a South African engineering studio building focused products &mdash;
              including{" "}
              <a
                href="https://delegateit.live"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-white underline decoration-[#5EEAD4]/70 underline-offset-4 hover:decoration-[#5EEAD4]"
              >
                delegateiT
              </a>{" "}
              and{" "}
              <a
                href="https://practice.delegateit.live"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-white underline decoration-[#5EEAD4]/70 underline-offset-4 hover:decoration-[#5EEAD4]"
              >
                DelegateIT Practice
              </a>{" "}
              &mdash; and sharing notes from real builds.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                href="/projects"
                variant="light"
                analyticsEventName="cta_click"
                analyticsParams={{ location: "hero", label: "projects" }}
              >
                Explore projects
              </Button>
              <Button
                href="/contact"
                variant="outline-light"
                analyticsEventName="cta_click"
                analyticsParams={{ location: "hero", label: "collaborate" }}
              >
                Start a collaboration
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Selected Projects (Visual 2x2 Grid) */}
      <Section contained={false} className="border-b border-[#E5E7EB] bg-[#F8FAFC]">
        <Container>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-2.5">
              <p className="ds-eyebrow">Selected Projects</p>
              <h2 className="ds-h2">Products we run and systems we&rsquo;ve shipped.</h2>
            </div>
            <Link
              href="/projects"
              className="text-sm font-medium text-[#0F766E] underline underline-offset-4 hover:text-[#115E59]"
            >
              View all projects
            </Link>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {/* 1. delegateiT */}
            <article className="flex flex-col overflow-hidden rounded-xl border border-[#E5E7EB] bg-white">
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E5E7EB] bg-[#F8FAFC]">
                <Image
                  src="/images/projects/delegateit-live.png"
                  alt="delegateiT live website"
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <p className="ds-eyebrow">Child Venture &middot; B2B Systems</p>
                  <h3 className="ds-h3 mt-2">delegateiT</h3>
                  <p className="ds-body mt-2.5">
                    Our client-facing B2B arm for South African private practices and independent
                    retail brands &mdash; online booking, digital intake, and automated checkout.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <a
                    href="https://delegateit.live"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-[#0F766E] underline underline-offset-4 hover:text-[#115E59]"
                  >
                    Visit delegateit.live
                  </a>
                  <Link
                    href="/projects#delegateit"
                    className="text-sm text-[#4B5563] hover:text-[#111827] hover:underline"
                  >
                    Project notes
                  </Link>
                </div>
              </div>
            </article>

            {/* 2. DelegateIT Practice */}
            <article className="flex flex-col overflow-hidden rounded-xl border border-[#E5E7EB] bg-white">
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E5E7EB] bg-[#F8FAFC]">
                <Image
                  src="/images/projects/delegateit-practice.png"
                  alt="DelegateIT Practice UNISA Exam Simulator live interface"
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <p className="ds-eyebrow">Product &middot; EdTech</p>
                  <h3 className="ds-h3 mt-2">DelegateIT Practice</h3>
                  <p className="ds-body mt-2.5">
                    Timed UNISA FAC1502 accounting exam simulator with authentic journal and ledger
                    tables, server-side marking, and instant worked solutions.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <a
                    href="https://practice.delegateit.live"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-[#0F766E] underline underline-offset-4 hover:text-[#115E59]"
                  >
                    Open simulator
                  </a>
                  <Link
                    href="/projects#delegateit-practice"
                    className="text-sm text-[#4B5563] hover:text-[#111827] hover:underline"
                  >
                    Architecture
                  </Link>
                </div>
              </div>
            </article>

            {/* 3. SME Compliance & Scoring Platform */}
            <article className="flex flex-col overflow-hidden rounded-xl border border-[#E5E7EB] bg-white">
              <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#E5E7EB] bg-[#F8FAFC]">
                <ComplianceArchitectureDiagram />
              </div>
              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <p className="ds-eyebrow">System Architecture</p>
                  <h3 className="ds-h3 mt-2">SME Compliance &amp; Scoring Platform</h3>
                  <p className="ds-body mt-2.5">
                    Multi-service intake and scoring platform combining Next.js, NestJS, FastAPI,
                    and Keycloak identity across staged AWS environments.
                  </p>
                </div>
                <div className="mt-6">
                  <Link
                    href="/projects#compliance"
                    className="text-sm font-medium text-[#0F766E] underline underline-offset-4 hover:text-[#115E59]"
                  >
                    Read case study
                  </Link>
                </div>
              </div>
            </article>

            {/* 4. Cloud & CI/CD Foundation */}
            <article className="flex flex-col overflow-hidden rounded-xl border border-[#E5E7EB] bg-white">
              <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#E5E7EB] bg-[#F8FAFC]">
                <CloudPipelineDiagram />
              </div>
              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <p className="ds-eyebrow">Infrastructure</p>
                  <h3 className="ds-h3 mt-2">Cloud &amp; CI/CD Foundation</h3>
                  <p className="ds-body mt-2.5">
                    Repeatable Docker Compose, Nginx, and GitHub Actions deployment workflows built
                    for predictable staging and zero-surprise rollbacks.
                  </p>
                </div>
                <div className="mt-6">
                  <Link
                    href="/projects#cloud"
                    className="text-sm font-medium text-[#0F766E] underline underline-offset-4 hover:text-[#115E59]"
                  >
                    Read case study
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </Container>
      </Section>

      {/* Latest Writing & Dispatches */}
      <Section contained={false} className="border-b border-[#E5E7EB] bg-white">
        <Container>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-2.5">
              <p className="ds-eyebrow">Studio Feed</p>
              <h2 className="ds-h2">Latest dispatches &amp; engineering notes.</h2>
            </div>
            <Link
              href="/writing"
              className="text-sm font-medium text-[#0F766E] underline underline-offset-4 hover:text-[#115E59]"
            >
              Open full feed
            </Link>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {latestArticles.map((article) => (
              <Link
                key={article.slug}
                href={`/writing/${article.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-7 transition-colors hover:border-[#0F766E]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#6B7280]">
                    <span className="font-semibold uppercase tracking-[0.08em] text-[#0F766E]">
                      {article.category}
                    </span>
                    <span>{article.type === "update" ? "Dispatch" : article.readingTime}</span>
                  </div>
                  <h3 className="ds-h3 mt-3 group-hover:text-[#0F766E]">{article.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#4B5563]">{article.summary}</p>
                </div>
                <div className="mt-6 flex items-center gap-2 text-xs text-[#6B7280]">
                  <span className="font-medium text-[#111827]">{article.handle}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{formatArticleDate(article.date)}</span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* Child Site Signpost (delegateiT) + Collaborate */}
      <Section contained={false} className="bg-[#F8FAFC]">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white p-8">
              <div>
                <p className="ds-eyebrow">Client &amp; B2B Systems</p>
                <h2 className="ds-h2 mt-2.5">Looking for a booking or retail system?</h2>
                <p className="ds-body mt-3">
                  Our commercial B2B work lives at <strong>delegateiT</strong> &mdash; built for
                  South African private practices and independent retail brands needing online
                  booking, digital intake, and automated checkout.
                </p>
              </div>
              <div className="mt-7">
                <Button href="https://delegateit.live" variant="secondary">
                  Visit delegateit.live
                </Button>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-[#111827] p-8 text-white">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#5EEAD4]">
                  Collaborate
                </p>
                <h2
                  className="mt-2.5 text-[1.875rem] font-light leading-[1.2] tracking-[-0.02em] text-white md:text-[2.25rem]"
                  style={{ fontFamily: "var(--font-serif)" }}
                >
                  Open to software projects and technical partnerships.
                </h2>
                <p className="mt-3 text-base leading-[1.7] text-white/80">
                  If you&rsquo;re building a web platform, learning tool, or automation workflow and
                  want a thoughtful engineering partner, let&rsquo;s talk.
                </p>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button
                  href="/contact"
                  variant="light"
                  analyticsEventName="cta_click"
                  analyticsParams={{ location: "home_collaborate", label: "contact" }}
                >
                  Start a collaboration
                </Button>
                <Button href="mailto:hello@delitweb.com" variant="outline-light">
                  hello@delitweb.com
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
