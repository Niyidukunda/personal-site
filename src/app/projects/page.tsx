import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

export default function ProjectsPage() {
  return (
    <div>
      <Section contained={false} className="border-b border-[#E5E7EB] bg-[#F8FAFC] py-14 md:py-20">
        <Container>
          <div className="max-w-3xl space-y-4">
            <p className="ds-eyebrow">Projects</p>
            <h1 className="ds-h1">Products &amp; featured work</h1>
            <p className="ds-body">
              Explore our active platforms or review client engineering case studies on our Work
              page.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button href="https://delegateit.live" variant="primary">
                Visit delegateiT
              </Button>
              <Button href="https://practice.delegateit.live" variant="accent">
                Open DelegateIT Practice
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
