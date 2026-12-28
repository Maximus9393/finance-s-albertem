import { lazy, Suspense, memo, useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";

// Lazy load below-the-fold components
const Services = lazy(() => import("@/components/Services"));
const Testimonials = lazy(() => import("@/components/Testimonials"));
const FAQ = lazy(() => import("@/components/FAQ"));
const Contact = lazy(() => import("@/components/Contact"));
const Footer = lazy(() => import("@/components/Footer"));
const Cooperation = lazy(() => import("@/components/Cooperation"));

// Structured data for SEO
const structuredData = {
  "@context": "https://schema.org",
  "@type": "FinancialService",
  "name": "Albert Gurdžjan - Finanční Poradce",
  "description": "Komplexní analýza a optimalizace rodinných financí pod záštitou 4fin Better Together a.s.",
  "url": "https://financesalbertem.cz",
  "telephone": "+420 728 271 275",
  "email": "albert.gurdzjan@4fin.cz",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Chrastavská 231/32A",
    "addressLocality": "Liberec",
    "postalCode": "460 01",
    "addressCountry": "CZ"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "50.7663",
    "longitude": "15.0543"
  },
  "serviceType": ["Finanční poradenství", "Pojištění", "Investice", "Hypotéky"],
  "priceRange": "Nezávazná konzultace zdarma",
  "areaServed": {
    "@type": "Country",
    "name": "Česká republika"
  }
};

// Minimal loading indicator - optimized for performance
const LoadingSpinner = memo(() => (
  <div className="flex items-center justify-center p-8">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
  </div>
));
LoadingSpinner.displayName = 'LoadingSpinner';

const Index = () => {
  const { hash, key } = useLocation();
  const navigationType = useNavigationType();

  // Sections load lazily, so wait for the target to exist before scrolling to it
  useEffect(() => {
    if (!hash) {
      if (navigationType !== "POP") window.scrollTo(0, 0);
      return;
    }
    const id = hash.slice(1);
    const scrollToTarget = () => {
      const target = document.getElementById(id);
      target?.scrollIntoView({ behavior: "smooth" });
      return Boolean(target);
    };
    if (scrollToTarget()) return;

    const observer = new MutationObserver(() => {
      if (scrollToTarget()) observer.disconnect();
    });
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [hash, key, navigationType]);

  return (
    <>
      {/* Structured Data */}
      <script 
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      
      <div className="min-h-screen">
        <Header />
        <main>
          <Hero />
          <About />
          {/* Single Suspense boundary for all lazy-loaded below-the-fold content */}
          <Suspense fallback={<LoadingSpinner />}>
            <Services />
            <Cooperation />
            <Testimonials />
             <FAQ />
            <Contact />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </>
  );
};

export default Index;
