import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import MarketTicker from "@/components/MarketTicker";
import Courses from "@/components/Courses";
import Dashboard from "@/components/Dashboard";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";
import SignUpModal from "@/components/SignUpModal";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <Hero />
      <MarketTicker />
      <Courses />
      <Dashboard />
      <Pricing />
      <Footer />
      <SignUpModal />
    </div>
  );
};

export default Index;
