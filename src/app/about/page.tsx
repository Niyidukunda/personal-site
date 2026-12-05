import type { Metadata } from "next";
import Image from "next/image";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "About",
  description:
    "Del IT+Web is a South African software and systems studio founded by Fidele Niyidukunda.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Del IT+Web",
    description: "Software, systems, and practical digital tools built in South Africa.",
    url: "https://www.delitweb.com/about",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <div>
      <section className="border-b border-[#E5E7EB] bg-[#F8FAFC] py-10 md:py-14">
        <Container>
          <div className="grid gap-10 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] md:items-center">
            <div className="max-w-2xl space-y-4">
              <p className="ds-eyebrow">About</p>
              <h1 className="ds-h1">Del IT+Web</h1>
              <p className="ds-body">
                A South African software and systems studio building{" "}
                <a
                  href="https://delegateit.live"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#0F766E] underline underline-offset-4"
                >
                  delegateiT
                </a>
                ,{" "}
                <a
                  href="https://practice.delegateit.live"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#0F766E] underline underline-offset-4"
                >
                  DelegateIT Practice
                </a>
                , and custom web infrastructure.
              </p>
              <p className="ds-muted">
                Registered company: DEL IT AND WEB (Pty) Ltd &middot; Reg. 2024/221522/07
              </p>
            </div>

            <div className="relative mx-auto aspect-[4/5] w-full max-w-[260px] overflow-hidden rounded-xl border border-[#E5E7EB] bg-white md:justify-self-end">
              <Image
                src="/images/about/about-alt-1.png"
                alt="Fidele Niyidukunda, founder of Del IT+Web"
                fill
                priority
                sizes="(min-width: 768px) 260px, 80vw"
                className="object-cover object-[center_22%]"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-12 md:py-16">
        <Container>
          <div className="grid gap-10 md:grid-cols-2">
            <div className="space-y-4">
              <p className="ds-eyebrow">Founder</p>
              <h2 className="ds-h2">Fidele Niyidukunda</h2>
              <p className="ds-body">
                Del IT+Web is led by Fidele Niyidukunda, whose work spans electronic engineering
                coursework, IT infrastructure, networking, and full-stack software development with
                Next.js, TypeScript, Node.js, PostgreSQL, and Docker.
              </p>
              <p className="ds-body">
                Experience in teaching and technical facilitation shapes how the studio works: keep
                interfaces clear, test under real constraints, and leave behind systems teams can
                maintain.
              </p>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-7">
              <div className="space-y-3">
                <p className="ds-eyebrow">Focus</p>
                <h2 className="ds-h3">Software &amp; collaborations</h2>
                <p className="text-sm leading-6 text-[#4B5563]">
                  We partner with founders, educators, and technical teams on web platforms,
                  assessment tools, and automation workflows.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button href="/contact" variant="primary">
                  Collaborate
                </Button>
                <Button href="/projects" variant="secondary">
                  View projects
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
