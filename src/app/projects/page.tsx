import type { Metadata } from "next";
import Image from "next/image";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import {
  CloudPipelineDiagram,
  ComplianceArchitectureDiagram,
  LmsArchitectureDiagram,
} from "@/components/visuals/ArchitectureDiagrams";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Ventures and software engineering projects built by Del IT+Web, including delegateiT, DelegateIT Practice, and cloud systems.",
  alternates: { canonical: "/projects" },
};

const ventures = [
  {
    id: "delegateit",
    eyebrow: "Child Venture · B2B Systems",
    title: "delegateiT",
    summary:
      "Our client-facing B2B platform for South African private practices and independent retail brands — delivering online booking, digital intake, and automated checkout.",
    image: "/images/projects/delegateit-live.png",
    alt: "delegateiT live website",
    stack: ["WordPress / Spectra", "Cal.com", "SureForms", "Editorial Design Print"],
    href: "https://delegateit.live",
    cta: "Visit delegateit.live",
  },
  {
    id: "delegateit-practice",
    eyebrow: "Product · UNISA Exam Simulator",
    title: "DelegateIT Practice",
    summary:
      "Timed accounting exam practice for UNISA FAC1502 students across 15 study units, with authentic journal and ledger tables, server-side marking, and Payfast or EFT access.",
    image: "/images/projects/delegateit-practice.png",
    alt: "DelegateIT Practice UNISA Exam Simulator live interface",
    stack: ["JavaScript", "Vercel Functions", "Supabase", "Payfast + EFT"],
    href: "https://practice.delegateit.live",
    cta: "Open DelegateIT Practice",
  },
] as const;

const engineeringProjects = [
  {
    id: "compliance",
    eyebrow: "System Architecture",
    title: "SME Compliance & Scoring Platform",
    problem:
      "A compliance team needed structured document intake, role-based access, and automated scoring across separate staging and production environments.",
    built:
      "Separated the Next.js frontend, NestJS workflow API, and FastAPI scoring service behind Keycloak OIDC and Dockerized AWS deployments.",
    stack: ["Next.js", "NestJS", "FastAPI", "Keycloak", "PostgreSQL", "AWS EC2 / S3"],
    diagram: "compliance" as const,
  },
  {
    id: "cloud",
    eyebrow: "Infrastructure & CI/CD",
    title: "Cloud Infrastructure & Deployment Automation",
    problem:
      "Multi-service releases required repeatable staging parity, managed secrets, and fast rollback paths without manual server configuration.",
    built:
      "Standardized Docker Compose service orchestration, Nginx reverse proxying, and GitHub Actions pipelines with environment-scoped secrets.",
    stack: ["Docker Compose", "GitHub Actions", "Nginx", "AWS EC2", "Vercel"],
    diagram: "cloud" as const,
  },
  {
    id: "lms",
    eyebrow: "Learning Systems",
    title: "Coding & Robotics Learning Platform",
    problem:
      "An education programme needed phased curriculum progression and role-aware workflows for students, instructors, and cohort administrators.",
    built:
      "Built a structured WordPress + Tutor LMS platform mapping multi-phase coding and robotics modules to tracked learner milestones.",
    stack: ["WordPress", "Tutor LMS", "Role Workflows", "Curriculum Mapping"],
    diagram: "lms" as const,
  },
  {
    id: "website",
    eyebrow: "Web Engineering",
    title: "Velvet Room Interiors",
    problem:
      "A design-driven interior studio needed a fast, high-craft web presence with clean mobile responsiveness and clear enquiry paths.",
    built:
      "Implemented a component-led Next.js and Tailwind site with static optimization and automated Vercel previews.",
    stack: ["Next.js", "Tailwind CSS", "Static Optimization", "Vercel"],
    image: "/images/work/velvet-room-site.png",
    alt: "Velvet Room interior design website",
  },
] as const;

