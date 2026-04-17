import React from "react";

interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  readonly children: React.ReactNode;
  readonly size?: "sm" | "base" | "lg";
  readonly color?: "default" | "secondary" | "muted";
  readonly className?: string;
}

export function Text({
  children,
  size = "base",
  color = "default",
  className = "",
  ...props
}: TextProps) {
  const sizeClasses = {
    sm: "text-sm",
    base: "text-base",
    lg: "text-lg",
  };

  const colorClasses = {
    default: "text-slate-900",
    secondary: "text-slate-700",
    muted: "text-slate-600",
  };

  return (
    <p
      className={`leading-6 ${sizeClasses[size]} ${colorClasses[color]} ${className}`}
      {...props}
    >
      {children}
    </p>
  );
}
