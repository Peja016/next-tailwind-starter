import type { ComponentPropsWithoutRef } from "react";
import { twMerge } from "tailwind-merge";

type BoxProps = ComponentPropsWithoutRef<"div">;

export function Box({ className = "", ...props }: Readonly<BoxProps>) {
  const classes = twMerge(
    "rounded-2xl border border-slate-200 bg-white",
    className,
  );

  return <div className={classes} {...props} />;
}
