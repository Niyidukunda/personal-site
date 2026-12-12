import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Services & Client Systems",
  description:
    "Client booking, intake, and retail systems on delegateiT; software collaborations on Del IT+Web.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div>
      <section className="border-b border-[#E5E7EB] bg-[#F8FAFC] py-10 md:py-14">
        <Container>
          <div className="max-w-2xl space-y-3">
            <p className="ds-eyebrow">Capabilities</p>
            <h1 className="ds-h1">Client systems on delegateiT. Software builds here.</h1>
          </div>
        </Container>
      </section>

      <section className="bg-white py-12 md:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-7">
              <div>
                <p className="ds-eyebrow">Business &amp; Retail Systems</p>
                <h2 className="ds-h2 mt-2">delegateiT</h2>
                <p className="ds-body mt-2.5">
                  Online booking, digital intake, and automated checkout systems for private
                  practices and independent retail brands.
                </p>
              </div>
              <div className="mt-6">
                <Button href="https://delegateit.live" variant="primary">
                  Visit delegateit.live
                </Button>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white p-7">
              <div>
                <p className="ds-eyebrow">Engineering Collaborations</p>
                <h2 className="ds-h2 mt-2">Del IT+Web</h2>
                <p className="ds-body mt-2.5">
                  Custom web applications, assessment tools, cloud infrastructure, and technical
                  partnerships.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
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
      </section>
    </div>
  );
}
