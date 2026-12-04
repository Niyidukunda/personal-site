import Image from "next/image";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

const flagshipPlatforms = [
  {
    id: "delegateit",
    eyebrow: "Client & Retail Systems",
    title: "delegateiT",
    summary:
      "Calm, reliable online booking, digital intake, and automated checkout systems for South African private practices and independent retail brands.",
    points: [
      "Online booking and digital patient or client intake",
      "Automated checkout and order workflows for independent brands",
      "Built, hosted, and maintained with plain-English support",
    ],
    href: "https://delegateit.live",
    cta: "Visit delegateit.live",
  },
  {
    id: "delegateit-practice",
    eyebrow: "UNISA Exam Simulator",
    title: "DelegateIT Practice",
    summary:
      "Timed accounting exam practice for UNISA students, starting with FAC1502 across all 15 study units.",
    points: [
      "Authentic journal, ledger, and financial statement response tables",
      "Countdown timer with pause/resume and instant worked solutions",
      "30-day full revision access via Payfast card or manual EFT",
    ],
    href: "https://practice.delegateit.live",
    cta: "Open DelegateIT Practice",
  },
] as const;

const caseStudies = [
  {
    id: "compliance",
    title: "SME Compliance & Scoring Platform",
    positioning:
      "Multi-service platform for compliance workflows, role-based access, and automated scoring.",
    outcome:
      "Delivered a modular release foundation that improved compliance velocity across staging and production.",
    context:
      "A compliance team needed secure intake, role-based access, and scoring workflows with predictable delivery across environments.",
    architecture: [
      "Next.js frontend with domain-aligned API boundaries",
      "NestJS and FastAPI services separated by workflow and scoring domains",
      "Keycloak identity plus Dockerized CI/CD across staged AWS environments",
    ],
    success: [
      "Service boundaries reduced coupling and release risk",
      "Centralized identity standards improved access consistency",
      "Staged infrastructure patterns increased deployment repeatability",
    ],
    snapshotTitle: "Stack",
    snapshotPoints: [
      "Next.js",
      "NestJS + FastAPI",
      "Keycloak",
      "Docker",
      "AWS EC2 / S3",
      "GitHub Actions",
    ],
    proofImage: {
      src: "/images/work/wave-stats3.png",
      alt: "SME compliance and scoring platform dashboard interface",
    },
  },
  {
    id: "website",
    title: "Design-Led Business Website",
    positioning:
      "Performance-focused marketing website for a design-driven business.",
    outcome:
      "Shipped a fast conversion-ready site with clean structure and reliable release flow.",
    context:
      "The brief required design-accurate implementation, clear conversion flow, and strong performance from day one.",
    architecture: [
      "Next.js build with component-led page architecture",
      "Tailwind system for consistent UI execution",
      "Static optimization and Vercel release workflow tuned for SEO and speed",
    ],
    success: [
      "Design intent translated cleanly into production UI",
      "Content structure simplified future edits",
      "Conversion pathways remained clear across devices",
    ],
    snapshotTitle: "Delivery",
    snapshotPoints: [
      "Next.js",
      "Tailwind",
      "Static Optimization",
      "Vercel",
      "SEO Structure",
      "Performance Tuning",
    ],
    proofImage: {
      src: "/images/work/velvet-room-site.png",
      alt: "Velvet Room interior design website homepage",
    },
  },
  {
    id: "lms",
    title: "Coding & Robotics Learning Platform",
    positioning:
      "LMS platform built for phased curriculum delivery and progression.",
    outcome:
      "Established a scalable curriculum system that supports progression across learner levels.",
    context:
      "An education program needed trackable learner progression and role-aware workflows across multiple skill phases.",
    architecture: [
      "WordPress foundation with modular content structure",
      "Tutor LMS integration for enrollment and progression tracking",
      "Role-based flows aligned to student, instructor, and admin operations",
    ],
    success: [
      "Phased curriculum mapping supported growth without rework",
      "Role-aware flows improved usability across levels",
      "Structured delivery kept releases consistent over time",
    ],
    snapshotTitle: "Platform",
    snapshotPoints: [
      "WordPress",
      "Tutor LMS",
      "Phase Mapping",
      "Role Flows",
      "Content Structuring",
    ],
  },
  {
    id: "cloud",
    title: "Cloud Infrastructure & Deployment Automation",
    positioning:
      "Deployment and CI/CD foundation for multi-service production workloads.",
    outcome:
      "Standardized release infrastructure reduced deployment friction across staging and production.",
    context:
      "The team needed a repeatable infrastructure model for multi-service releases with stronger operational confidence.",
    architecture: [
      "Docker Compose orchestration for cross-environment service coordination",
      "AWS EC2 host provisioning with repeatable deployment baselines",
      "Nginx routing and GitHub Actions pipelines with integrated secrets workflow",
    ],
    success: [
      "Stable environment workflows lowered release risk",
      "Automated pipelines shortened feedback cycles",
      "Repeatable patterns improved operational reliability",
    ],
    snapshotTitle: "Infrastructure",
    snapshotPoints: [
      "Docker Compose",
      "EC2 Provisioning",
      "Nginx Proxy",
      "GitHub Actions",
      "Secrets Management",
    ],
  },
] as const;

