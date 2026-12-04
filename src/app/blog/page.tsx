import Link from "next/link";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

export default function BlogPage() {
  return (
    <Section contained={false} className="border-b border-[#E5E7EB] bg-[#F8FAFC] py-14 md:py-20">
      <Container>
        <div className="max-w-3xl space-y-4">
          <p className="ds-eyebrow">Journal</p>
          <h1 className="ds-h1">Notes &amp; updates</h1>
          <p className="ds-body">Articles and product updates will be published here soon.</p>
          <Link
            href="/"
            className="inline-flex text-sm font-medium text-[#0F766E] underline underline-offset-4 hover:text-[#115E59]"
          >
            Back to home
          </Link>
        </div>
      </Container>
    </Section>
  );
}
