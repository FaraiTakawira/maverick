import SiteHeader from "@/components/SiteHeader";
import HeroShowcase from "@/components/HeroShowcase";
import FeatureGrid from "@/components/FeatureGrid";
import AdrenalinHero from "@/components/AdrenalinHero";
import ProductDetail from "@/components/ProductDetail";
import RiderQuote from "@/components/RiderQuote";
import AboutSection from "@/components/AboutSection";
import SiteFooter from "@/components/SiteFooter";

const Index = () => {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <HeroShowcase />
      <AdrenalinHero />
      <FeatureGrid />
      <ProductDetail />
      <AboutSection />
      <RiderQuote />
      <SiteFooter />
    </main>
  );
};

export default Index;
