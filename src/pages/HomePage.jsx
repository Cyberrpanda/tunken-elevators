import HeroSection from "../components/home/HeroSection";
import IntroSection from "../components/home/IntroSection";
import TrustBar from "../components/home/TrustBar";
import ServicesPreview from "../components/home/ServicesPreview";

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <IntroSection />
      <TrustBar />
      <ServicesPreview />
    </main>
  );
}