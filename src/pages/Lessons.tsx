import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import RaceLines from "@/components/RaceLines";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import bike from "@/assets/maverick-bike.jpeg";

const lessons = [
  {
    title: "K53 Learner's Prep",
    body: "Master the K53 theory and practical fundamentals before your test. We cover signs, controls, and yard procedures.",
    points: ["Theory coaching", "Yard pre-trip", "Mock learner's tests"],
  },
  {
    title: "A1 License Training",
    body: "Full tuition for motorcycles up to 125cc. Perfect for new riders building confidence on smaller machines.",
    points: ["Bike provided", "Beginner friendly", "Flexible scheduling"],
  },
  {
    title: "A License Training",
    body: "Advanced K53 instruction for unrestricted motorcycle licenses. Real-world road craft and test preparation.",
    points: ["Highway training", "Advanced control", "Test-day support"],
  },
];

const Lessons = () => {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <section className="relative pt-40 pb-20 overflow-hidden">
        <RaceLines className="opacity-60" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-primary font-display text-sm font-medium tracking-[0.5em] uppercase mb-6">
                Driving School
              </p>
              <h1 className="text-display text-5xl md:text-6xl lg:text-7xl mb-8">
                Motorcycle
                <br />
                Lessons
              </h1>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-lg mb-10">
                Certified K53 instruction tailored to you. Choose from learner's prep, A1, or full A license tuition with pick-up and drop-off at your location.
              </p>
              <a
                href="tel:0828613828"
                className="group bg-primary hover:bg-primary-glow text-primary-foreground font-display font-semibold tracking-[0.25em] uppercase text-sm px-8 py-5 inline-flex items-center gap-4 transition-all duration-300"
              >
                Book A Lesson
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-2" />
              </a>
            </div>
            <img
              src={bike}
              alt="Maverick's K53 motorcycle lesson in progress"
              className="w-full h-auto object-cover rounded-sm drop-shadow-[0_30px_60px_rgba(0,0,0,0.7)]"
            />
          </div>
        </div>
      </section>

      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-6 grid md:grid-cols-3 gap-8">
          {lessons.map((l) => (
            <div key={l.title} className="border border-border p-8 bg-background hover:border-primary transition-colors">
              <h3 className="text-display text-2xl mb-4">{l.title}</h3>
              <p className="text-muted-foreground text-sm mb-6 leading-relaxed">{l.body}</p>
              <ul className="space-y-2">
                {l.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
};

export default Lessons;