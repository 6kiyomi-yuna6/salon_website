import { motion } from "framer-motion";
import type { Service } from "../data/services";

type Variant = "hair" | "skin" | "nail";

function PriceDisplay({ value, variant }: { value: string; variant: Variant }) {
  const match = value.match(/^(₹[\d,]+)(.*)$/);
  const amount = match?.[1] ?? value;
  const rest = match?.[2]?.trim() ?? "";
  const size =
    variant === "skin"
      ? "text-2xl md:text-[1.85rem]"
      : "text-[1.65rem] md:text-3xl";

  return (
    <span className={`editorial-num shrink-0 text-right leading-none ${size}`}>
      {amount}
      {rest ? (
        <span className="ml-1.5 align-middle font-sans text-[10px] font-medium not-italic uppercase tracking-[0.14em] opacity-70">
          {rest}
        </span>
      ) : null}
    </span>
  );
}

export function ServiceMenu({
  services,
  variant = "hair",
}: {
  services: Service[];
  variant?: Variant;
}) {
  const muted = "text-charcoal/75";
  const nameCls = "text-plum";
  const priceCls = "text-espresso";
  const rule = variant === "nail" ? "border-plum/20" : "border-plum/12";
  const hoverRule = "group-hover:border-rose/70";
  const nameStyle =
    variant === "skin"
      ? "font-sans text-[13px] font-medium uppercase tracking-[0.16em] md:text-sm"
      : "font-serif text-[1.35rem] font-medium tracking-wide md:text-[1.55rem]";

  if (!services.length) {
    return (
      <p className={`mt-10 max-w-md text-sm leading-relaxed ${muted}`}>
        A curated treatment menu is available at the salon.
      </p>
    );
  }

  return (
    <ul className="mt-10">
      {services.map((service, i) => (
        <motion.li
          key={service.name}
          className={`group border-t ${rule} ${hoverRule} py-4 transition-colors duration-500 md:py-5`}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ delay: i * 0.04, duration: 0.45 }}
        >
          <div className="flex items-baseline justify-between gap-5">
            <h3
              className={`${nameStyle} ${nameCls} min-w-0 transition-transform duration-500 group-hover:translate-x-1`}
            >
              {service.name}
            </h3>
            <span className={`${priceCls} transition-opacity duration-500 group-hover:opacity-80`}>
              <PriceDisplay value={service.price} variant={variant} />
            </span>
          </div>
          {service.description ? (
            <p className={`mt-2 max-w-lg text-sm leading-relaxed ${muted}`}>
              {service.description}
            </p>
          ) : null}
        </motion.li>
      ))}
      <li className={`border-t ${rule}`} aria-hidden />
    </ul>
  );
}
