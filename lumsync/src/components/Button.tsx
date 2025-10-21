import React from "react";
import Link from "next/link";

type ButtonProps = {
  variant?: "primary" | "secondary";
  href?: string;
  className?: string;
  children: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({
  variant = "primary",
  href,
  className,
  children,
  ...props
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center rounded-lg text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-50 disabled:pointer-events-none";
  const variantClasses =
    variant === "primary"
      ? "bg-primary text-white hover:opacity-90 shadow-sm h-11 px-6"
      : "border border-border bg-transparent text-foreground hover:bg-foreground/5 h-11 px-6";

  const classes = `${baseClasses} ${variantClasses} ${className ?? ""}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
