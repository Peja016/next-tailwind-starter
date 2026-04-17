import NextLink from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { twMerge } from "tailwind-merge";

type LinkProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href" | "className" | "children"
> & {
  readonly href: string;
  readonly children: ReactNode;
  readonly className?: string;
  readonly newTab?: boolean;
};

function isExternalHref(href: string) {
  return (
    href.startsWith("http://") ||
    href.startsWith("https://") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:")
  );
}

export function Link({
  href,
  children,
  className = "",
  newTab = false,
  ...props
}: LinkProps) {
  const classes = twMerge(
    "inline-flex items-center text-sm font-semibold text-slate-900 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-slate-600",
    className,
  );

  const target = newTab ? "_blank" : undefined;
  const rel = newTab ? "noopener noreferrer" : undefined;

  if (isExternalHref(href)) {
    return (
      <a href={href} className={classes} target={target} rel={rel} {...props}>
        {children}
      </a>
    );
  }

  return (
    <NextLink href={href} className={classes} {...props}>
      {children}
    </NextLink>
  );
}
