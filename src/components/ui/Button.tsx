"use client";

import Link from "next/link";
import { ButtonHTMLAttributes, MouseEvent, ReactNode } from "react";
import { trackEvent } from "@/lib/analytics";

type ButtonVariant = "primary" | "secondary" | "accent" | "light" | "outline-light";

type BaseButtonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  analyticsEventName?: string;
  analyticsParams?: Record<string, unknown>;
};

type LinkButtonProps = BaseButtonProps & {
  href: string;
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
};

type NativeButtonProps = BaseButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
  };

type ButtonProps = LinkButtonProps | NativeButtonProps;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[#111827] text-white border border-[#111827] hover:bg-[#1F2937]",
  secondary:
    "bg-white text-[#111827] border border-[#D1D5DB] hover:bg-[#F8FAFC] hover:border-[#111827]",
  accent:
    "bg-[#0F766E] text-white border border-[#0F766E] hover:bg-[#115E59]",
  light:
    "bg-white text-[#111827] border border-white hover:bg-[#F8FAFC]",
  "outline-light":
    "bg-transparent text-white border border-white/45 hover:bg-white/10 hover:border-white",
};

export default function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary",
    className = "",
    analyticsEventName,
    analyticsParams,
  } = props;
  const classes =
    `inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-medium transition-all duration-150 ease-out hover:-translate-y-0.5 hover:shadow-sm active:translate-y-0 active:shadow-none motion-reduce:transition-none motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2 ${variantClasses[variant]} ${className}`.trim();

  const track = () => {
    if (!analyticsEventName) {
      return;
    }

    trackEvent(analyticsEventName, analyticsParams);
  };

  if ("href" in props && props.href) {
    const { href, onClick } = props;
    const isExternal = href.startsWith("http://") || href.startsWith("https://");

    if (isExternal) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          onClick={(event) => {
            track();
            onClick?.(event);
          }}
        >
          {children}
        </a>
      );
    }

    return (
      <Link
        href={href}
        className={classes}
        onClick={(event) => {
          track();
          onClick?.(event);
        }}
      >
        {children}
      </Link>
    );
  }

  const {
    onClick,
    analyticsEventName: _analyticsEventName,
    analyticsParams: _analyticsParams,
    ...buttonProps
  } = props;
  void _analyticsEventName;
  void _analyticsParams;

  const nativeOnClick = onClick as ButtonHTMLAttributes<HTMLButtonElement>["onClick"] | undefined;

  return (
    <button
      type="button"
      {...buttonProps}
      onClick={(event) => {
        track();
        nativeOnClick?.(event);
      }}
      className={classes}
    >
      {children}
    </button>
  );
}
