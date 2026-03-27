import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WhySection from "@/components/WhySection";
import OrderSection from "@/components/OrderSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen overflow-x-clip">
      <Navbar />
      <HeroSection />
      <WhySection />
      <OrderSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
