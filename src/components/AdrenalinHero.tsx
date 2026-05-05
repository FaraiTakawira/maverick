import { Phone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import RaceLines from "./RaceLines";
import rider from "@/assets/maverick-rider.jpeg";

const AdrenalinHero = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // animate only once
        }
      },
      { threshold: 0.2 } // trigger when 20% visible
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[85vh] min-h-[600px] w-full overflow-hidden bg-background"
    >
      {/* Background image with subtle scale animation */}
      <div
        className={`absolute inset-0 transition-transform duration-[2s] ease-out ${
          isVisible ? "scale-105" : "scale-100"
        }`}
      >
        <img
          src={rider}
          alt="Maverick's experienced biker — Gerhard Pretorius"
          loading="lazy"
          width={1920}
          height={1080}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />
      <RaceLines className="opacity-60" />

      <div className="relative z-10 container mx-auto px-6 h-full flex items-center">
        <div className="max-w-xl">
          {/* Eyebrow – fades up */}
          <p
            className={`text-primary font-display text-sm font-medium tracking-[0.6em] uppercase mb-6 transition-all duration-700 delay-100 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            Your Road
          </p>

          {/* Heading – fades up with longer delay */}
          <h2
            className={`text-display text-6xl md:text-7xl lg:text-8xl text-foreground mb-10 transition-all duration-700 delay-200 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            Confidence
            <br />
            Starts
            <br />
            Here
          </h2>

          {/* CTA – fades up with delay + interactive animation on hover */}
          <a
            href="tel:0828613828"
            className={`group flex items-center gap-5 transition-all duration-700 delay-300 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <span className="relative flex h-20 w-20 items-center justify-center">
              <span className="absolute inset-0 rounded-full border border-foreground/30" />
              <span className="absolute inset-0 rounded-full border border-primary scale-0 group-hover:scale-100 transition-transform duration-500" />
              <Phone className="h-5 w-5 text-foreground transition-transform duration-300 group-hover:scale-110" />
            </span>
            <span className="font-display text-sm font-semibold tracking-[0.4em] uppercase">
              082 861 3828
            </span>
            <span className="h-px w-20 bg-foreground/40 group-hover:w-32 group-hover:bg-primary transition-all duration-500" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default AdrenalinHero;