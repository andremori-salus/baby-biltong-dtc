import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import TrustBadges from "@/components/TrustBadges";
import AboutSection from "@/components/AboutSection";
import SafetySection from "@/components/SafetySection";
import ProcessSection from "@/components/ProcessSection";
import ButcherScript from "@/components/ButcherScript";
import ShopSection from "@/components/ShopSection";
import FAQSection from "@/components/FAQSection";
import BrandStory from "@/components/BrandStory";
import NewsletterSection from "@/components/NewsletterSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <TrustBadges />
        <AboutSection />
        <SafetySection />
        <ProcessSection />
        <ButcherScript />
        <ShopSection />
        <FAQSection />
        <BrandStory />
        <NewsletterSection />
      </main>
      <Footer />
    </div>
  );
}
