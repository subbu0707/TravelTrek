import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FeaturedDestinations from "@/components/FeaturedDestinations";
import TrendingDestinations from "@/components/TrendingDestinations";
import Stats from "@/components/Stats";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <FeaturedDestinations />
      <TrendingDestinations />
      <Stats />
      <CallToAction />
      <Footer />
    </div>
  );
};

export default Index;
