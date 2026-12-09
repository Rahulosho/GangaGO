import Hero from '@/components/Hero';
import HowItWorksCompact from '@/components/HowItWorksCompact';
import Services from '@/components/Services';
import CustomDestination from '@/components/CustomDestination';
import Destinations from '@/components/Destinations';
import Policy from '@/components/Policy';
import Contact from '@/components/Contact';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';

function App() {
  return (
    <div id="top" className="min-h-screen bg-cream-50">
      <Hero />
      <main>
        <HowItWorksCompact />
        <Services />
        <Destinations />
        <CustomDestination />

        <Policy />
      </main>
      <Contact />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
