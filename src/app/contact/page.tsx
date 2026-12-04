import ContactForm from "@/components/contact/ContactForm";
import FastLaneForm from "@/components/contact/FastLaneForm";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

export default function ContactPage() {
  return (
    <div>
      {/* Hero */}
      <Section contained={false} className="border-b border-[#E5E7EB] bg-[#F8FAFC] py-14 md:py-20">
        <Container>
          <div className="max-w-3xl space-y-4">
            <p className="ds-eyebrow">Contact</p>
            <h1 className="ds-h1">Start a conversation</h1>
            <p className="ds-body">
              Send a quick message below, or add project details if you want a faster, more
              specific response.
            </p>
          </div>
        </Container>
      </Section>

      {/* Fast lane */}
      <Section contained={false} className="border-b border-[#E5E7EB] bg-white">
        <Container>
          <div className="max-w-2xl rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] px-6 py-7 md:px-8 md:py-8">
            <h2 className="ds-eyebrow">Fast Lane</h2>
            <p className="mt-2.5 text-sm leading-6 text-[#4B5563]">
              Send a quick note. We reply within one business day.{" "}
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
                    Add details{" "}
                    <span className="font-sans text-base font-normal text-[#6B7280]">(optional)</span>
                  </h2>
                  <p className="mt-1 text-sm leading-6 text-[#6B7280]">
                    Sharing context about your project helps us prepare a more relevant response.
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
            <h2 className="ds-h2 mt-3">Not ready to reach out yet?</h2>
            <p className="ds-body mt-4">
              Review our products, client case studies, or service capabilities before starting a
              conversation.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button
                href="/work"
                variant="primary"
                analyticsEventName="cta_click"
                analyticsParams={{ location: "cta_band", label: "primary" }}
              >
                View selected work
              </Button>
              <Button
                href="/services"
                variant="secondary"
                analyticsEventName="cta_click"
                analyticsParams={{ location: "cta_band", label: "secondary" }}
              >
                Explore services
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
