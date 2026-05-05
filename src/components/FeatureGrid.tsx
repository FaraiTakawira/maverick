import { Award, MapPin, CalendarClock, ShieldCheck, Truck, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import RaceLines from "./RaceLines";

const features = [
  { icon: Award, title: "Certified Instructor", body: "Professional, fully certified K53 instruction from someone who lives the ride." },
  { icon: MapPin, title: "Pick-Up & Drop-Off", body: "Lessons start and end at your convenient location0 we come to you." },
  { icon: CalendarClock, title: "Flexible Lesson Times", body: "Book the times that fit your schedule, weekdays, evenings or weekends." },
  { icon: ShieldCheck, title: "Safe & Professional", body: "Safe, structured local motorcycle training built around customer satisfaction." },
  { icon: Truck, title: "Bike Transport", body: "Reliable bike transport — your motorcycle handled with the care of a fellow biker." },
  { icon: Users, title: "Experienced Bikers", body: "Years of real road experience guiding you from learner to confident rider." },
];

const FeatureGrid = () => {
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
      { threshold: 0.15 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-background py-24 lg:py-32 overflow-hidden"
    >
      <RaceLines className="opacity-60" />

      <div className="relative container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {features.map(({ icon: Icon, title, body }, index) => (
            <div
              key={title}
              className={`group transform transition-all duration-700 
              [transition-timing-function:cubic-bezier(0.22,1,0.36,1)]
              ${
                isVisible
                  ? "opacity-100 translate-y-0 scale-100 blur-0"
                  : "opacity-0 translate-y-10 scale-95 blur-sm"
              }
              hover:-translate-y-2 hover:scale-[1.02]
              `}
              style={{ transitionDelay: `${index * 120}ms` }}
            >
              <div className="flex items-start gap-5">
                <div className="shrink-0 mt-1">
                  <Icon
                    className="h-10 w-10 text-foreground/90 
                    transition-all duration-300 ease-out
                    group-hover:text-primary group-hover:scale-110 group-hover:rotate-3"
                    strokeWidth={1.4}
                  />
                </div>

                <div>
                  <h3 className="text-display text-2xl font-bold tracking-wide uppercase mb-3
                    transition-colors duration-300 group-hover:text-primary">
                    {title}
                  </h3>

                  <p className="text-muted-foreground leading-relaxed text-sm text-justify md:text-left
                    transition-opacity duration-300 group-hover:opacity-80">
                    {body}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureGrid;