import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import RaceLines from "@/components/RaceLines";
import { ArrowRight, ShieldCheck, MapPin, Truck } from "lucide-react";
import transport from "@/assets/load-2.jpeg";
import wheel from "@/assets/maverick-wheel.jpeg";
import loading from "@/assets/maverick-loading.jpeg";

const features = [
  { icon: ShieldCheck, title: "Insured & Secure", body: "Your bike is strapped, padded, and fully covered for the journey." },
  { icon: MapPin, title: "Local Coverage", body: "Reliable transport across the region — door to door." },
  { icon: Truck, title: "Experienced Bikers", body: "Handled by riders who understand exactly how to load your machine." },
];

const Transport = () => {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <section className="relative pt-40 pb-20 overflow-hidden">
        <RaceLines className="opacity-60" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <img
              src={transport}
              alt="Maverick's Mobile bike transport trailer"
              className="w-full h-auto object-cover rounded-sm drop-shadow-[0_30px_60px_rgba(0,0,0,0.7)]"
            />
            <div>
              <p className="text-primary font-display text-sm font-medium tracking-[0.5em] uppercase mb-6">
                Bike Transport
              </p>
              <h1 className="text-display text-5xl md:text-6xl lg:text-7xl mb-8">
                Safe Local
                <br />
                Bike Transport
              </h1>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-lg mb-10">
                Whether you've broken down, bought a new bike, or just need it moved — our team handles the haul with the care only fellow bikers can give.
              </p>
              <a
                href="tel:0828613828"
                className="group bg-primary hover:bg-primary-glow text-primary-foreground font-display font-semibold tracking-[0.25em] uppercase text-sm px-8 py-5 inline-flex items-center gap-4 transition-all duration-300"
              >
                Request Transport
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-2" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-6 grid md:grid-cols-3 gap-8">
          {features.map((f) => (
            <div key={f.title} className="p-8 border border-border bg-background">
              <f.icon className="h-10 w-10 text-primary mb-5" />
              <h3 className="text-display text-xl mb-3">{f.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-8">
          <img src={wheel} alt="Bike secured on trailer" className="w-full h-80 object-cover rounded-sm" />
          <img src={loading} alt="Loading bike onto trailer" className="w-full h-80 object-cover rounded-sm" />
        </div>
      </section>
      <SiteFooter />
    </main>
  );
};

export default Transport;