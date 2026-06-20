import { useState } from 'react';
import Container from '../layout/Container';
import Button from '../ui/Button';
import ColorThumbnail from '../ui/ColorThumbnail';
import { promoContent } from '../../data/promo';

function getAssetPath(path) {
  if (!path) return '';
  if (path.startsWith('http') || path.startsWith(`${process.env.PUBLIC_URL}`)) {
    return path;
  }
  return `${process.env.PUBLIC_URL}${path}`;
}

function PromoBanner() {
  const { title, description, cta, image, colorVariants } = promoContent;
  const [activeVariant, setActiveVariant] = useState(colorVariants[0].id);

  return (
    <section className="bg-white py-16 md:py-20">
      <Container>
        <div className="overflow-hidden rounded-2xl bg-brand-pink-promo md:rounded-3xl">
          <div className="grid lg:grid-cols-2">
            <div className="relative min-h-[260px] sm:min-h-[320px] lg:min-h-[420px]">
              <img
                src={getAssetPath(image)}
                alt="Person wearing Slick sneakers"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="relative flex flex-col justify-center p-8 text-center md:p-10 md:text-left lg:p-14">
              <div className="mx-auto max-w-md space-y-4 md:mx-0">
                <h2 className="text-2xl font-bold leading-tight text-black md:text-3xl lg:text-4xl">
                  {title}
                </h2>
                <p className="text-sm leading-relaxed text-gray-800 md:text-base">
                  {description}
                </p>
                <Button variant="secondary">{cta}</Button>
              </div>

              <div className="mt-10 flex justify-center gap-3 md:justify-start lg:absolute lg:bottom-10 lg:right-10 lg:mt-0 lg:justify-start">
                {colorVariants.map((variant) => (
                  <ColorThumbnail
                    key={variant.id}
                    variant={variant}
                    isActive={activeVariant === variant.id}
                    onClick={() => setActiveVariant(variant.id)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default PromoBanner;
