import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { salon } from "../data/salon";
import { videos } from "../data/services";
import { MagneticButton } from "./MagneticButton";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

export function Hero() {
  const reduced = usePrefersReducedMotion();
  const delay = reduced ? 0 : 0.35;
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        if (reduced) {
          el.pause();
          return;
        }
        if (entry.intersectionRatio >= 0.12) {
          if (el.paused) void el.play().catch(() => undefined);
        } else if (entry.intersectionRatio <= 0.04) {
          if (!el.paused) el.pause();
        }
      },
      { threshold: [0, 0.04, 0.12, 0.4] },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  return (
    <section
      id="home"
      className="relative h-svh min-h-[640px] overflow-hidden bg-espresso text-ivory"
    >
      <div className="video-frame absolute inset-0">
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          style={{ objectPosition: "center 35%" }}
          src={videos.hero}
          autoPlay={!reduced}
          muted
          loop
          playsInline
          preload="auto"
          fetchPriority="high"
          aria-label="Cinematic salon atmosphere"
        />
      </div>

      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(73,48,61,0.42)_0%,rgba(51,37,34,0.08)_36%,rgba(233,185,178,0.12)_58%,rgba(51,37,34,0.62)_100%)]" />

      <div className="relative z-10 flex h-full flex-col justify-end px-5 pb-10 pt-28 md:px-12 lg:px-16 lg:pb-14">
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay, duration: 0.8 }}
          className="mb-6 text-[11px] uppercase tracking-[0.42em] text-gold"
        >
          {salon.kicker}
        </motion.p>

        <h1 className="max-w-5xl font-serif leading-[0.92] tracking-tight text-ivory">
          <motion.span
            className="block text-[14vw] font-medium uppercase sm:text-7xl md:text-8xl lg:text-[7.2rem]"
            initial={reduced ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: delay + 0.15, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            {salon.headlineLead}
          </motion.span>
          <motion.span
            className="mt-1 block font-serif text-[12vw] font-normal italic text-champagne sm:text-6xl md:text-7xl lg:text-[6.4rem]"
            initial={reduced ? false : { opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: delay + 0.32, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            {salon.headlineEmphasis}
          </motion.span>
        </h1>

        <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <motion.p
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: delay + 0.55, duration: 1 }}
            className="max-w-md text-sm leading-relaxed text-ivory/90 md:text-base"
          >
            {salon.tagline}
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-3"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: delay + 0.7, duration: 0.8 }}
          >
            <MagneticButton href="#hair-spa" variant="luxe">
              Explore our services
            </MagneticButton>
            <MagneticButton href="#booking" variant="outline-light">
              Book an appointment
            </MagneticButton>
          </motion.div>
        </div>

        <motion.a
          href="#hair-spa"
          className="mt-10 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.35em] text-ivory/80"
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: delay + 1, duration: 1 }}
        >
          <span className="relative h-10 w-px overflow-hidden bg-ivory/25">
            <span className="absolute inset-x-0 top-0 h-3 animate-[scroll_1.8s_ease-in-out_infinite] bg-gold" />
          </span>
          Scroll
        </motion.a>
      </div>
    </section>
  );
}
