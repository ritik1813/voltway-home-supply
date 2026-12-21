import { useState } from 'react';
import { TopBar } from './components/TopBar';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TrustStrip } from './components/TrustStrip';
import { StatsBar } from './components/StatsBar';
import { Products } from './components/Products';
import { ListStrip } from './components/ListStrip';
import { OneOrder } from './components/OneOrder';
import { SmartHome } from './components/SmartHome';
import { Sectors } from './components/Sectors';
import { Process } from './components/Process';
import { Reviews } from './components/Reviews';
import { WhyUs } from './components/WhyUs';
import { QuoteForm, type QuotePrefill } from './components/QuoteForm';
import { Faq } from './components/Faq';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { WaDetailsProvider } from './components/WaDetails';

// Home page order (2026-12-19 redesign): new hero; brand strip, rating strip and the three category
// pictures as before; then the new list / upload strips, "Stop running between shops", smart home and
// "From homes to factories" (replacing "How we supply"); how it works and reviews as before; the shorter
// "Why" section; the shorter quote form; FAQ. "Why customers stay with us" and its copper band are gone.
function App() {
  const [quotePrefill, setQuotePrefill] = useState<QuotePrefill>({});

  const handlePickType = (projectType: string) => {
    setQuotePrefill({ projectType, timestamp: Date.now() });
  };

  const handleSelectCategory = (categoryTitle: string) => {
    let mappedCategory = 'Electrical';
    if (categoryTitle.includes('Plumbing')) {
      mappedCategory = 'Plumbing';
    } else if (categoryTitle.includes('Automation')) {
      mappedCategory = 'Home Automation';
    }
    setQuotePrefill({ categories: [mappedCategory], timestamp: Date.now() });
  };

  return (
    <WaDetailsProvider>
      <TopBar />
      <Header />
      <Hero onPickType={handlePickType} />
      <TrustStrip />
      <StatsBar />
      <OneOrder />
      <Products onSelectCategory={handleSelectCategory} />
      <ListStrip />
      <SmartHome />
      <Sectors />
      <Process />
      <Reviews />
      <WhyUs />
      <QuoteForm prefill={quotePrefill} />
      <Faq />
      <Footer />
      <FloatingWhatsApp />
    </WaDetailsProvider>
  );
}

export default App;
