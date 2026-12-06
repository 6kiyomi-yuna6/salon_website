import { motion } from "framer-motion";
import { whyChoose } from "../data/whyChoose";

export function WhyChoose() {
  return (
    <section id="about" className="relative bg-grad-why text-espresso">
      <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-12 lg:py-32">
        <motion.h2
          className="max-w-4xl font-serif text-4xl leading-[1.1] text-plum md:text-6xl lg:text-7xl"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {whyChoose.headline}
          <span className="mt-2 block italic text-espresso">{whyChoose.headlineLine2}</span>
        </motion.h2>
        <div className="mt-16 grid gap-0 border-t border-plum/15 lg:grid-cols-3">
          {whyChoose.pillars.map((item, i) => (
            <motion.article
              key={item.number}
              className={`py-10 lg:px-10 lg:py-14 ${i > 0 ? "border-t border-plum/15 lg:border-l lg:border-t-0" : "lg:pl-0"}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: i * 0.1, duration: 0.65 }}
            >
              <span className="editorial-num text-6xl text-rose md:text-7xl">
                {item.number}
              </span>
              <h3 className="mt-8 text-[12px] font-medium uppercase tracking-[0.28em] text-plum">
                {item.title}
              </h3>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-charcoal/80">
                {item.copy}
              </p>
              <motion.span
                className="mt-8 block h-px w-16 bg-gold"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                style={{ transformOrigin: "left" }}
                transition={{ delay: 0.25 + i * 0.08, duration: 0.7 }}
              />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
