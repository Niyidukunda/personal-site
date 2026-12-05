import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";
import FastLaneForm from "@/components/contact/FastLaneForm";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Collaborate",
  description:
    "Reach out to Del IT+Web for software projects, engineering collaborations, or technical partnerships.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div>
      <section className="border-b border-[#E5E7EB] bg-[#F8FAFC] py-10 md:py-14">
        <Container>
          <div className="max-w-2xl space-y-3">
            <p className="ds-eyebrow">Collaborate</p>
            <h1 className="ds-h1">Start a conversation</h1>
            <p className="ds-body">
              Open to software projects and technical partnerships. For private practice or retail
              systems, visit{" "}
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
      </section>

      <section className="bg-white py-12 md:py-16">
        <Container>
          <div className="max-w-2xl rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] px-6 py-7 md:px-8">
            <h2 className="ds-eyebrow">Quick Note</h2>
            <p className="mt-2 text-sm leading-6 text-[#4B5563]">
              Send a short note or email{" "}
              <a
                href="mailto:hello@delitweb.com"
                className="rounded-sm font-medium text-[#0F766E] underline underline-offset-4 hover:text-[#115E59] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2"
              >
                hello@delitweb.com
              </a>
              .
            </p>
            <FastLaneForm />
          </div>

          <div className="mt-10 max-w-2xl border-t border-[#E5E7EB] pt-8">
            <details className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2">
                <div>
                  <h2 className="ds-h3">
                    Add project context{" "}
                    <span className="font-sans text-base font-normal text-[#6B7280]">(optional)</span>
                  </h2>
                  <p className="mt-1 text-sm leading-6 text-[#6B7280]">
                    Optional scope, stack, or timeline details.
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
                  Fields marked <span aria-hidden="true">*</span> are required.
                </p>
                <ContactForm />
              </div>
            </details>
          </div>
        </Container>
      </section>
    </div>
  );
}
