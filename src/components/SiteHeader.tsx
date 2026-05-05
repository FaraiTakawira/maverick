import { useEffect, useState } from "react";
import { Phone, Menu, X } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "@/assets/maverick-logo.jpeg";

const navItems: { label: string; to?: string; hash?: string; href?: string }[] = [
  { label: "Home", to: "/" },
  { label: "Lessons", to: "/lessons" },
  { label: "Transport", to: "/transport" },
  { label: "About", hash: "about" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", href: "tel:0828613828" },
];

const SiteHeader = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleAboutClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    if (location.pathname !== "/") {
      navigate("/#about");
      setTimeout(() => {
        document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const isActive = (item: typeof navItems[number]) =>
    item.to ? location.pathname === item.to : false;

  const linkClass = (active: boolean) =>
    `px-5 py-3 font-display text-sm font-semibold tracking-[0.2em] uppercase transition-all duration-300 ${
      active
        ? "border border-background/20 text-background"
        : "border border-transparent text-background/80 hover:text-primary"
    }`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 bg-white transition-shadow duration-300 ${
        scrolled ? "shadow-lg" : ""
      }`}
    >
      <div className="flex items-center justify-between px-4 md:px-6 lg:px-12 py-3">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img src={logo} alt="Maverick's Mobile Motorcycle Driving School" className="h-14 md:h-16 lg:h-20 w-auto object-contain" />
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {navItems.map((item) =>
            item.hash ? (
              <a key={item.label} href={`/#${item.hash}`} onClick={handleAboutClick} className={linkClass(false)}>
                {item.label}
              </a>
            ) : item.href ? (
              <a key={item.label} href={item.href} className={linkClass(false)}>
                {item.label}
              </a>
            ) : (
              <Link key={item.label} to={item.to!} className={linkClass(isActive(item))}>
                {item.label}
              </Link>
            )
          )}
        </nav>

        <div className="flex items-center gap-3 md:gap-6">
          <a
            href="tel:0828613828"
            className="hidden md:flex items-center gap-2 font-display text-sm font-semibold tracking-[0.2em] uppercase text-background/80 hover:text-primary transition-colors"
          >
            <Phone className="h-4 w-4" />
            082 861 3828
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            className="lg:hidden bg-primary hover:bg-primary-glow transition-colors p-3"
          >
            {open ? (
              <X className="h-5 w-5 text-primary-foreground" strokeWidth={2.5} />
            ) : (
              <Menu className="h-5 w-5 text-primary-foreground" strokeWidth={2.5} />
            )}
          </button>
        </div>
      </div>

      {/* Red accent line on scroll */}
      <div
        className={`h-[3px] bg-primary origin-left transition-transform duration-500 ${
          scrolled ? "scale-x-100" : "scale-x-0"
        }`}
      />

      {/* Mobile menu */}
      {open && (
        <nav className="lg:hidden bg-white border-t border-background/10 px-4 py-4 flex flex-col gap-1 animate-fade-in">
          {navItems.map((item) =>
            item.hash ? (
              <a
                key={item.label}
                href={`/#${item.hash}`}
                onClick={handleAboutClick}
                className="px-4 py-3 font-display text-sm font-semibold tracking-[0.2em] uppercase text-background/80 hover:text-primary"
              >
                {item.label}
              </a>
            ) : item.href ? (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="px-4 py-3 font-display text-sm font-semibold tracking-[0.2em] uppercase text-background/80 hover:text-primary"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                to={item.to!}
                onClick={() => setOpen(false)}
                className={`px-4 py-3 font-display text-sm font-semibold tracking-[0.2em] uppercase ${
                  isActive(item) ? "text-background" : "text-background/80 hover:text-primary"
                }`}
              >
                {item.label}
              </Link>
            )
          )}
          <a
            href="tel:0828613828"
            className="md:hidden flex items-center gap-2 px-4 py-3 font-display text-sm font-semibold tracking-[0.2em] uppercase text-primary"
          >
            <Phone className="h-4 w-4" /> 082 861 3828
          </a>
        </nav>
      )}
    </header>
  );
};

export default SiteHeader;