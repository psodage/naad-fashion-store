import Container from '../layout/Container';
import Button from '../ui/Button';
import PriceTag from '../ui/PriceTag';
import { heroContent } from '../../data/hero';

function Hero() {
  const { title, description, cta, backgroundText, featuredProduct } = heroContent;

  return (
    <section className="overflow-hidden bg-white py-12 md:py-16 lg:py-20">
      <Container>
        <div className="grid items-center gap-10 md:grid-cols-1 lg:grid-cols-2 lg:gap-16">
          <div className="mx-auto max-w-lg space-y-6 text-center lg:mx-0 lg:text-left">
            <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
              {title}
            </h1>
            <p className="text-sm leading-relaxed text-gray-600 md:text-base">
              {description}
            </p>
            <Button>{cta}</Button>
          </div>

          <div className="relative mx-auto flex w-full max-w-xl min-h-[280px] items-center justify-center sm:min-h-[320px] md:min-h-[400px] lg:mx-0 lg:max-w-none lg:min-h-[480px]">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none text-[4rem] font-bold uppercase tracking-[0.15em] text-gray-200/80 sm:text-[5rem] md:text-[7rem] lg:text-[9rem] lg:tracking-[0.2em]"
              style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
            >
              {backgroundText}
            </span>

            <img
              src={`${process.env.PUBLIC_URL}/images/hero-shoe.svg`}
              alt="Trendy Slick Pro white sneaker"
              width={640}
              height={480}
              fetchPriority="high"
              className="relative z-10 w-full max-w-xs drop-shadow-lg sm:max-w-md md:max-w-lg lg:max-w-xl"
            />

            <PriceTag
              name={featuredProduct.name}
              price={featuredProduct.price}
              className="absolute bottom-2 right-2 z-20 sm:bottom-4 sm:right-0 md:bottom-8 md:right-4"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Hero;
