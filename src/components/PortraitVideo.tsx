import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

type Props = {
  src: string;
  className?: string;
  objectPosition?: string;
  label: string;
  poster?: string;
};

export function PortraitVideo({
  src,
  className = "",
  objectPosition = "center center",
  label,
  poster,
}: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let armed = false;

    const armSource = () => {
      if (armed) return;
      armed = true;
      if (el.getAttribute("src") !== src) {
        el.src = src;
      }
      el.preload = "metadata";
      el.load();
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        const { intersectionRatio, isIntersecting } = entry;

        if (isIntersecting) armSource();

        if (reduced) {
          el.pause();
          return;
        }

        if (intersectionRatio >= 0.22) {
          if (el.paused) {
            void el.play().catch(() => undefined);
          }
        } else if (intersectionRatio <= 0.04) {
          if (!el.paused) el.pause();
        }
      },
      {
        threshold: [0, 0.04, 0.22, 0.45, 0.7],
        rootMargin: "160px 0px 160px 0px",
      },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [src, reduced]);

  return (
    <video
      ref={ref}
      className={`h-full w-full object-cover ${className}`}
      style={{ objectPosition }}
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      aria-label={label}
    />
  );
}