export default function WorkPage() {
  return (
    <div>
      <Section contained={false} className="border-b border-[#E5E7EB] bg-[#F8FAFC] py-14 md:py-20">
        <Container>
          <div className="max-w-3xl space-y-5">
            <p className="ds-eyebrow">Selected Work</p>
            <h1 className="ds-h1">Platforms &amp; client delivery.</h1>
            <p className="ds-body">
              Flagship products built and operated by Del IT+Web, alongside client systems across
              full-stack engineering and cloud infrastructure.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-[#E5E7EB] pt-6 text-sm">
              <a href="#flagship" className="font-medium text-[#0F766E] hover:underline">
                Flagship Platforms
              </a>
              <a href="#compliance" className="text-[#4B5563] hover:text-[#111827] hover:underline">
                Compliance Platform
              </a>
              <a href="#website" className="text-[#4B5563] hover:text-[#111827] hover:underline">
                Business Website
              </a>
              <a href="#lms" className="text-[#4B5563] hover:text-[#111827] hover:underline">
                Learning Platform
              </a>
              <a href="#cloud" className="text-[#4B5563] hover:text-[#111827] hover:underline">
                Cloud Automation
              </a>
            </div>
          </div>
        </Container>
      </Section>

      {/* Flagship Platforms */}
      <Section contained={false} className="border-b border-[#E5E7EB] bg-white">
        <Container>
          <div id="flagship" className="scroll-mt-24">
            <div className="max-w-2xl space-y-2">
              <p className="ds-eyebrow">Flagship Platforms</p>
              <h2 className="ds-h2">Built and operated in-house.</h2>
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-2">
              {flagshipPlatforms.map((platform) => (
                <article
                  key={platform.id}
                  id={platform.id}
                  className="flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-7 md:p-8"
                >
                  <div>
                    <p className="ds-eyebrow">{platform.eyebrow}</p>
                    <h3 className="ds-h2 mt-2">{platform.title}</h3>
                    <p className="ds-body mt-3">{platform.summary}</p>
                    <ul className="mt-5 space-y-2.5 border-t border-[#E5E7EB] pt-5">
                      {platform.points.map((point) => (
                        <li key={point} className="flex items-start gap-3 text-sm leading-6 text-[#4B5563]">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F766E]"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="mt-7">
                    <Button href={platform.href} variant="primary">
                      {platform.cta}
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Client & Engineering Case Studies */}
      <Section contained={false} className="border-b border-[#E5E7EB] bg-white py-0 md:py-0">
        <Container>
          <div className="divide-y divide-[#E5E7EB]">
            {caseStudies.map((study) => (
              <article id={study.id} key={study.title} className="scroll-mt-24 py-14 md:py-16">
                <div className="grid gap-8 lg:grid-cols-2 lg:items-start lg:gap-12">
                  <div className="lg:sticky lg:top-24 lg:self-start">
                    <div>
                      <h2 className="ds-h2">{study.title}</h2>
                      <p className="mt-3 ds-body">{study.positioning}</p>
                      <p className="mt-3 text-sm font-medium text-[#111827]">
                        Outcome: <span className="font-normal text-[#4B5563]">{study.outcome}</span>
                      </p>
                    </div>

                    <div className="mt-7">
                      <div className="rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-5">
                        <h3 className="ds-eyebrow">{study.snapshotTitle}</h3>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {study.snapshotPoints.map((point) => (
                            <span
                              key={point}
                              className="rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#4B5563]"
                            >
                              {point}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-8 lg:border-l lg:border-[#E5E7EB] lg:pl-8">
                    {"proofImage" in study && study.proofImage ? (
                      <div className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-2">
                        <div className="overflow-hidden rounded-lg border border-[#E5E7EB] bg-white">
                          <Image
                            src={study.proofImage.src}
                            alt={study.proofImage.alt}
                            width={1600}
                            height={900}
                            sizes="(min-width: 1024px) 42vw, 92vw"
                            className="h-[260px] w-full object-cover object-top md:h-[300px] lg:h-[320px]"
                          />
                        </div>
                      </div>
                    ) : null}

                    <div>
                      <h3 className="ds-eyebrow">Context</h3>
                      <p className="mt-3 ds-body">{study.context}</p>
                    </div>

                    <div>
                      <h3 className="ds-eyebrow">Technical Architecture</h3>
                      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6 text-[#4B5563]">
                        {study.architecture.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="ds-eyebrow">What Changed</h3>
                      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6 text-[#4B5563]">
                        {study.success.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* Closing CTA */}
      <Section contained={false} className="bg-[#F8FAFC]">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <p className="ds-eyebrow">Next Step</p>
            <h2 className="ds-h2 mt-3">Planning a similar build?</h2>
            <p className="ds-body mt-4">
              Share what you are trying to ship or simplify. We&rsquo;ll outline a practical path
              forward.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button href="/contact" variant="primary">
                Start a conversation
              </Button>
              <Button href="/services" variant="secondary">
                Explore services
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
