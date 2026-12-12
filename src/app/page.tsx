import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import { formatArticleDate, getAllFeedItems } from "@/lib/writing";

const selectedProjects = [
  {
    name: "delegateiT",
    tag: "B2B Systems",
    summary: "Online booking, digital intake, and checkout workflows for private practices and retail brands.",
    href: "https://delegateit.live",
    external: true,
  },
  {
    name: "GradeLoom Prep",
    tag: "EdTech",
    summary: "Timed online exam simulator with structured response tables and server-side marking.",
    href: "https://practice.delegateit.live",
    external: true,
  },
  {
    name: "GradeLoom",
    tag: "AI & EdTech",
    summary: "Configurable AI-assisted grading platform with multi-format document extraction and educator review.",
    href: "/projects#gradeloom",
    external: false,
  },
  {
    name: "SME Compliance & Scoring Platform",
    tag: "Architecture",
    summary: "Multi-service intake and scoring platform built with Next.js, NestJS, FastAPI, and Keycloak.",
    href: "/projects#compliance",
    external: false,
  },
  {
    name: "Cloud & CI/CD Foundation",
    tag: "Infrastructure",
    summary: "Repeatable Docker Compose, Nginx, and GitHub Actions deployment pipelines.",
    href: "/projects#cloud",
    external: false,
  },
] as const;

export default function HomePage() {
  const latestPosts = getAllFeedItems().slice(0, 3);

  return (
    <div>
      {/* Compact studio hero (studio-hero.jpg used exclusively here) */}
      <section className="relative flex min-h-[420px] items-center overflow-hidden bg-[#111827] py-14 md:min-h-[460px] md:py-16">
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
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(17,24,39,0.88)_0%,rgba(17,24,39,0.68)_52%,rgba(17,24,39,0.24)_100%)]"
        />
        <Container className="relative z-10">
          <div className="max-w-xl space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5EEAD4]">
              Del IT+Web &middot; South Africa
            </p>
            <h1
              className="text-[2.25rem] font-light leading-[1.12] tracking-[-0.02em] text-white md:text-[3.25rem]"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Software for businesses, educators, and growing teams.
            </h1>
            <p className="text-base leading-[1.65] text-white/85">
              From client booking and retail platforms to modern learning tools and custom web
              infrastructure.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Button href="/projects" variant="light">
                Explore Projects
              </Button>
              <Button href="/contact" variant="outline-light">
                Contact
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* What We Build */}
      <section className="border-b border-[#E5E7EB] bg-[#F8FAFC] py-12 md:py-16">
        <Container>
          <div className="max-w-2xl space-y-2.5">
            <p className="ds-eyebrow">What We Build</p>
            <h2 className="ds-h2">Three areas of work.</h2>
            <p className="ds-body">
              Del IT+Web builds its own software platforms alongside custom web and cloud systems
              for clients and partners.
            </p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <div className="flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white p-6">
              <div className="space-y-2">
                <h3 className="ds-h3">Business &amp; Client Systems</h3>
                <p className="text-sm leading-6 text-[#4B5563]">
                  Websites, online booking, digital intake, and retail workflows built for private
                  practices and independent brands.
                </p>
              </div>
              <a
                href="https://delegateit.live"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex text-sm font-medium text-[#0F766E] hover:underline"
              >
                Explore delegateiT &rarr;
              </a>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white p-6">
              <div className="space-y-2">
                <h3 className="ds-h3">Learning &amp; Assessment</h3>
                <p className="text-sm leading-6 text-[#4B5563]">
                  Timed online exam simulators for students and configurable AI-assisted grading
                  platforms for educators.
                </p>
              </div>
              <Link
                href="/projects#delegateit-practice"
                className="mt-5 inline-flex text-sm font-medium text-[#0F766E] hover:underline"
              >
                View GradeLoom &amp; Prep &rarr;
              </Link>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white p-6">
              <div className="space-y-2">
                <h3 className="ds-h3">Custom Software &amp; Infrastructure</h3>
                <p className="text-sm leading-6 text-[#4B5563]">
                  Full-stack web applications, backend APIs, and repeatable cloud deployments built
                  with founders and teams.
                </p>
              </div>
              <Link
                href="/contact"
                className="mt-5 inline-flex text-sm font-medium text-[#0F766E] hover:underline"
              >
                Discuss a project &rarr;
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Compact Two-Column Index: Projects + Studio Feed */}
      <section className="border-b border-[#E5E7EB] bg-white py-12 md:py-16">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left: Selected Projects */}
            <div>
              <div className="flex items-baseline justify-between gap-4 border-b border-[#E5E7EB] pb-4">
                <h2 className="ds-h3">Selected Projects</h2>
                <Link
                  href="/projects"
                  className="text-sm font-medium text-[#0F766E] hover:underline"
                >
                  All projects &rarr;
                </Link>
              </div>
              <ul className="divide-y divide-[#E5E7EB]">
                {selectedProjects.map((project) => (
                  <li key={project.name} className="py-4">
                    {project.external ? (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block"
                      >
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="font-medium text-[#111827] group-hover:text-[#0F766E]">
                            {project.name}
                          </span>
                          <span className="shrink-0 text-xs font-medium text-[#0F766E]">
                            {project.tag}
                          </span>
                        </div>
                        <p className="mt-1 text-sm leading-6 text-[#4B5563]">{project.summary}</p>
                      </a>
                    ) : (
                      <Link href={project.href} className="group block">
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="font-medium text-[#111827] group-hover:text-[#0F766E]">
                            {project.name}
                          </span>
                          <span className="shrink-0 text-xs font-medium text-[#0F766E]">
                            {project.tag}
                          </span>
                        </div>
                        <p className="mt-1 text-sm leading-6 text-[#4B5563]">{project.summary}</p>
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Studio Feed */}
            <div>
              <div className="flex items-baseline justify-between gap-4 border-b border-[#E5E7EB] pb-4">
                <h2 className="ds-h3">Studio Feed</h2>
                <Link
                  href="/writing"
                  className="text-sm font-medium text-[#0F766E] hover:underline"
                >
                  Open feed &rarr;
                </Link>
              </div>
              <ul className="divide-y divide-[#E5E7EB]">
                {latestPosts.map((post) => (
                  <li key={post.slug} className="py-4">
                    <Link href={`/writing/${post.slug}`} className="group block">
                      <div className="flex items-center gap-2 text-xs text-[#6B7280]">
                        <span className="font-semibold uppercase tracking-[0.08em] text-[#0F766E]">
                          {post.category}
                        </span>
                        <span aria-hidden="true">&middot;</span>
                        <span>{formatArticleDate(post.date)}</span>
                      </div>
                      <p className="mt-1.5 font-medium text-[#111827] group-hover:text-[#0F766E]">
                        {post.title}
                      </p>
                      <p className="mt-1 text-sm leading-6 text-[#4B5563]">{post.summary}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* Compact Closing Strip */}
      <section className="bg-[#F8FAFC] py-10 md:py-12">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl space-y-1.5">
              <p className="ds-eyebrow">Collaborate</p>
              <p className="text-base text-[#111827]">
                Building a software product or need a technical partner?{" "}
                <Link href="/contact" className="font-medium text-[#0F766E] underline underline-offset-4">
                  Get in touch
                </Link>
                {" "}or email{" "}
                <a href="mailto:hello@delitweb.com" className="font-medium text-[#0F766E] underline underline-offset-4">
                  hello@delitweb.com
                </a>
                .
              </p>
            </div>
            <div className="shrink-0">
              <Button href="https://delegateit.live" variant="secondary">
                Client systems &rarr; delegateit.live
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
