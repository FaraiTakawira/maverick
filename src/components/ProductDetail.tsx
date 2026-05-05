import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import RaceLines from "./RaceLines";
import wheel from "@/assets/maverick-wheel.jpeg";
import loading from "@/assets/maverick-loading.jpeg";

const ProductDetail = () => {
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
      <RaceLines className="opacity-70" />

      {/* Ghost word – fades in on scroll */}
      <div className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 flex justify-end pr-6">
        <span
          className={`text-ghost text-[18vw] leading-none select-none transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-20"
          }`}
        >
          K53
        </span>
      </div>

      <div className="relative container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Copy – fades up with stagger */}
          <div
            className={`transition-all duration-700 delay-100 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <p className="text-primary font-display text-sm font-medium tracking-[0.5em] uppercase mb-6">
              Our Services
            </p>
            <h2 className="text-display text-5xl md:text-6xl lg:text-7xl mb-8">
              Trained To
              <br />
              Pass & Ride
            </h2>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-lg mb-10">
              Preparation and training to pass the K53 rider's test, full K53
              drivers license tuition for A1 and A categories, and dependable
              motorcycle transport all from one trusted local team.
            </p>
            <a
              href="tel:0828613828"
              className="arrow-link text-foreground hover:text-primary transition-colors duration-300 inline-flex items-center gap-2 group"
            >
              Call 082 861 3828
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
          </div>

          {/* Image area – slides in from right */}
          <div
            className={`relative transition-all duration-700 delay-200 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-12"
            }`}
          >
            <img
              src={wheel}
              alt="Motorcycle secured on Maverick's transport trailer"
              loading="lazy"
              width={1280}
              height={1024}
              className="w-full h-auto object-contain"
            />

            {/* Play badge – scales on hover */}
            <button className="absolute top-6 right-6 flex items-center gap-3 font-display text-xs font-semibold tracking-[0.3em] uppercase text-foreground/90 hover:text-primary transition-all duration-300 hover:scale-105">
              Handled With Care
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border transition-all duration-300 group-hover:border-primary">
                <Play className="h-3 w-3 fill-current transition-transform duration-300 group-hover:scale-110" />
              </span>
            </button>

            {/* Inset thumbnail framed by red corner brackets – fades up later */}
            <div
              className={`absolute -bottom-12 left-1/4 hidden md:block transition-all duration-700 delay-400 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="relative p-2">
                <span className="absolute top-0 left-0 w-5 h-5 border-t-2 border-l-2 border-primary" />
                <span className="absolute top-0 right-0 w-5 h-5 border-t-2 border-r-2 border-primary" />
                <span className="absolute bottom-0 left-0 w-5 h-5 border-b-2 border-l-2 border-primary" />
                <span className="absolute bottom-0 right-0 w-5 h-5 border-b-2 border-r-2 border-primary" />
                <div className="bg-card p-4 w-32 h-32 flex items-center justify-center">
                  <img
                    src={loading}
                    alt="Bike loading thumbnail"
                    loading="lazy"
                    width={120}
                    height={120}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetail;