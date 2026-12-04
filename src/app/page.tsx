import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";

const products = [
  {
    eyebrow: "Client & Retail Systems",
    name: "delegateiT",
    description:
      "Calm, reliable online booking, digital intake, and automated checkout systems for South African private practices and independent retail brands.",
    points: [
      "Online booking and digital patient or client intake",
      "Automated checkout and order workflows for independent brands",
      "Built, hosted, and maintained with plain-English support",
    ],
    href: "https://delegateit.live",
    cta: "Visit delegateit.live",
    variant: "primary" as const,
  },
  {
    eyebrow: "UNISA Exam Simulator",
    name: "DelegateIT Practice",
    description:
      "Timed accounting exam practice for UNISA students, starting with FAC1502 across all 15 study units.",
    points: [
      "Authentic journal, ledger, and financial statement tables",
      "Countdown timer with pause/resume and instant worked solutions",
      "Payfast card or EFT access for 30 days of full revision",
    ],
    href: "https://practice.delegateit.live",
    cta: "Open DelegateIT Practice",
    variant: "accent" as const,
  },
] as const;

const capabilities = [
  {
    title: "Websites & Client Systems",
    text: "Clear, fast websites, booking flows, and intake tools tailored to how your business actually works.",
  },
  {
    title: "Software & Integrations",
    text: "Custom web applications, payment workflows, and database-backed tools that replace manual spreadsheets.",
  },
  {
    title: "IT & Cloud Foundations",
    text: "Reliable hosting, domain and DNS setup, authentication, and ongoing support you can reach when it matters.",
  },
] as const;

const selectedWork = [
  {
    title: "SME Compliance & Scoring Platform",
    summary:
      "Multi-service web platform with role-based access, document intake, and automated scoring.",
    image: "/images/work/wave-stats3.png",
    alt: "SME compliance and scoring platform dashboard interface",
    href: "/work#compliance",
  },
  {
    title: "Design-Led Business Website",
    summary:
      "Fast, conversion-ready marketing site built with clean component structure and clear enquiry paths.",
    image: "/images/work/velvet-room-site.png",
    alt: "Velvet Room interior design website homepage",
    href: "/work#website",
  },
] as const;

const steps = [
  {
    number: "01",
    title: "Understand the need",
    text: "We start with your goals, current tools, and constraints, then agree on a clear, realistic scope.",
  },
  {
    number: "02",
    title: "Build something maintainable",
    text: "We choose dependable tools, keep the interface calm and understandable, and test every flow in practice.",
  },
  {
    number: "03",
    title: "Hand over and support",
    text: "Every delivery includes deployment, documentation, and straightforward support after launch.",
  },
] as const;

