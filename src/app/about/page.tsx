import type { Metadata } from "next";
import Image from "next/image";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "About",
  description:
    "Del IT+Web is a South African software and systems studio founded by Fidele Niyidukunda — building delegateiT, DelegateIT Practice, and collaborative software projects.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Del IT+Web",
    description: "Software, systems, and practical learning tools built in South Africa.",
    url: "https://www.delitweb.com/about",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <div>
      <Section contained={false} className="border-b border-[#E5E7EB] bg-[#F8FAFC] py-14 md:py-20">
        <Container>
          <div className="grid gap-10 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:items-center">
            <div className="max-w-2xl space-y-5">
              <p className="ds-eyebrow">About Del IT+Web</p>
              <h1 className="ds-h1">A calm software &amp; systems studio in South Africa.</h1>
              <p className="ds-body">
                Del IT+Web builds practical web platforms, infrastructure workflows, and focused
                digital tools &mdash; including our B2B systems arm{" "}
                <a
                  href="https://delegateit.live"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#0F766E] underline underline-offset-4"
                >
                  delegateiT
                </a>{" "}
                and our UNISA exam simulator{" "}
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
              <p className="ds-muted md:text-base">
                Registered company: DEL IT AND WEB (Pty) Ltd &middot; Reg. 2024/221522/07
              </p>
            </div>

            <div className="relative mx-auto aspect-[4/5] w-full max-w-[280px] overflow-hidden rounded-xl border border-[#E5E7EB] bg-white md:justify-self-end">
              <Image
                src="/images/about/about-alt-1.png"
                alt="Fidele Niyidukunda, founder of Del IT+Web"
                fill
                priority
                sizes="(min-width: 768px) 280px, 80vw"
                className="object-cover object-[center_22%]"
              />
            </div>
          </div>
        </Container>
      </Section>

      <Section contained={false} className="border-b border-[#E5E7EB] bg-white">
        <Container>
          <div className="grid gap-10 md:grid-cols-2">
            <div className="space-y-4">
              <p className="ds-eyebrow">Founder</p>
              <h2 className="ds-h2">Fidele Niyidukunda</h2>
              <p className="ds-body">
                My background spans electronic engineering coursework, IT support, networking, and
                full-stack software development with Next.js, TypeScript, Node.js, PostgreSQL, and
                Docker.
              </p>
              <p className="ds-body">
                Teaching and course facilitation in coding and robotics also shaped how we build:
                keep interfaces understandable, test things under real constraints, and document
                systems so people can actually maintain them.
              </p>
            </div>

            <div className="space-y-4 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-7">
              <p className="ds-eyebrow">How We Work</p>
              <h2 className="ds-h3">Small scope, clear architecture, real handover.</h2>
              <ul className="space-y-3 pt-2 text-sm leading-6 text-[#4B5563]">
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F766E]" aria-hidden="true" />
                  <span>Start with the actual workflow constraint before picking tools.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F766E]" aria-hidden="true" />
                  <span>Prefer simple, static-first or modular services over unnecessary complexity.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F766E]" aria-hidden="true" />
                  <span>Share what we learn openly through projects and technical writing.</span>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Section contained={false} className="bg-[#F8FAFC]">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <p className="ds-eyebrow">Collaborate</p>
            <h2 className="ds-h2 mt-3">Want to build or collaborate on a project?</h2>
            <p className="ds-body mt-4">
              Tell us what you&rsquo;re working on, or browse our latest engineering notes first.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button href="/contact" variant="primary">
                Start a collaboration
              </Button>
              <Button href="/writing" variant="secondary">
                Read writing
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
