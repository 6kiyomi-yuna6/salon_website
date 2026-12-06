import { motion } from "framer-motion";
import { hairSpaIntro, hairStudio, videos } from "../data/services";
import { PortraitVideo } from "./PortraitVideo";
import { ServiceMenu } from "./ServiceMenu";
import { MagneticButton } from "./MagneticButton";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

export function HairSpa() {
  const reduced = usePrefersReducedMotion();

  return (
    <section id="hair-spa" className="relative bg-grad-hair text-espresso">
      <div className="section-blend section-blend-top bg-gradient-to-b from-espresso/80 to-transparent opacity-40" />
      <div className="mx-auto grid max-w-[1600px] items-stretch gap-10 px-5 py-24 md:px-12 lg:grid-cols-12 lg:gap-16 lg:py-32">
        <div className="relative lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <motion.span
            className="editorial-num pointer-events-none absolute -left-2 -top-8 text-[20vw] leading-none text-rose/35 md:text-[8rem] lg:-left-10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8 }}
          >
            {hairSpaIntro.number}
          </motion.span>
          <motion.div
            className="video-frame relative mx-auto aspect-[9/16] max-h-[78vh] w-full max-w-[420px] overflow-hidden bg-champagne lg:mx-0"
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <PortraitVideo
              src={videos.hairSpa}
              label="Hair spa ritual"
              objectPosition="center 20%"
            />
          </motion.div>
        </div>

        <div className="flex flex-col justify-center lg:col-span-7 lg:pl-8">
          <motion.p
            className="text-[11px] uppercase tracking-[0.35em] text-mauve"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {hairSpaIntro.kicker}
          </motion.p>
          <p className="mt-3 text-[11px] uppercase tracking-[0.32em] text-espresso/80">
            {hairSpaIntro.categorySubtitle}
          </p>
          <motion.div
            className="gold-rule mt-6 w-24"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            style={{ transformOrigin: "left" }}
            transition={{ duration: 0.9 }}
          />
          <motion.h2
            className="mt-8 font-serif text-5xl leading-[1.05] text-plum md:text-6xl lg:text-7xl"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {hairSpaIntro.headline}
            <em className="mt-1 block font-normal italic text-espresso">
              {hairSpaIntro.headlineLine2}
            </em>
          </motion.h2>
          <motion.p
            className="mt-6 max-w-lg text-base leading-relaxed text-charcoal/80"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.8 }}
          >
            {hairSpaIntro.supporting}
          </motion.p>
          <ServiceMenu services={hairStudio} variant="hair" />
          <div className="mt-10">
            <MagneticButton href="#booking" variant="outline-dark">
              {hairSpaIntro.cta}
            </MagneticButton>
          </div>
        </div>
      </div>
      <div className="section-blend section-blend-bottom bg-gradient-to-t from-[#fff7f2] to-transparent" />
    </section>
  );
}
