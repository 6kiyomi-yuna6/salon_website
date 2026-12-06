import { useRef, type MouseEvent, type ReactNode, type RefObject } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

type Props = {
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  variant?: "gold" | "outline-light" | "outline-dark" | "ghost" | "luxe";
  className?: string;
  magnetic?: boolean;
  type?: "button" | "submit";
  loading?: boolean;
  disabled?: boolean;
};

export function MagneticButton({
  href,
  onClick,
  children,
  variant = "gold",
  className = "",
  magnetic = true,
  type = "button",
  loading = false,
  disabled = false,
}: Props) {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement>(null);

  const onMove = (e: MouseEvent) => {
    if (!magnetic || !ref.current || disabled) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    ref.current.style.transform = `translate3d(${x * 0.16}px, ${y * 0.16}px, 0)`;
  };

  const onLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = "translate3d(0, 0, 0)";
  };

  const styles = {
    gold: "bg-gold text-espresso hover:bg-ivory",
    luxe: "btn-luxe shadow-[0_10px_30px_rgba(73,48,61,0.18)]",
    "outline-light":
      "border border-ivory/70 text-ivory hover:bg-ivory hover:text-espresso",
    "outline-dark":
      "border border-plum/25 text-plum hover:bg-plum hover:text-ivory",
    ghost: "text-current",
  }[variant];

  const classes = `group inline-flex items-center justify-center gap-3 px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.28em] transition-[color,background-color,border-color,box-shadow] duration-500 will-change-transform ${styles} ${className} ${
    disabled || loading ? "pointer-events-none opacity-70" : ""
  }`;

  const inner = (
    <span className="inline-flex items-center gap-3 transition-transform duration-500 group-hover:scale-[1.03]">
      <span className="transition-transform duration-500 group-hover:translate-x-px">
        {loading ? "Please wait" : children}
      </span>
      {loading ? (
        <span
          className="h-3.5 w-3.5 animate-spin rounded-full border border-current border-t-transparent"
          aria-hidden
        />
      ) : variant === "luxe" ? (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1"
          aria-hidden
        />
      ) : (
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden
        />
      )}
    </span>
  );

  if (href) {
    const external = href.startsWith("http");
    return (
      <a
        ref={ref as RefObject<HTMLAnchorElement>}
        href={href}
        className={classes}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        onClick={onClick}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {inner}
      </a>
    );
  }

  return (
    <button
      ref={ref as RefObject<HTMLButtonElement>}
      type={type}
      className={classes}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      onClick={onClick}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
    >
      {inner}
    </button>
  );
}
