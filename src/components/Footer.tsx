import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";

export default function Footer() {
  return (
    <footer className="border-t border-[#E5E7EB] bg-[#F8FAFC]">
      <Container className="py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.4fr)_repeat(2,minmax(0,1fr))]">
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex w-fit items-center gap-2.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2"
              aria-label="Del IT+Web home"
            >
              <Image
                src="/images/icononly.png"
                alt="Del IT+Web"
                width={80}
                height={64}
                className="h-7 w-auto"
              />
              <span className="text-[15px] font-semibold tracking-[-0.02em] text-[#111827]">
                Del IT+Web
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-6 text-[#4B5563]">
              A South African software and systems studio building practical products, writing
              about engineering, and collaborating on focused builds.
            </p>
            <p className="text-xs text-[#6B7280]">
              DEL IT AND WEB (Pty) Ltd &middot; Reg. 2024/221522/07
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="ds-eyebrow">Ventures</h2>
            <ul className="space-y-2.5 text-sm text-[#4B5563]">
              <li>
                <a
                  href="https://delegateit.live"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#0F766E] hover:underline"
                >
                  delegateiT &mdash; Client &amp; Retail Systems
                </a>
              </li>
              <li>
                <a
                  href="https://practice.delegateit.live"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#0F766E] hover:underline"
                >
                  DelegateIT Practice &mdash; UNISA Simulator
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h2 className="ds-eyebrow">Studio</h2>
            <ul className="space-y-2.5 text-sm text-[#4B5563]">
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

        <div className="mt-12 flex flex-col gap-2 border-t border-[#E5E7EB] pt-6 text-xs text-[#6B7280] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Del IT+Web. All rights reserved.</p>
          <p>Durban, South Africa</p>
        </div>
      </Container>
    </footer>
  );
}
