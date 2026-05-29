import Header from '../components/Header';
import Hero from '../components/Hero';
import TrustBar from '../components/TrustBar';
import ProductConfigurator from '../components/ProductConfigurator';
import FeaturedProducts from '../components/FeaturedProducts';
import BrandStory from '../components/BrandStory';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-white antialiased">
      <Header />
      <main>
        <Hero />
        <TrustBar />
        <ProductConfigurator />
        <FeaturedProducts />
        <BrandStory />
      </main>
      <Footer />
    </div>
  );
}
