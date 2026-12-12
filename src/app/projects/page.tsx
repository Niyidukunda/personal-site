import type { Metadata } from "next";
import Image from "next/image";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import {
  CloudPipelineDiagram,
  ComplianceArchitectureDiagram,
  GradeLoomArchitectureDiagram,
  LmsArchitectureDiagram,
} from "@/components/visuals/ArchitectureDiagrams";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Platforms, software engineering builds, and infrastructure work from Del IT+Web.",
  alternates: { canonical: "/projects" },
};

const ventures = [
  {
    id: "delegateit",
    eyebrow: "B2B Systems",
    title: "delegateiT",
    summary:
      "Online booking, digital intake, and automated checkout systems for private practices and independent retail brands.",
    image: "/images/projects/delegateit-live.png",
    alt: "delegateiT live website",
    stack: ["WordPress / Spectra", "Cal.com", "SureForms"],
    href: "https://delegateit.live",
    cta: "Visit delegateit.live",
  },
  {
    id: "delegateit-practice",
    eyebrow: "EdTech Platform",
    title: "GradeLoom Prep",
    summary:
      "An online exam and assessment simulator especially useful for UNISA and online MCQ-style exam preparation — letting students choose their subject, practise with structured layouts and pause/resume timers, and receive instant server-side marking.",
    image: "/images/projects/delegateit-practice.png",
    alt: "GradeLoom Prep online exam simulator interface",
    stack: ["JavaScript", "Vercel Functions", "Supabase", "Payfast + EFT"],
    href: "https://practice.delegateit.live/?view=signin",
    cta: "Open GradeLoom Prep Dashboard",
  },
] as const;

const engineeringProjects = [
  {
    id: "gradeloom",
    eyebrow: "AI & EdTech · In Development",
    title: "GradeLoom",
    summary:
      "A data-driven AI grading platform where rubrics, topics, and scoring weights live as configurable data — combining multi-format document extraction (PDF, DOCX, PPTX, batch ZIP) with schema-validated scoring and human-in-the-loop educator review.",
    stack: ["Next.js 16", "Prisma 7", "PostgreSQL", "OpenAI", "Zod", "TypeScript"],
    diagram: "gradeloom" as const,
  },
  {
    id: "compliance",
    eyebrow: "System Architecture",
    title: "SME Compliance & Scoring Platform",
    summary:
      "Separated Next.js intake, NestJS workflow APIs, and FastAPI scoring behind Keycloak OIDC and Dockerized AWS deployments.",
    stack: ["Next.js", "NestJS", "FastAPI", "Keycloak", "PostgreSQL", "AWS"],
    diagram: "compliance" as const,
  },
  {
    id: "cloud",
    eyebrow: "Infrastructure & CI/CD",
    title: "Cloud & Deployment Automation",
    summary:
      "Standardized Docker Compose orchestration, Nginx reverse proxying, and GitHub Actions pipelines with scoped secrets.",
    stack: ["Docker Compose", "GitHub Actions", "Nginx", "AWS EC2", "Vercel"],
    diagram: "cloud" as const,
  },
  {
    id: "lms",
    eyebrow: "Learning Systems",
    title: "Coding & Robotics Learning Platform",
    summary:
      "Structured WordPress and Tutor LMS build mapping multi-phase coding and robotics curricula to role-based student and instructor workflows.",
    stack: ["WordPress", "Tutor LMS", "Role Workflows"],
    diagram: "lms" as const,
  },
  {
    id: "website",
    eyebrow: "Web Engineering",
    title: "Velvet Room Interiors",
    summary:
      "Component-led Next.js and Tailwind marketing site tuned for fast static delivery and clean mobile enquiry flows.",
    stack: ["Next.js", "Tailwind CSS", "Vercel"],
    image: "/images/work/velvet-room-site.png",
    alt: "Velvet Room interior design website",
  },
] as const;

export default function ProjectsPage() {
  return (
    <div>
      <section className="border-b border-[#E5E7EB] bg-[#F8FAFC] py-10 md:py-14">
        <Container>
          <div className="max-w-2xl space-y-3">
            <p className="ds-eyebrow">Projects</p>
            <h1 className="ds-h1">Platforms &amp; engineering builds.</h1>
            <p className="ds-body">
              Products we operate alongside software, infrastructure, and web systems.
            </p>
          </div>
        </Container>
      </section>

      {/* Active Platforms */}
      <section className="border-b border-[#E5E7EB] bg-white py-10 md:py-14">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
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
                <div className="flex flex-1 flex-col justify-between p-6 md:p-7">
                  <div>
                    <p className="ds-eyebrow">{venture.eyebrow}</p>
                    <h2 className="ds-h2 mt-1.5">{venture.title}</h2>
                    <p className="ds-body mt-2.5">{venture.summary}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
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
                  <div className="mt-6">
                    <Button href={venture.href} variant="primary">
                      {venture.cta}
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Engineering & Systems Projects */}
      <section className="bg-white py-4 md:py-6">
        <Container>
          <div className="divide-y divide-[#E5E7EB]">
            {engineeringProjects.map((project) => (
              <article id={project.id} key={project.id} className="scroll-mt-24 py-10 md:py-12">
                <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
                  <div className="lg:col-span-6">
                    <div className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-[#F8FAFC]">
                      {"diagram" in project && project.diagram === "gradeloom" ? (
                        <div className="aspect-[16/10] w-full">
                          <GradeLoomArchitectureDiagram />
                        </div>
                      ) : null}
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

                  <div className="space-y-4 lg:col-span-6">
                    <div>
                      <p className="ds-eyebrow">{project.eyebrow}</p>
                      <h2 className="ds-h2 mt-1.5">{project.title}</h2>
                    </div>
                    <p className="ds-body">{project.summary}</p>
                    <div className="flex flex-wrap gap-2">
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
      </section>
    </div>
  );
}
