import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/hero/Hero";
import FeaturedCarousel from "@/components/properties/FeaturedCarousel";
import PropertyGrid from "@/components/properties/PropertyGrid";
import MapView from "@/components/map/MapView";
import AboutSection from "@/components/layout/AboutSection";
import ContactSection from "@/components/layout/ContactSection";
import { properties } from "@/data/properties";

const featuredProperties = properties.filter((p) => p.featured);

export default function Home() {
  return (
    <main className="flex-1">
      <Navbar />
      <Hero />
      <FeaturedCarousel properties={featuredProperties} />
      <PropertyGrid properties={properties} />
      <MapView properties={properties} />
      <AboutSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
