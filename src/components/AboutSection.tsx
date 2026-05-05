import { useEffect, useRef, useState } from "react";
import RaceLines from "./RaceLines";
import portrait from "@/assets/forabout.jpeg";

const AboutSection = () => {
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
      id="about"
      className={`relative py-24 lg:py-32 overflow-hidden bg-card/30 transition-all duration-700 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      <RaceLines className="opacity-50" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image – fades and scales up */}
          <div
            className={`transition-all duration-700 delay-100 ${
              isVisible
                ? "opacity-100 scale-100 translate-y-0"
                : "opacity-0 scale-95 translate-y-8"
            }`}
          >
            <img
              src={portrait}
              alt="Gerhard Pretorius — Owner & Instructor"
              className="w-full max-w-md mx-auto rounded-sm object-cover shadow-lg"
            />
          </div>

          {/* Text content – staggered fade up */}
          <div>
            <p
              className={`text-primary font-display text-sm font-medium tracking-[0.5em] uppercase mb-6 transition-all duration-700 delay-200 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              About Us
            </p>
            <h2
              className={`text-display text-4xl md:text-5xl lg:text-6xl mb-8 transition-all duration-700 delay-300 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              Riders Teaching
              <br />
              Riders
            </h2>
            <p
              className={`text-muted-foreground text-base md:text-lg leading-relaxed text-justify mb-6 transition-all duration-700 delay-400 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              Maverick's Mobile Motorcycle Driving School is owned and run by Gerhard Pretorius — a passionate biker dedicated to turning aspiring riders into safe, skilled, and confident road warriors.
            </p>
            <p
              className={`text-muted-foreground text-base md:text-lg leading-relaxed text-justify transition-all duration-700 delay-500 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              }`}
            >
              We come to you. With flexible lesson times, certified K53 instruction, and dependable bike transport, we make getting on two wheels simple, safe, and personal.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;