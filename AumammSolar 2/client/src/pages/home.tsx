import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import TechnologySection from "@/components/technology-section";
import ProgressSection from "@/components/progress-section";
import CalculatorSection from "@/components/calculator-section";
import DIYSection from "@/components/diy-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navigation />
      <HeroSection />
      <TechnologySection />
      <ProgressSection />
      <CalculatorSection />
      <DIYSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
