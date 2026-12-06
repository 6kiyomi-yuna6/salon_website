import { useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { HairSpa } from "./components/HairSpa";
import { NailSpa } from "./components/NailSpa";
import { Facial } from "./components/Facial";
import { WhyChoose } from "./components/WhyChoose";
import { Booking } from "./components/Booking";
import { Footer } from "./components/Footer";
import { salon } from "./data/salon";

export default function App() {
  useEffect(() => {
    document.title = `${salon.name} — Beauty & Self-Care`;
  }, []);

  const onBook = () => {
    const el = document.getElementById("booking");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="overflow-x-hidden bg-ivory font-sans">
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:bg-ivory focus:px-4 focus:py-2 focus:text-espresso"
      >
        Skip to content
      </a>
      <Navbar onBook={onBook} />
      <main>
        <Hero />
        <HairSpa />
        <Facial />
        <NailSpa />
        <WhyChoose />
        <Booking />
      </main>
      <Footer />
    </div>
  );
}