export default function HomePage() {
  return (
    <div>
      {/* Full-bleed photographic hero */}
      <section className="relative flex min-h-[540px] items-center overflow-hidden bg-[#111827] py-20 md:min-h-[600px] md:py-24">
        <Image
          src="/images/desk-photo.jpg"
          alt="Del IT+Web workspace"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(17,24,39,0.88)_0%,rgba(17,24,39,0.66)_54%,rgba(17,24,39,0.28)_100%)]"
        />
        <Container className="relative z-10">
          <div className="max-w-2xl space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#5EEAD4]">
              Del IT+Web &middot; South Africa
            </p>
            <h1
              className="text-[2.5rem] font-light leading-[1.1] tracking-[-0.02em] text-white md:text-[3.5rem]"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Calm software, client systems, and practical learning tools.
            </h1>
            <p className="max-w-xl text-base leading-[1.7] text-white/85 md:text-lg">
              We build dependable web platforms, everyday business infrastructure, and focused tools
              like <strong className="font-medium text-white">delegateiT</strong> and{" "}
              <strong className="font-medium text-white">DelegateIT Practice</strong>.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                href="#products"
                variant="light"
                analyticsEventName="cta_click"
                analyticsParams={{ location: "hero", label: "products" }}
              >
                Explore our products
              </Button>
              <Button
                href="/contact"
                variant="outline-light"
                analyticsEventName="cta_click"
                analyticsParams={{ location: "hero", label: "contact" }}
              >
                Start a conversation
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Products Showcase */}
      <Section
        contained={false}
        className="border-b border-[#E5E7EB] bg-[#F8FAFC]"
      >
        <Container>
          <div id="products" className="scroll-mt-24">
            <div className="max-w-2xl space-y-3">
              <p className="ds-eyebrow">Our Products</p>
              <h2 className="ds-h2">Two focused platforms, built and run by Del IT+Web.</h2>
              <p className="ds-body">
                Alongside client engineering, we build and operate our own products for South
                African practices, independent brands, and university students.
              </p>
            </div>

            <div className="mt-10 grid gap-8 lg:grid-cols-2">
              {products.map((product) => (
                <article
                  key={product.name}
                  className="flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white p-7 md:p-9"
                >
                  <div>
                    <p className="ds-eyebrow">{product.eyebrow}</p>
                    <h3 className="ds-h2 mt-2.5">{product.name}</h3>
                    <p className="ds-body mt-4">{product.description}</p>
                    <ul className="mt-6 space-y-3 border-t border-[#E5E7EB] pt-6">
                      {product.points.map((point) => (
                        <li key={point} className="flex items-start gap-3 text-sm leading-6 text-[#4B5563]">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F766E]"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-2">
                    <Button
                      href={product.href}
                      variant={product.variant}
                      analyticsEventName="product_cta_click"
                      analyticsParams={{ product: product.name }}
                    >
                      {product.cta}
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* What We Do */}
      <Section contained={false} className="border-b border-[#E5E7EB] bg-white">
        <Container>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="ds-eyebrow">What We Do</p>
              <h2 className="ds-h2">Practical delivery across web, software, and IT.</h2>
            </div>
            <Link
              href="/services"
              className="text-sm font-medium text-[#0F766E] underline underline-offset-4 hover:text-[#115E59]"
            >
              Explore all services
            </Link>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {capabilities.map((item) => (
              <div key={item.title} className="border-t border-[#E5E7EB] pt-6">
                <h3 className="ds-h3">{item.title}</h3>
                <p className="ds-body mt-3">{item.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Selected Work */}
      <Section contained={false} className="border-b border-[#E5E7EB] bg-[#F8FAFC]">
        <Container>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-3">
              <p className="ds-eyebrow">Selected Work</p>
              <h2 className="ds-h2">Recent client and platform delivery.</h2>
            </div>
            <Link
              href="/work"
              className="text-sm font-medium text-[#0F766E] underline underline-offset-4 hover:text-[#115E59]"
            >
              View all work
            </Link>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {selectedWork.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group overflow-hidden rounded-xl border border-[#E5E7EB] bg-white transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E5E7EB] bg-[#F8FAFC]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-6">
                  <h3 className="ds-h3">{item.title}</h3>
                  <p className="ds-body mt-2.5">{item.summary}</p>
                  <span className="mt-4 inline-flex text-sm font-medium text-[#0F766E] underline underline-offset-4">
                    Read case study
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* How We Work */}
      <Section contained={false} className="border-b border-[#E5E7EB] bg-white">
        <Container>
          <div className="max-w-2xl space-y-3">
            <p className="ds-eyebrow">How We Work</p>
            <h2 className="ds-h2">Clear scope, steady execution, proper handover.</h2>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.number} className="rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-7">
                <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[#0F766E]">
                  {step.number}
                </span>
                <h3 className="ds-h3 mt-3">{step.title}</h3>
                <p className="ds-body mt-3">{step.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Closing CTA */}
      <Section contained={false} className="bg-[#F8FAFC]">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <p className="ds-eyebrow">Get In Touch</p>
            <h2 className="ds-h2 mt-3">Have a system or website in mind?</h2>
            <p className="ds-body mt-4">
              Tell us what you need to build or simplify. We reply within one business day in plain
              English.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button
                href="/contact"
                variant="primary"
                analyticsEventName="cta_click"
                analyticsParams={{ location: "home_cta", label: "contact" }}
              >
                Start a conversation
              </Button>
              <Button href="mailto:hello@delitweb.com" variant="secondary">
                hello@delitweb.com
              </Button>
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
