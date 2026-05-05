import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import RaceLines from "./RaceLines";
import portrait from "@/assets/maverick-rider.jpeg";

const RiderQuote = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-background py-24 lg:py-32 overflow-hidden"
    >
      <RaceLines className="opacity-50" flip />

      <div className="relative container mx-auto px-6">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          {/* Avatar + quote mark – scale + fade */}
          <div
            className={`relative mb-10 transition-all duration-700 delay-100 ${
              isVisible
                ? "opacity-100 scale-100 translate-y-0"
                : "opacity-0 scale-90 translate-y-8"
            }`}
          >
            <img
              src={portrait}
              alt="Gerhard Pretorius — Maverick's instructor"
              loading="lazy"
              width={120}
              height={120}
              className="w-24 h-24 object-cover rounded-full grayscale transition-all duration-300 hover:scale-105 hover:grayscale-0"
            />
            <Quote className="absolute -right-8 top-2 h-10 w-10 text-primary fill-primary transition-transform duration-300 hover:scale-110" />
          </div>

          {/* Quote block – fade up */}
          <blockquote
            className={`text-display text-3xl md:text-5xl lg:text-6xl leading-tight uppercase mb-12 transition-all duration-700 delay-200 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            Ready to turn the throttle?
            Your road to confidence starts here.
          </blockquote>

          {/* Attribution – stagger fade up */}
          <div
            className={`transition-all duration-700 delay-300 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            <p className="text-primary font-display text-xs font-semibold tracking-[0.4em] uppercase mb-2">
              Owner & Instructor
            </p>
            <p className="text-display text-2xl font-bold tracking-wide uppercase">
              Gerhard Pretorius
            </p>
          </div>
        </div>
      </div>

      {/* Prev / Next floating – slide in from sides */}
      <button
        className={`hidden lg:flex absolute left-12 top-1/2 -translate-y-1/2 items-center gap-3 font-display text-xs font-semibold tracking-[0.3em] uppercase text-foreground/60 hover:text-primary transition-all duration-300 ${
          isVisible
            ? "opacity-100 translate-x-0"
            : "opacity-0 -translate-x-12"
        }`}
        style={{ transitionDelay: "400ms" }}
      >
        <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
        Great
      </button>
      <button
        className={`hidden lg:flex absolute right-12 top-1/2 -translate-y-1/2 items-center gap-3 font-display text-xs font-semibold tracking-[0.3em] uppercase text-foreground/60 hover:text-primary transition-all duration-300 ${
          isVisible
            ? "opacity-100 translate-x-0"
            : "opacity-0 translate-x-12"
        }`}
        style={{ transitionDelay: "400ms" }}
      >
        News
        <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </button>
    </section>
  );
};

export default RiderQuote;