import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../components/sections/Hero';
import BrandBar from '../components/sections/BrandBar';
import PopularProducts from '../components/sections/PopularProducts';
import PromoBanner from '../components/sections/PromoBanner';
import BestSelling from '../components/sections/BestSelling';

function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <BrandBar />
        <PopularProducts />
        <PromoBanner />
        <BestSelling />
      </main>
      <Footer />
    </>
  );
}

export default HomePage;
