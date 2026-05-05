import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import RaceLines from "@/components/RaceLines";
import bike from "@/assets/maverick-bike.jpeg";
import transport from "@/assets/maverick-transport.jpeg";
import wheel from "@/assets/maverick-wheel.jpeg";
import loading from "@/assets/maverick-loading.jpeg";
import rider from "@/assets/maverick-rider.jpeg";
import truck1 from "@/assets/gallery-truck-1.jpeg";
import truck2 from "@/assets/gallery-truck-2.jpeg";
import trailerLoading from "@/assets/gallery-trailer-loading.jpeg";
import bigboy from "@/assets/gallery-bigboy.jpeg";

const images = [
  { src: bike, alt: "K53 lesson in progress" },
  { src: truck1, alt: "Maverick's transport truck with bike trailer" },
  { src: trailerLoading, alt: "Loading a motorcycle onto the transport trailer" },
  { src: truck2, alt: "Foton Tunland G7 with motorcycle trailer" },
  { src: bigboy, alt: "Big Boy motorcycle secured on trailer" },
  { src: transport, alt: "Bike transport trailer" },
  { src: wheel, alt: "Bike wheel detail" },
  { src: loading, alt: "Loading a motorcycle" },
  { src: rider, alt: "Maverick rider" },
];

const Gallery = () => {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <section className="relative pt-40 pb-16 overflow-hidden">
        <RaceLines className="opacity-60" />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <p className="text-primary font-display text-sm font-medium tracking-[0.5em] uppercase mb-6">
            Our Work
          </p>
          <h1 className="text-display text-5xl md:text-6xl lg:text-7xl mb-6">Gallery</h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Moments from the road — lessons, transports, and the riders we've trained.
          </p>
        </div>
      </section>

      <section className="pb-24">
        <div className="container mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((img, i) => (
            <div key={i} className="group relative overflow-hidden aspect-square bg-card">
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-background/0 group-hover:bg-background/40 transition-colors" />
            </div>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
};

export default Gallery;