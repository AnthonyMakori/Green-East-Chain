import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import AcceptedItems from "@/components/AcceptedItems";
import StatsSection from "@/components/StatsSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <AcceptedItems />
      <StatsSection />
      <Footer />
    </div>
  );
};

export default Index;
