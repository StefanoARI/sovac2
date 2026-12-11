import { AboutAndFaq } from './components/AboutAndFaq';
import { ComparisonOemMarquee } from './components/ComparisonOemMarquee';
import { DirectionsContactFooter } from './components/DirectionsContactFooter';
import { FloatingContactWidget } from './components/FloatingContactWidget';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroAndStats } from './components/HeroAndStats';
import { MobileBottomBar } from './components/MobileBottomBar';
import { PathsAndCategories } from './components/PathsAndCategories';
import { ScrollProgressBar } from './components/ScrollProgressBar';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F2F5F8] text-[#0A2A44]">
      <ScrollProgressBar />
      <Header />
      <main className="flex-1">
        <HeroAndStats />
        <PathsAndCategories />
        <ComparisonOemMarquee />
        <GallerySection />
        <AboutAndFaq />
        <DirectionsContactFooter />
      </main>
      <FloatingContactWidget />
      <MobileBottomBar />
    </div>
  );
}
