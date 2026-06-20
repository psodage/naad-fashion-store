import Hero from '../components/sections/Hero';
import BrandBar from '../components/sections/BrandBar';
import PopularProducts from '../components/sections/PopularProducts';
import PromoBanner from '../components/sections/PromoBanner';
import BestSelling from '../components/sections/BestSelling';
import Testimonials from '../components/sections/Testimonials';

function HomePage() {
  return (
    <>
      <Hero />
      <BrandBar />
      <PopularProducts />
      <PromoBanner />
      <BestSelling />
      <Testimonials />
    </>
  );
}

export default HomePage;
