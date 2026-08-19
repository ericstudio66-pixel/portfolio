import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

type ButtonBaseProps = {
  variant?: "outline" | "solid";
};

const base =
  "inline-flex items-center gap-2.5 rounded-full border-[1.5px] border-navy px-8 py-4 font-body text-[0.95rem] font-medium transition-colors duration-200";

const variants: Record<NonNullable<ButtonBaseProps["variant"]>, string> = {
  outline: "bg-transparent text-navy hover:bg-navy hover:text-white",
  solid: "bg-navy text-white hover:bg-navy-2",
};

export function Button({
  variant = "outline",
  className = "",
  ...props
}: ButtonBaseProps & ComponentPropsWithoutRef<"button">) {
  return (
    <button
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    />
  );
}

export function ButtonLink({
  variant = "outline",
  className = "",
  href,
  ...props
}: ButtonBaseProps & ComponentPropsWithoutRef<typeof Link>) {
  return (
    <Link
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
