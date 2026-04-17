import type { ComponentPropsWithoutRef } from "react";
import { twMerge } from "tailwind-merge";

type FlexProps = ComponentPropsWithoutRef<"div">;

export function Flex({ className = "", ...props }: Readonly<FlexProps>) {
  const classes = twMerge("flex", className);

  return <div className={classes} {...props} />;
}
