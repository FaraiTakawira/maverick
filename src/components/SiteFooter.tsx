import { Instagram, Facebook, Music2, Mail, Phone } from "lucide-react";
import logo from "@/assets/maverick-logo.jpeg";

const SiteFooter = () => {
  return (
    <footer className="relative bg-background border-t border-border py-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12">
          <div>
            <a href="#" className="flex items-center gap-3 mb-6">
              <img src={logo} alt="Maverick's Mobile" className="h-16 w-auto bg-white rounded-sm p-1" />
            </a>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              Your trusted partner in turning aspiring riders into safe, skilled, and confident road warriors.
            </p>
            <a href="tel:0828613828" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors text-sm mb-2">
              <Phone className="h-4 w-4" /> 082 861 3828
            </a>
            <a href="mailto:mavericksdrivingschool@gmail.com" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors text-sm break-all">
              <Mail className="h-4 w-4 shrink-0" /> mavericksdrivingschool@gmail.com
            </a>
          </div>

          {[
            { title: "Services", links: ["K53 Rider Training", "A1 & A License", "Bike Transport", "Lesson Booking"] },
            { title: "Company", links: ["About Gerhard", "Why Choose Us", "Testimonials", "Coverage Area"] },
            { title: "Support", links: ["Pricing", "FAQ", "Safety Tips", "Contact"] },
          ].map((col) => (
            <div key={col.title}>
              <h4 className="text-display text-sm font-bold tracking-[0.3em] uppercase mb-5">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-muted-foreground hover:text-primary text-sm transition-colors">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-muted-foreground text-xs tracking-wider uppercase">
            © {new Date().getFullYear()} Maverick's Mobile Motorcycle Driving School. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {[Facebook, Instagram, Music2].map((Icon, i) => (
              <a key={i} href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default SiteFooter;