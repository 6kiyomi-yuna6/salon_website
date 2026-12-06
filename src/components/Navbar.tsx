import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { salon, navLinks } from "../data/salon";

type Props = {
  onBook: () => void;
};

export function Navbar({ onBook }: Props) {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.72);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = [...navLinks.map((l) => l.id), "booking", "contact"];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id && navLinks.some((l) => l.id === visible.target.id)) {
          setActive(visible.target.id);
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0, 0.25, 0.6] },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const light = !solid && !open;
  const text = light ? "text-ivory" : "text-plum";

  return (
    <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${open ? "bg-ivory" : ""} ${
        solid
          ? "bg-ivory/94 shadow-[0_1px_0_rgba(73,48,61,0.1)]"
          : "bg-transparent"
      }`}
    >
      <nav
        className={`relative z-50 mx-auto grid max-w-[1600px] grid-cols-[1fr_auto] items-center px-5 py-5 md:px-10 lg:grid-cols-[1fr_auto_1fr] lg:py-6 ${text}`}
        aria-label="Primary"
      >
        <a
          href="#home"
          className="font-serif text-xl tracking-[0.22em] uppercase md:text-2xl"
        >
          {salon.logoSrc ? (
            <img src={salon.logoSrc} alt={salon.name} className="h-8" />
          ) : (
            salon.name
          )}
        </a>

        <ul className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className="group relative text-[11px] font-medium uppercase tracking-[0.28em] opacity-80 transition-opacity hover:opacity-100"
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-px bg-current transition-all duration-500 ${
                    active === link.id ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-end gap-4">
          <button
            type="button"
            onClick={onBook}
            className={`group hidden text-[11px] font-medium uppercase tracking-[0.28em] transition-all duration-500 lg:inline-flex lg:items-center lg:gap-2 lg:border lg:px-5 lg:py-2.5 ${
              light
                ? "border-ivory/50 hover:scale-[1.03] hover:bg-ivory hover:text-espresso"
                : "border-plum/20 hover:scale-[1.03] hover:bg-plum hover:text-ivory"
            }`}
          >
            Book an Appointment
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1" aria-hidden />
          </button>
          <button
            type="button"
            className="relative h-10 w-10 lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={`absolute left-2 right-2 top-[14px] h-px origin-center transition ${text === "text-ivory" && !open ? "bg-ivory" : "bg-espresso"} ${open ? "translate-y-[5px] rotate-45" : ""}`}
            />
            <span
              className={`absolute left-2 right-2 top-[19px] h-px origin-center transition ${text === "text-ivory" && !open ? "bg-ivory" : "bg-espresso"} ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`absolute left-2 right-2 top-[24px] h-px origin-center transition ${text === "text-ivory" && !open ? "bg-ivory" : "bg-espresso"} ${open ? "-translate-y-[5px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-ivory lg:hidden"
          >
            <div className="flex h-full flex-col justify-between px-8 pb-12 pt-28">
              <ul className="space-y-6">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.id}
                    initial={{ y: 24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.08 * i, duration: 0.5 }}
                  >
                    <a
                      href={`#${link.id}`}
                      className="font-serif text-4xl italic text-plum"
                      onClick={() => setOpen(false)}
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <button
                type="button"
                className="border border-espresso px-6 py-4 text-[11px] uppercase tracking-[0.28em] text-espresso"
                onClick={() => {
                  setOpen(false);
                  onBook();
                }}
              >
                Book an Appointment
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