export default function ProjectsPage() {
  return (
    <div>
      <Section contained={false} className="border-b border-[#E5E7EB] bg-[#F8FAFC] py-14 md:py-20">
        <Container>
          <div className="max-w-3xl space-y-4">
            <p className="ds-eyebrow">Projects</p>
            <h1 className="ds-h1">Ventures &amp; engineering builds.</h1>
            <p className="ds-body">
              Products we operate in-house alongside software, infrastructure, and web systems built
              with partners and clients.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-[#E5E7EB] pt-5 text-sm">
              <a href="#ventures" className="font-medium text-[#0F766E] hover:underline">
                Ventures
              </a>
              <a href="#compliance" className="text-[#4B5563] hover:text-[#111827] hover:underline">
                Compliance Platform
              </a>
              <a href="#cloud" className="text-[#4B5563] hover:text-[#111827] hover:underline">
                Cloud &amp; CI/CD
              </a>
              <a href="#lms" className="text-[#4B5563] hover:text-[#111827] hover:underline">
                Learning Platform
              </a>
              <a href="#website" className="text-[#4B5563] hover:text-[#111827] hover:underline">
                Velvet Room
              </a>
            </div>
          </div>
        </Container>
      </Section>

      {/* Ventures */}
      <Section contained={false} className="border-b border-[#E5E7EB] bg-white">
        <Container>
          <div id="ventures" className="scroll-mt-24">
            <div className="max-w-2xl space-y-2">
              <p className="ds-eyebrow">Active Ventures</p>
              <h2 className="ds-h2">Built and operated by Del IT+Web.</h2>
            </div>

            <div className="mt-10 grid gap-8 lg:grid-cols-2">
              {ventures.map((venture) => (
                <article
                  key={venture.id}
                  id={venture.id}
                  className="flex scroll-mt-24 flex-col overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#F8FAFC]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E5E7EB] bg-white">
                    <Image
                      src={venture.image}
                      alt={venture.alt}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-7 md:p-8">
                    <div>
                      <p className="ds-eyebrow">{venture.eyebrow}</p>
                      <h3 className="ds-h2 mt-2">{venture.title}</h3>
                      <p className="ds-body mt-3">{venture.summary}</p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {venture.stack.map((item) => (
                          <span
                            key={item}
                            className="rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1 text-xs font-medium text-[#4B5563]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="mt-7">
                      <Button href={venture.href} variant="primary">
                        {venture.cta}
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Engineering & Systems Projects */}
      <Section contained={false} className="border-b border-[#E5E7EB] bg-white py-0 md:py-0">
        <Container>
          <div className="divide-y divide-[#E5E7EB]">
            {engineeringProjects.map((project) => (
              <article id={project.id} key={project.id} className="scroll-mt-24 py-14 md:py-16">
                <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
                  <div className="lg:col-span-6">
                    <div className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#F8FAFC]">
                      {"diagram" in project && project.diagram === "compliance" ? (
                        <div className="aspect-[16/10] w-full">
                          <ComplianceArchitectureDiagram />
                        </div>
                      ) : null}
                      {"diagram" in project && project.diagram === "cloud" ? (
                        <div className="aspect-[16/10] w-full">
                          <CloudPipelineDiagram />
                        </div>
                      ) : null}
                      {"diagram" in project && project.diagram === "lms" ? (
                        <div className="aspect-[16/10] w-full">
                          <LmsArchitectureDiagram />
                        </div>
                      ) : null}
                      {"image" in project && project.image ? (
                        <div className="relative aspect-[16/10] w-full bg-white">
                          <Image
                            src={project.image}
                            alt={project.alt}
                            fill
                            sizes="(min-width: 1024px) 50vw, 100vw"
                            className="object-cover object-top"
                          />
                        </div>
                      ) : null}
                    </div>
                  </div>

                  <div className="space-y-5 lg:col-span-6">
                    <div>
                      <p className="ds-eyebrow">{project.eyebrow}</p>
                      <h2 className="ds-h2 mt-2">{project.title}</h2>
                    </div>
                    <div className="space-y-3">
                      <p className="ds-body">
                        <strong className="font-semibold text-[#111827]">Context:</strong>{" "}
                        {project.problem}
                      </p>
                      <p className="ds-body">
                        <strong className="font-semibold text-[#111827]">What we built:</strong>{" "}
                        {project.built}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {project.stack.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-[#E5E7EB] bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#4B5563]"
                        >
                          {item}
                        </span>
                      ))}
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
            <p className="ds-eyebrow">Collaborate</p>
            <h2 className="ds-h2 mt-3">Want to build something together?</h2>
            <p className="ds-body mt-4">
              We&rsquo;re open to focused software projects and engineering partnerships. For client
              booking or retail systems, visit{" "}
              <a
                href="https://delegateit.live"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#0F766E] underline underline-offset-4"
              >
                delegateit.live
              </a>
              .
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button href="/contact" variant="primary">
                Start a collaboration
              </Button>
              <Button href="/writing" variant="secondary">
                Read engineering notes
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
