import CapabilitySection from "@/components/services/CapabilitySection";
import ServicesNav from "@/components/services/ServicesNav";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

const capabilities = [
  {
    id: "product-strategy",
    title: "Product Strategy",
    lede:
      "Clarify product direction, delivery boundaries, and execution priorities before engineering acceleration.",
    covers: [
      "Problem framing, scope definition, and roadmap sequencing",
      "Capability mapping across users, workflows, and service boundaries",
      "Delivery planning that aligns release stages with business constraints",
    ],
    outcomes: [
      "Teams focus on high-value increments with fewer priority resets",
      "Roadmaps become decision tools instead of static documentation",
      "Stakeholders align on what ships now, next, and later",
    ],
    signals: [
      "Clear product scope documented and approved",
      "Prioritized release plan with dependency mapping",
      "Decision criteria defined for backlog intake and changes",
      "Success metrics established for early delivery stages",
    ],
  },
  {
    id: "systems-architecture",
    title: "Systems Architecture",
    lede:
      "Design application and service architecture that balances change velocity with long-term maintainability.",
    covers: [
      "Domain-aligned boundaries for frontend, API, and backend services",
      "Data flow and integration patterns across internal and third-party systems",
      "Architecture tradeoff analysis for scale, complexity, and team ownership",
    ],
    outcomes: [
      "Service interactions become easier to reason about and evolve",
      "Architecture supports parallel delivery across product and platform tracks",
      "Technical risk is surfaced earlier and reduced before release",
    ],
    signals: [
      "Architecture blueprint signed off by engineering stakeholders",
      "Interface contracts and integration boundaries documented",
      "Non-functional requirements translated into implementation constraints",
      "Migration path defined for legacy dependencies where needed",
    ],
  },
  {
    id: "cloud-platform",
    title: "Cloud & Platform",
    lede:
      "Establish repeatable platform foundations for stable delivery across environments.",
    covers: [
      "Environment architecture for development, staging, and production",
      "CI/CD workflow design and release orchestration",
      "Infrastructure configuration baselines and runtime hardening",
      "Operational readiness for scaling, rollback, and incident response",
    ],
    outcomes: [
      "Deployments become predictable and easier to audit",
      "Release throughput improves without reducing control",
      "Platform operations spend less time on manual recovery work",
    ],
    signals: [
      "Deployment pipeline executes with consistent quality gates",
      "Environment parity validated across release stages",
      "Rollback and recovery paths tested and documented",
      "Ownership model defined for ongoing platform support",
    ],
  },
  {
    id: "identity-security-compliance",
    title: "Identity, Security & Compliance",
    lede:
      "Integrate identity and control frameworks into delivery rather than treating security as a final-step review.",
    covers: [
      "Authentication and authorization model design",
      "Access control, secrets handling, and session security patterns",
      "Compliance-oriented controls for auditability and policy alignment",
    ],
    outcomes: [
      "Security decisions are embedded in architecture and release workflows",
      "Access governance improves while preserving engineering velocity",
      "Audit and compliance preparation becomes less reactive",
    ],
    signals: [
      "Role and permission model implemented with least-privilege defaults",
      "Identity lifecycle flows defined for onboarding and revocation",
      "Control evidence mapped to operational processes",
      "Security review checkpoints integrated into delivery lifecycle",
    ],
  },
  {
    id: "observability-reliability",
    title: "Observability & Reliability",
    lede:
      "Build visibility and reliability practices that support confident operation after launch.",
    covers: [
      "Monitoring strategy across application, infrastructure, and user-impact metrics",
      "Alerting and incident triage workflows",
      "Reliability patterns for failure isolation and graceful degradation",
      "Operational runbooks and readiness processes",
    ],
    outcomes: [
      "Teams detect and resolve issues faster with clearer signals",
      "Operational risk decreases through tested response patterns",
      "Service performance remains stable as usage and complexity grow",
    ],
    signals: [
      "Observability dashboards map to critical user journeys",
      "Alert thresholds tuned to actionable operational states",
      "Incident response playbooks validated in routine drills",
      "Reliability objectives tracked and reviewed with delivery teams",
    ],
  },
] as const;

const deliverySteps = [
  {
    title: "Diagnose",
    description:
      "Assess product, architecture, and delivery constraints to identify the highest-value intervention points.",
  },
  {
    title: "Design",
    description:
      "Define target architecture, execution phases, and ownership boundaries before build acceleration.",
  },
  {
    title: "Deliver",
    description:
      "Implement prioritized capabilities with controlled rollout, quality gates, and production readiness checks.",
  },
  {
    title: "Support",
    description:
      "Stabilize operations through documentation, handover, and structured ongoing advisory support.",
  },
] as const;

export default function ServicesPage() {
  return (
    <div>
      <Section contained={false} className="border-b border-[#E5E7EB] bg-[#F8FAFC] py-14 md:py-20">
        <Container>
          <div className="max-w-3xl space-y-5">
            <p className="ds-eyebrow">Services</p>
            <h1 className="ds-h1">Practical engineering from strategy to support.</h1>
            <p className="ds-body">
              Capability depth across product strategy, systems architecture, cloud delivery, and
              everyday operational reliability.
            </p>
            <div className="border-t border-[#E5E7EB] pt-6">
              <ServicesNav items={capabilities} />
            </div>
          </div>
        </Container>
      </Section>

      <Section contained={false} className="border-b border-[#E5E7EB] bg-white py-0 md:py-0">
        <Container>
          <div className="divide-y divide-[#E5E7EB]">
            {capabilities.map((capability) => (
              <CapabilitySection
                key={capability.id}
                id={capability.id}
                title={capability.title}
                lede={capability.lede}
                covers={capability.covers}
                outcomes={capability.outcomes}
                signals={capability.signals}
              />
            ))}
          </div>
        </Container>
      </Section>

      <Section contained={false} className="border-b border-[#E5E7EB] bg-[#F8FAFC]">
        <Container>
          <div className="rounded-xl border border-[#E5E7EB] bg-white p-7 md:p-9">
            <p className="ds-eyebrow">Delivery Rhythm</p>
            <h2 className="ds-h2 mt-2">How work runs</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {deliverySteps.map((step) => (
                <div key={step.title} className="border-t border-[#E5E7EB] pt-4 space-y-2">
                  <h3 className="ds-eyebrow text-[#111827]">{step.title}</h3>
                  <p className="text-sm leading-6 text-[#4B5563]">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section contained={false} className="bg-white">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <p className="ds-eyebrow">Get In Touch</p>
            <h2 className="ds-h2 mt-3">Need steady technical execution for your next phase?</h2>
            <p className="ds-body mt-4">
              Engagements are structured around clear scope, practical architecture, and clean
              handover.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button
                href="/contact"
                variant="primary"
                analyticsEventName="cta_click"
                analyticsParams={{ location: "services_cta", label: "contact" }}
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
