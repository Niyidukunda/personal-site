import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";

export default function Footer() {
  return (
    <footer className="border-t border-[#E5E7EB] bg-[#F8FAFC]">
      <Container className="py-10 md:py-12">
        <div className="grid gap-8 md:grid-cols-[minmax(0,1.4fr)_repeat(2,minmax(0,1fr))]">
          <div className="space-y-3">
            <Link
              href="/"
              className="inline-flex w-fit items-center gap-2.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2"
              aria-label="Del IT+Web home"
            >
              <Image
                src="/images/icononly-teal.png"
                alt="del IT & Web"
                width={920}
                height={1102}
                className="h-8 w-auto"
              />
              <span className="text-[17px] font-semibold tracking-[-0.025em] text-[#111827]">
                del IT <span className="font-medium text-[#0F766E]">&amp;</span> Web
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-6 text-[#4B5563]">
              Software, systems, and open collaborations from South Africa.
            </p>
            <p className="text-xs text-[#6B7280]">
              DEL IT AND WEB (Pty) Ltd &middot; Reg. 2024/221522/07
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="ds-eyebrow">Our Platforms</h2>
            <p className="text-xs leading-5 text-[#6B7280]">
              Visit our dedicated platforms built for specific workflows:
            </p>
            <ul className="space-y-3 text-sm text-[#4B5563]">
              <li>
                <span className="block text-xs text-[#6B7280]">
                  For client booking, digital intake &amp; checkout:
                </span>
                <a
                  href="https://delegateit.live"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#111827] transition-colors hover:text-[#0F766E] hover:underline"
                >
                  delegateiT &rarr;
                </a>
              </li>
              <li>
                <span className="block text-xs text-[#6B7280]">
                  For UNISA &amp; online MCQ-style exam prep:
                </span>
                <a
                  href="https://practice.delegateit.live/?view=signin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#111827] transition-colors hover:text-[#0F766E] hover:underline"
                >
                  GradeLoom Prep &rarr;
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h2 className="ds-eyebrow">Studio</h2>
            <ul className="space-y-2 text-sm text-[#4B5563]">
              <li>
                <Link href="/projects" className="transition-colors hover:text-[#0F766E] hover:underline">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/writing" className="transition-colors hover:text-[#0F766E] hover:underline">
                  Writing
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-[#0F766E] hover:underline">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-[#0F766E] hover:underline">
                  Collaborate
                </Link>
              </li>
              <li>
                <a
                  href="mailto:hello@delitweb.com"
                  className="transition-colors hover:text-[#0F766E] hover:underline"
                >
                  hello@delitweb.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-[#E5E7EB] pt-5 text-xs text-[#6B7280] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Del IT+Web. All rights reserved.</p>
          <p>Durban, South Africa</p>
        </div>
      </Container>
    </footer>
  );
}
