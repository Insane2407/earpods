import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { HeadphoneExplosion } from './components/HeadphoneExplosion';
import { EngineeringSection } from './components/EngineeringSection';
import { BrandStory } from './components/BrandStory';
import { ProductCollection } from './components/ProductCollection';
import { HeadphoneShowcase } from './components/HeadphoneShowcase';
import { EarbudsSection } from './components/EarbudsSection';
import { SpeakerSection } from './components/SpeakerSection';
import { TechnologySection } from './components/TechnologySection';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { MouseGlow } from './components/MouseGlow';
import { CartProvider } from './context/CartContext';
import { OrderModal } from './components/OrderModal';

function App() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-brand-dark text-white font-sans selection:bg-brand-copper/30">
        <MouseGlow />
        <Navbar />
        <main>
          <Hero />
          <HeadphoneExplosion />
          <EngineeringSection />
          <BrandStory />
          <ProductCollection />
          <HeadphoneShowcase />
          <EarbudsSection />
          <SpeakerSection />
          <TechnologySection />
          <FinalCTA />
        </main>
        <Footer />
        <OrderModal />
      </div>
    </CartProvider>
  );
}

export default App;
