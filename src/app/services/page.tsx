import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Services & Client Systems",
  description:
    "Client-facing booking, intake, and retail systems live at delegateit.live; software engineering collaborations live at Del IT+Web.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div>
      <Section contained={false} className="border-b border-[#E5E7EB] bg-[#F8FAFC] py-14 md:py-20">
        <Container>
          <div className="max-w-3xl space-y-4">
            <p className="ds-eyebrow">Two Focused Tracks</p>
            <h1 className="ds-h1">Client systems on delegateiT. Software builds here.</h1>
            <p className="ds-body">
              We separated our B2B client services from our engineering lab so each audience gets
              a clearer, calmer experience.
            </p>
          </div>
        </Container>
      </Section>

      <Section contained={false} className="bg-white">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-8">
              <div>
                <p className="ds-eyebrow">Business &amp; Retail Systems</p>
                <h2 className="ds-h2 mt-2.5">delegateiT</h2>
                <p className="ds-body mt-3">
                  Online booking, digital intake forms, and automated checkout systems for South
                  African private practices and independent retail brands.
                </p>
              </div>
              <div className="mt-7">
                <Button href="https://delegateit.live" variant="primary">
                  Visit delegateit.live
                </Button>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white p-8">
              <div>
                <p className="ds-eyebrow">Engineering Collaborations</p>
                <h2 className="ds-h2 mt-2.5">Del IT+Web Studio</h2>
                <p className="ds-body mt-3">
                  Custom web applications, learning platforms, cloud infrastructure, and technical
                  partnerships.
                </p>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button href="/projects" variant="secondary">
                  View projects
                </Button>
                <Button href="/contact" variant="accent">
                  Collaborate
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
