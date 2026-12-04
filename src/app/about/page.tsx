import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "About the business",
  description:
    "DEL IT AND WEB is a South African technology business providing web development, software solutions, IT support and practical learning platforms.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About DEL IT AND WEB",
    description: "Tech that works. Support you can trust.",
    url: "https://www.delitweb.com/about",
    type: "website",
  },
};

const services = [
  {
    title: "Web and software",
    text: "Websites, applications and integrations built around the work your business needs to do.",
  },
  {
    title: "IT support and networks",
    text: "Practical troubleshooting, connectivity support and dependable systems for everyday operations.",
  },
  {
    title: "Learning technology",
    text: "Online learning tools, assessment workflows and digital resources that make teaching and study easier to manage.",
  },
] as const;

const approach = [
  {
    title: "Understand the need",
    text: "Start with your goals, current systems, budget and constraints. Agree on what a useful result looks like.",
  },
  {
    title: "Build with purpose",
    text: "Choose a manageable solution, communicate progress clearly and check that it works in practice.",
  },
  {
    title: "Support what we deliver",
    text: "Include deployment, documentation and handover so the solution can be maintained after launch.",
  },
] as const;

export default function AboutPage() {
  return (
    <div>
      <Section contained={false} className="border-b border-[#E5E7EB] bg-[#F8FAFC] py-14 md:py-20">
        <Container>
          <div className="grid gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:items-center">
            <div className="space-y-5 max-w-3xl">
              <p className="ds-eyebrow">About DEL IT AND WEB</p>
              <h1 className="ds-h1">
                Tech that works.
                <br />
                Support you can trust.
              </h1>
              <p className="ds-body">
                We help businesses and education organisations turn practical needs into useful
                digital systems &mdash; from a clear, reliable website to the software and support
                behind daily operations.
              </p>
              <p className="ds-muted md:text-base">
                A registered South African business, working online with clients through focused
                development, consultation and ongoing support.
              </p>
            </div>
            <div className="rounded-xl border border-[#E5E7EB] bg-white p-6">
              <p className="ds-eyebrow">Built Around Your Work</p>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-[#4B5563]">
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F766E]" aria-hidden="true" />
                  <span>Clear scope and useful outcomes</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F766E]" aria-hidden="true" />
                  <span>Practical, maintainable solutions</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F766E]" aria-hidden="true" />
                  <span>Support that stays understandable</span>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <Section contained={false} className="border-b border-[#E5E7EB] bg-white">
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            <div className="space-y-4">
              <h2 className="ds-h2">Our purpose</h2>
              <p className="ds-body">
                Technology should help people get things done. DEL IT AND WEB brings software
                development, infrastructure and hands-on support together so that the tools you use
                fit the way you work.
              </p>
            </div>
            <div className="space-y-4">
              <h2 className="ds-h2">What matters to us</h2>
              <p className="ds-body">
                Consistency, integrity and customer care guide our work. We value honest
                communication, realistic commitments and solutions that remain useful beyond the
                initial delivery.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <div key={service.title} className="border-t border-[#E5E7EB] pt-5">
                <h3 className="ds-h3">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#4B5563]">{service.text}</p>
              </div>
            ))}
          </div>

          <Link
            href="/services"
            className="mt-8 inline-block rounded-sm text-sm font-medium text-[#0F766E] underline underline-offset-4 hover:text-[#115E59]"
          >
            Explore our services
          </Link>
        </Container>
      </Section>

      <Section contained={false} className="border-b border-[#E5E7EB] bg-[#F8FAFC]">
        <Container>
          <p className="ds-eyebrow">Process</p>
          <h2 className="ds-h2 mt-2">How we work</h2>
          <dl className="mt-8 grid gap-8 md:grid-cols-3">
            {approach.map((step) => (
              <div key={step.title} className="rounded-xl border border-[#E5E7EB] bg-white p-6 space-y-3">
                <dt className="ds-h3">{step.title}</dt>
                <dd className="text-sm leading-7 text-[#4B5563]">{step.text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      <Section contained={false} className="border-b border-[#E5E7EB] bg-white">
        <Container>
          <div className="grid gap-8 md:grid-cols-2 md:items-start">
            <div className="space-y-4">
              <p className="ds-eyebrow">Our Products</p>
              <h2 className="ds-h2">delegateiT &amp; DelegateIT Practice</h2>
              <p className="ds-body">
                <strong>delegateiT</strong> provides calm online booking, digital intake, and
                automated checkout systems for South African private practices and independent
                retail brands. <strong>DelegateIT Practice</strong> brings that same clarity to
                university exam preparation through an online UNISA simulator starting with
                FAC1502 accounting.
              </p>
              <div className="flex flex-wrap gap-5 pt-1">
                <a
                  href="https://delegateit.live/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-[#0F766E] underline underline-offset-4 hover:text-[#115E59]"
                >
                  Visit delegateit.live
                </a>
                <a
                  href="https://practice.delegateit.live/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-[#0F766E] underline underline-offset-4 hover:text-[#115E59]"
                >
                  Explore DelegateIT Practice
                </a>
              </div>
            </div>

            <div className="flex items-start gap-5 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-6">
              <Image
                src="/images/about/about-alt-1.png"
                alt="Fidele Niyidukunda, founder of DEL IT AND WEB"
                width={88}
                height={104}
                className="h-24 w-20 shrink-0 rounded-lg object-cover object-[center_27%]"
                sizes="80px"
              />
              <div className="space-y-2">
                <h2 className="text-base font-semibold text-[#111827]">Founder and director</h2>
                <p className="text-sm leading-7 text-[#4B5563]">
                  Fidele Niyidukunda brings experience across IT support, software development and
                  technology education. His approach is practical and people-focused: understand the
                  problem, build carefully and help others use the result with confidence.
                </p>
              </div>
            </div>
          </div>
          <p className="mt-8 text-xs text-[#6B7280]">
            Registered company: DEL IT AND WEB &middot; Registration number 2024/221522/07
          </p>
        </Container>
      </Section>

      <Section contained={false} className="bg-[#F8FAFC]">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="ds-h2">Let&rsquo;s make technology work for you.</h2>
            <p className="ds-body mt-4">
              Tell us what you need, what is getting in the way and where you want to go.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button
                href="/contact"
                variant="primary"
                analyticsEventName="cta_click"
                analyticsParams={{ location: "about", label: "contact" }}
              >
                Start a conversation
              </Button>
              <Button href="/work" variant="secondary">
                View selected work
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
