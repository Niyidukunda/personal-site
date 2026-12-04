import Link from "next/link";
import { ReactNode } from "react";

type CardProps = {
  title: string;
  description: string;
  href?: string;
  ctaLabel?: string;
  children?: ReactNode;
  className?: string;
};

export default function Card({
  title,
  description,
  href,
  ctaLabel,
  children,
  className = "",
}: CardProps) {
  const content = (
    <div className={`rounded-xl border border-[#E5E7EB] bg-white p-7 transition-colors ${className}`.trim()}>
      <h3 className="ds-h3">{title}</h3>
      <p className="ds-body mt-3">{description}</p>
      {children}
      {href && ctaLabel ? (
        <span className="mt-5 inline-flex text-sm font-medium text-[#0F766E] underline underline-offset-4">
          {ctaLabel}
        </span>
      ) : null}
    </div>
  );

  if (href) {
    const isExternal = href.startsWith("http://") || href.startsWith("https://");
    const linkClass =
      "block rounded-xl transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2";

    if (isExternal) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
          {content}
        </a>
      );
    }

    return (
      <Link href={href} className={linkClass}>
        {content}
      </Link>
    );
  }

  return content;
}
