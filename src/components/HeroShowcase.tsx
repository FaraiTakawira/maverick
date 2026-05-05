import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";
import RaceLines from "./RaceLines";
import transport from "@/assets/load.jpeg";
import bike from "@/assets/maverick-bike.jpeg";

const slides = [
  {
    code: "RIDE 01",
    eyebrow: "Driving School",
    title: ["Learn To Ride,", "The Right Way"],
    body: "Professional, certified K53 instruction for A1 & A licenses. Pick-up and drop-off at your convenient location, with flexible lesson times that fit your schedule.",
    image: bike,
    sideLabel: "K53",
    index: "01",
  },
  {
    code: "HAUL 02",
    eyebrow: "Bike Transport",
    title: ["Safe Local", "Bike Transport"],
    body: "Experienced bikers handling your bike with care. Reliable, insured motorcycle transport across the region — focused on customer satisfaction every kilometre.",
    image: transport,
    sideLabel: "Move",
    index: "02",
  },
];

const HeroShowcase = () => {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);
  const slide = slides[current];

  const next = () => {
    if (animating) return;
    setAnimating(true);
    setCurrent((c) => (c + 1) % slides.length);
    setTimeout(() => setAnimating(false), 600);
  };

  const prev = () => {
    if (animating) return;
    setAnimating(true);
    setCurrent((c) => (c - 1 + slides.length) % slides.length);
    setTimeout(() => setAnimating(false), 600);
  };

  useEffect(() => {
    const id = setInterval(() => {
      next();
    }, 6000);
    return () => clearInterval(id);
  }, []);

  // Smooth scroll for the whole page (Webflow‑style)
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = "";
    };
  }, []);

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-background">
      <RaceLines className="opacity-70" />

      {/* Ghost product code – fades with slide */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center">
        <span
          key={slide.code}
          className="text-ghost text-[20vw] leading-none animate-fade-in select-none"
        >
          {slide.code}
        </span>
      </div>

      <div className="relative z-10 container mx-auto px-6 pt-32 pb-20 lg:pt-40">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image with smooth crossfade + scale */}
          <div className="relative order-2 lg:order-1 overflow-hidden rounded-sm">
            <div
              key={slide.image}
              className="transition-all duration-700 ease-out will-change-transform"
              style={{
                transform: animating ? "scale(1.02)" : "scale(1)",
                opacity: animating ? 0.7 : 1,
              }}
            >
              <img
                src={slide.image}
                alt={`${slide.eyebrow} — Maverick's Mobile`}
                width={1280}
                height={1280}
                className="w-full h-auto object-cover drop-shadow-[0_30px_60px_rgba(0,0,0,0.7)] rounded-sm"
              />
            </div>
          </div>

          {/* Copy with smooth fade */}
          <div className="order-1 lg:order-2">
            <div
              key={current}
              className="transition-all duration-500 ease-out"
              style={{
                opacity: animating ? 0 : 1,
                transform: animating ? "translateY(8px)" : "translateY(0)",
              }}
            >
              <p className="text-primary font-display text-sm font-medium tracking-[0.5em] uppercase mb-6">
                {slide.eyebrow}
              </p>
              <h1 className="text-display text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-foreground mb-8">
                {slide.title[0]}
                <br />
                {slide.title[1]}
              </h1>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-lg mb-10">
                {slide.body}
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="tel:0828613828"
                  className="group bg-primary hover:bg-primary-glow text-primary-foreground font-display font-semibold tracking-[0.25em] uppercase text-sm px-8 py-5 inline-flex items-center gap-4 transition-all duration-300"
                >
                  Book A Lesson
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-2" />
                </a>
                <a
                  href="mailto:mavericksdrivingschool@gmail.com"
                  className="group bg-secondary hover:bg-muted text-foreground font-display font-semibold tracking-[0.25em] uppercase text-sm px-8 py-5 inline-flex items-center gap-4 transition-all duration-300 border border-border"
                >
                  Contact Us
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-2" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Prev / Next buttons with spacing */}
        <div className="flex justify-between mt-20 lg:mt-28">
          <button
            onClick={prev}
            disabled={animating}
            className="group flex items-center gap-3 font-display text-sm font-semibold tracking-[0.3em] uppercase text-foreground/70 hover:text-primary transition-colors border border-border px-6 py-4 disabled:opacity-50"
          >
            <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Prev
          </button>
          <button
            onClick={next}
            disabled={animating}
            className="group flex items-center gap-3 font-display text-sm font-semibold tracking-[0.3em] uppercase text-foreground/70 hover:text-primary transition-colors border border-border px-6 py-4 disabled:opacity-50"
          >
            Next
            <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      {/* Side index */}
      <div className="hidden lg:flex absolute right-6 top-1/2 -translate-y-1/2 flex-col items-center gap-6 z-20">
        <div className="font-display text-xs font-semibold tracking-[0.4em] text-muted-foreground [writing-mode:vertical-rl] rotate-180">
          {slide.index} / 0{slides.length}
        </div>
        <div className="h-32 w-px bg-border" />
        <div className="font-display text-xs font-semibold tracking-[0.4em] text-foreground [writing-mode:vertical-rl] rotate-180 uppercase">
          {slide.sideLabel}
        </div>
      </div>
    </section>
  );
};

export default HeroShowcase;