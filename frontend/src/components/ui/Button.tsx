import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
  children: ReactNode;
}

type ActionButtonProps = BaseButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type LinkButtonProps = BaseButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string;
  };

export type ButtonProps = ActionButtonProps | LinkButtonProps;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-amber-500 text-navy-950 hover:bg-amber-400 shadow-[0_8px_24px_-6px_rgba(246,166,9,0.45)] hover:-translate-y-0.5 active:translate-y-0",
  secondary:
    "border border-white/40 bg-transparent text-white hover:bg-white/10 hover:border-white/70",
  outline:
    "border border-border-soft bg-white text-ink-900 hover:border-teal-500 hover:text-teal-700",
  ghost:
    "bg-transparent text-ink-900 hover:bg-bg-soft",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-10 px-5 text-sm gap-2",
  md: "h-11 px-6 text-sm gap-2",
  lg: "h-12 px-7 text-base gap-2.5",
};

const baseClasses =
  "group inline-flex items-center justify-center rounded-full font-semibold tracking-tight transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 disabled:pointer-events-none disabled:opacity-50 cursor-pointer whitespace-nowrap";

/**
 * Shared pill button supporting both native `<button>` actions and Next.js `<Link>` navigation.
 */
export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    leftIcon,
    rightIcon,
    className,
    children,
  } = props;

  const classes = cn(baseClasses, variantClasses[variant], sizeClasses[size], className);

  const content = (
    <>
      {leftIcon ? <span className="inline-flex shrink-0">{leftIcon}</span> : null}
      <span>{children}</span>
      {rightIcon ? (
        <span className="inline-flex shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
          {rightIcon}
        </span>
      ) : null}
    </>
  );

  if (typeof props.href === "string") {
    const { href, ...rest } = props;
    const anchorProps = Object.fromEntries(
      Object.entries(rest).filter(
        ([key]) =>
          !["variant", "size", "leftIcon", "rightIcon", "className", "children"].includes(key)
      )
    ) as Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">;

    return (
      <Link href={href} className={classes} {...anchorProps}>
        {content}
      </Link>
    );
  }

  const { type = "button", ...rest } = props;
  const buttonProps = Object.fromEntries(
    Object.entries(rest).filter(
      ([key]) =>
        !["variant", "size", "leftIcon", "rightIcon", "className", "children"].includes(key)
    )
  ) as ButtonHTMLAttributes<HTMLButtonElement>;

  return (
    <button type={type} className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
