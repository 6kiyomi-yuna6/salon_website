import { motion } from "framer-motion";
import { facialIntro, skinAndBeauty, videos } from "../data/services";
import { PortraitVideo } from "./PortraitVideo";
import { ServiceMenu } from "./ServiceMenu";
import { MagneticButton } from "./MagneticButton";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

export function Facial() {
  const reduced = usePrefersReducedMotion();

  return (
    <section id="facial" className="relative bg-grad-skin text-espresso">
      <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-12 lg:py-32">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="order-2 lg:order-1 lg:col-span-7 lg:pt-10">
            <div className="flex items-center gap-4">
              <span className="editorial-num text-5xl text-rose md:text-6xl">
                {facialIntro.number}
              </span>
              <span className="h-px flex-1 bg-rose/60" />
              <span className="text-[11px] uppercase tracking-[0.35em] text-plum">
                {facialIntro.kicker}
              </span>
            </div>
            <motion.h2
              className="mt-10 max-w-2xl font-serif text-5xl leading-[1.08] text-plum md:text-6xl lg:text-7xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {facialIntro.headline}
              <em className="mt-2 block font-normal text-espresso">
                {facialIntro.headlineLine2}
              </em>
            </motion.h2>
            <p className="mt-3 text-[11px] uppercase tracking-[0.32em] text-mauve">
              {facialIntro.categorySubtitle}
            </p>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-charcoal/80">
              {facialIntro.supporting}
            </p>
            <ServiceMenu services={skinAndBeauty} variant="skin" />
            <div className="mt-10">
              <MagneticButton href="#booking" variant="outline-dark">
                {facialIntro.cta}
              </MagneticButton>
            </div>
          </div>

          <motion.figure
            className="relative order-1 mx-auto w-full max-w-[420px] lg:sticky lg:top-28 lg:order-2 lg:col-span-5 lg:mt-24 lg:self-start"
            initial={reduced ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="absolute -inset-3 border border-rose/50" />
            <div className="absolute -right-6 -top-6 hidden h-24 w-24 border-r border-t border-mauve/40 lg:block" />
            <div className="video-frame relative aspect-[9/16] overflow-hidden bg-blush">
              <PortraitVideo
                src={videos.facialSpa}
                label="Facial spa ritual"
                objectPosition="center 25%"
              />
            </div>
            <figcaption className="mt-4 text-right text-[10px] uppercase tracking-[0.32em] text-plum">
              {facialIntro.categorySubtitle}
            </figcaption>
          </motion.figure>
        </div>
      </div>
      <div className="section-blend section-blend-bottom bg-gradient-to-t from-[#f4d9d9] to-transparent" />
    </section>
  );
}
