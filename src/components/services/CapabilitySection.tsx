import CollapsibleList from "@/components/ui/CollapsibleList";

type CapabilitySectionProps = {
  id: string;
  title: string;
  lede: string;
  covers: readonly string[];
  outcomes: readonly string[];
  signals: readonly string[];
};

export default function CapabilitySection({
  id,
  title,
  lede,
  covers,
  outcomes,
  signals,
}: CapabilitySectionProps) {
  const signalItems = signals.map((item) => (
    <span key={item} className="flex items-start gap-2.5">
      <span aria-hidden="true" className="mt-0.5 text-[#0F766E]">&#10003;</span>
      <span>{item}</span>
    </span>
  ));

  return (
    <article id={id} className="relative scroll-mt-24 py-12 md:py-14">
      <div className="grid gap-8 lg:grid-cols-2 lg:items-start lg:gap-12">
        <div className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <h2 className="ds-h2">{title}</h2>
          <p className="ds-body">{lede}</p>
        </div>

        <div className="space-y-6 lg:border-l lg:border-[#E5E7EB] lg:pl-8">
          <section className="space-y-2">
            <h3 className="ds-eyebrow">What it covers</h3>
            <CollapsibleList items={covers} visibleCount={1} moreLabel="Show more coverage" lessLabel="Show less" />
          </section>

          <section className="space-y-2">
            <h3 className="ds-eyebrow">Typical outcomes</h3>
            <CollapsibleList items={outcomes} visibleCount={1} moreLabel="Show more outcomes" lessLabel="Show less" />
          </section>

          <section className="space-y-2">
            <h3 className="ds-eyebrow">Signals of completion</h3>
            <CollapsibleList
              items={signalItems}
              visibleCount={1}
              moreLabel="Show more signals"
              lessLabel="Show less"
              ulClassName="space-y-1.5 pl-1 text-sm text-[#4B5563]"
            />
          </section>
        </div>
      </div>
    </article>
  );
}
