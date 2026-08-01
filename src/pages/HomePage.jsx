import AnimatedSection from '../components/ui/AnimatedSection';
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
      <AnimatedSection delay={0.05}>
        <PopularProducts />
      </AnimatedSection>
      <AnimatedSection delay={0.1}>
        <PromoBanner />
      </AnimatedSection>
      <AnimatedSection delay={0.05}>
        <BestSelling />
      </AnimatedSection>
      <AnimatedSection delay={0.1}>
        <Testimonials />
      </AnimatedSection>
    </>
  );
}

export default HomePage;
