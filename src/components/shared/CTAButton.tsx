import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "bg-primary text-primary-foreground hover:bg-primary/90",
  secondary:
    "bg-secondary text-secondary-foreground hover:bg-secondary/70",
  ghost:
    "border border-border bg-transparent text-foreground hover:bg-muted",
};

type CommonProps = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

type ButtonProps = CommonProps & React.ButtonHTMLAttributes<HTMLButtonElement> & {
  as?: "button";
};

type AnchorProps = CommonProps & AnchorHTMLAttributes<HTMLAnchorElement> & {
  as: "a";
  href: string;
};

type LinkProps = CommonProps & {
  as: "link";
  to: string;
  params?: Record<string, string>;
};

type Props = ButtonProps | AnchorProps | LinkProps;

export function CTAButton(props: Props) {
  const { variant = "primary", className, children } = props;
  const classes = cn(base, variants[variant], className);

  if (props.as === "a") {
    const { as: _as, variant: _v, className: _c, children: _ch, ...rest } = props;
    return (
      <a className={classes} {...rest}>
        {children}
      </a>
    );
  }
  if (props.as === "link") {
    return (
      <Link to={props.to} params={props.params as never} className={classes}>
        {children}
      </Link>
    );
  }
  const { as: _as, variant: _v, className: _c, children: _ch, ...rest } = props as ButtonProps;
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
