import TaglineBar from '@/sections/TaglineBar';
import Hero from '@/sections/Hero';
import FeaturesBar from '@/sections/FeaturesBar';
import Packages from '@/sections/Packages';
import BottomCTA from '@/sections/BottomCTA';
import Footer from '@/sections/Footer';
import { useCursorGlow } from '@/hooks/useCursorGlow';

export default function Home() {
  useCursorGlow();

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#0a0a0a' }}>
      <TaglineBar />
      <Hero />
      <FeaturesBar />
      <Packages />
      <BottomCTA />
      <Footer />
    </div>
  );
}
