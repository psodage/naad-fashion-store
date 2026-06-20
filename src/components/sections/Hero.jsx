import Container from '../layout/Container';
import Button from '../ui/Button';
import PriceTag from '../ui/PriceTag';
import { heroContent } from '../../data/hero';

function Hero() {
  const { title, description, cta, backgroundText, featuredProduct } = heroContent;

  return (
    <section className="overflow-hidden bg-white py-12 md:py-16 lg:py-20">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="max-w-lg space-y-6">
            <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
              {title}
            </h1>
            <p className="text-sm leading-relaxed text-gray-600 md:text-base">
              {description}
            </p>
            <Button>{cta}</Button>
          </div>

          <div className="relative flex min-h-[320px] items-center justify-center md:min-h-[400px] lg:min-h-[480px]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none text-[5rem] font-bold uppercase tracking-[0.2em] text-gray-200/80 md:text-[7rem] lg:text-[9rem]"
              style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
            >
              {backgroundText}
            </span>

            <img
              src={`${process.env.PUBLIC_URL}/images/hero-shoe.svg`}
              alt="Trendy Slick Pro white sneaker"
              className="relative z-10 w-full max-w-md drop-shadow-lg md:max-w-lg lg:max-w-xl"
            />

            <PriceTag
              name={featuredProduct.name}
              price={featuredProduct.price}
              className="absolute bottom-4 right-0 z-20 md:bottom-8 md:right-4"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Hero;
