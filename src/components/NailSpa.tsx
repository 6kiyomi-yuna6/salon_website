import { motion } from "framer-motion";
import { nailSpaIntro, nailStudio, videos } from "../data/services";
import { PortraitVideo } from "./PortraitVideo";
import { ServiceMenu } from "./ServiceMenu";
import { MagneticButton } from "./MagneticButton";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

export function NailSpa() {
  const reduced = usePrefersReducedMotion();

  return (
    <section id="nail-spa" className="relative bg-grad-nail text-plum">
      <p
        aria-hidden
        className="pointer-events-none absolute left-[-4%] top-10 font-serif text-[22vw] leading-none text-plum/[0.08]"
      >
        Nail
      </p>

      <div className="mx-auto grid max-w-[1600px] items-center gap-12 px-5 py-24 md:px-12 lg:grid-cols-12 lg:py-32">
        <div className="order-2 lg:order-1 lg:col-span-6">
          <motion.p
            className="text-[11px] uppercase tracking-[0.35em] text-espresso"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            {nailSpaIntro.number} — {nailSpaIntro.kicker}
          </motion.p>
          <p className="mt-3 text-[11px] uppercase tracking-[0.28em] text-plum/80">
            {nailSpaIntro.categorySubtitle}
          </p>
          <motion.h2
            className="mt-6 max-w-xl font-serif text-5xl leading-[1.05] text-espresso md:text-6xl lg:text-[4.6rem]"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85 }}
          >
            {nailSpaIntro.headline}
            <span className="mt-2 block italic text-plum">
              {nailSpaIntro.headlineLine2}
            </span>
          </motion.h2>
          <motion.p
            className="mt-6 max-w-md text-sm leading-relaxed text-charcoal/85 md:text-base"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            {nailSpaIntro.supporting}
          </motion.p>
          <ServiceMenu services={nailStudio} variant="nail" />
          <div className="mt-10">
            <MagneticButton href="#booking" variant="luxe">
              {nailSpaIntro.cta}
            </MagneticButton>
          </div>
        </div>

        <div className="relative order-1 flex justify-center lg:sticky lg:top-28 lg:order-2 lg:col-span-6 lg:justify-end lg:self-start">
          <motion.div
            className="video-frame relative aspect-[9/16] w-full max-w-[380px] overflow-hidden border border-plum/25"
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9 }}
          >
            <PortraitVideo
              src={videos.nailSpa}
              label="Nail spa artistry"
              objectPosition="center center"
            />
          </motion.div>
        </div>
      </div>
      <div className="section-blend section-blend-bottom bg-gradient-to-t from-[#f4d9d9] to-transparent" />
    </section>
  );
}
