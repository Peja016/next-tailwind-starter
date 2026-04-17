import type { HTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  readonly as?: HeadingTag;
};

const sizeClasses: Record<HeadingTag, string> = {
  h1: "text-4xl font-bold tracking-tight",
  h2: "text-3xl font-semibold tracking-tight",
  h3: "text-2xl font-semibold",
  h4: "text-xl font-semibold",
  h5: "text-lg font-semibold",
  h6: "text-base font-semibold",
};

export function Heading({ as = "h1", className = "", ...props }: HeadingProps) {
  const Tag = as;
  const classes = twMerge(sizeClasses[as], className);

  return <Tag className={classes} {...props} />;
}
