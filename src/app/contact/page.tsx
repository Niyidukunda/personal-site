import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import FastLaneForm from "@/components/contact/FastLaneForm";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Collaborate",
  description:
    "Reach out to Del IT+Web for software projects, engineering collaborations, or technical partnerships.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div>
      {/* Hero */}
      <Section contained={false} className="border-b border-[#E5E7EB] bg-[#F8FAFC] py-14 md:py-20">
        <Container>
          <div className="max-w-3xl space-y-4">
            <p className="ds-eyebrow">Collaborate</p>
            <h1 className="ds-h1">Start a conversation</h1>
            <p className="ds-body">
              Open to software projects, technical collaborations, and product engineering
              partnerships. For private practice or retail booking systems, visit{" "}
              <a
                href="https://delegateit.live"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#0F766E] underline underline-offset-4 hover:text-[#115E59]"
              >
                delegateit.live
              </a>
              .
            </p>
          </div>
        </Container>
      </Section>

      {/* Fast lane */}
      <Section contained={false} className="border-b border-[#E5E7EB] bg-white">
        <Container>
          <div className="max-w-2xl rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] px-6 py-7 md:px-8 md:py-8">
            <h2 className="ds-eyebrow">Quick Note</h2>
            <p className="mt-2.5 text-sm leading-6 text-[#4B5563]">
              Send a short note about what you&rsquo;re building. We reply within one business day.{" "}
              <a
                href="mailto:hello@delitweb.com"
                className="rounded-sm font-medium text-[#0F766E] underline underline-offset-4 hover:text-[#115E59] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2"
              >
                hello@delitweb.com
              </a>
            </p>
            <FastLaneForm />
          </div>

          {/* Structured enquiry — optional detail */}
          <div className="mt-12 max-w-2xl border-t border-[#E5E7EB] pt-10">
            <details className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2">
                <div>
                  <h2 className="ds-h3">
                    Add project context{" "}
                    <span className="font-sans text-base font-normal text-[#6B7280]">(optional)</span>
                  </h2>
                  <p className="mt-1 text-sm leading-6 text-[#6B7280]">
                    Sharing scope, stack, or timeline helps us prepare a more relevant response.
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="flex-shrink-0 text-[#0F766E] transition-transform duration-200 group-open:rotate-180"
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path
                      d="M5 7.5L10 12.5L15 7.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </summary>

              <div className="mt-6">
                <p className="mb-6 text-sm leading-6 text-[#6B7280]">
                  Fields marked <span aria-hidden="true">*</span> are required. The form opens a
                  pre-filled email draft &mdash; review it and send.
                </p>
                <ContactForm />
              </div>
            </details>
          </div>
        </Container>
      </Section>

      {/* CTA band */}
      <Section contained={false} className="bg-[#F8FAFC]">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <p className="ds-eyebrow">Explore First</p>
            <h2 className="ds-h2 mt-3">Want to see how we build?</h2>
            <p className="ds-body mt-4">
              Browse our shipped products, system diagrams, and engineering notes before reaching
              out.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button href="/projects" variant="primary">
                Explore projects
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
