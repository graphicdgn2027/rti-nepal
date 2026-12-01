import { useScrollProgress } from './hooks/useScrollProgress';
import { useActiveSection } from './hooks/useActiveSection';
import { useHashRoute } from './hooks/useHashRoute';

import { ReadingProgress } from './components/layout/ReadingProgress';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';

import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Expertise } from './components/sections/Expertise';
import { OurBrands } from './components/sections/OurBrands';
import { Products } from './components/sections/Products';
import { PartnershipContact } from './components/sections/PartnershipContact';
import { ProductPage } from './components/sections/ProductPage';
import { BrandPage } from './components/sections/BrandPage';
import { AboutPage } from './components/sections/AboutPage';

const SECTIONS = ['home', 'brands', 'about', 'products', 'expertise', 'partnership', 'contact'];

export default function App() {
  const { progress, isScrolled } = useScrollProgress();
  const { route, navigateTo } = useHashRoute();
  const activeSection = useActiveSection(SECTIONS, route.kind);

  const isDetailPage = route.kind === 'product' || route.kind === 'brand';

  return (
    <>
      <ReadingProgress progress={progress} />
      <a className="skip" href="#main">
        Skip to content
      </a>

      <Navbar
        activeSection={
          route.kind === 'product'
            ? 'products'
            : route.kind === 'brand'
            ? 'brands'
            : route.kind === 'about'
            ? 'about'
            : activeSection
        }
        isScrolled={isScrolled}
      />

      <main id="main">
        {route.kind === 'product' ? (
          <ProductPage
            product={route.product}
            onBack={() => navigateTo('products')}
          />
        ) : route.kind === 'brand' ? (
          <BrandPage
            brand={route.brand}
            onBack={() => navigateTo('brands')}
          />
        ) : route.kind === 'about' ? (
          <AboutPage onBack={() => navigateTo('about')} />
        ) : (
          <>
            <Hero />
            <OurBrands />
            <About />
            <Products />
            <Expertise />
            <PartnershipContact />
          </>
        )}
      </main>

      <Footer />
    </>
  );
}
