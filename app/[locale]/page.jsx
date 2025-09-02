import HeroSection from "./Components/HeroSection/HeroSection";
import ContactUsSection from "./Components/ContactUsSection/ContactUsSection";
import AboutUsSection from "./Components/HomeComponents/AboutUsSection/AboutUsSection";
import OurProductsSection from "./Components/HomeComponents/OurProductsSection/OurProductsSection";
import ServicesSection from "./Components/HomeComponents/ServicesSection/ServicesSection";
import BreakSection from "./Components/HomeComponents/BreakSection/BreakSection";
import TestimonialsSection from "./Components/HomeComponents/TestimonialsSection/TestimonialsSection";
import SectionSwiperParent from "./Components/SectionSwiperParent/SectionSwiperParent";

export default function Home({ params }) {
  return (
    <div>
      <HeroSection locale={params.locale} />
      <div className="custom_container">
        <AboutUsSection locale={params.locale} />
      </div>
      <OurProductsSection locale={params.locale} />
      <ServicesSection locale={params.locale} />
      <BreakSection locale={params.locale} />
      <TestimonialsSection />
      <SectionSwiperParent locale={params.locale} />
      <ContactUsSection locale={params.locale} />
    </div>
  );
}
