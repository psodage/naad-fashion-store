import { brandLogos } from '../../data/brandLogos';

function BrandLogo({ name }) {
  return (
    <span className="mx-8 inline-flex shrink-0 items-center text-lg font-semibold uppercase tracking-wide text-white md:mx-12 md:text-xl">
      {name}
    </span>
  );
}

function BrandBar() {
  const marqueeLogos = [...brandLogos, ...brandLogos];

  return (
    <section aria-label="Partner brands" className="overflow-hidden bg-brand-gray-800 py-5">
      <div className="flex w-max animate-marquee">
        {marqueeLogos.map((logo, index) => (
          <BrandLogo key={`${logo}-${index}`} name={logo} />
        ))}
      </div>
    </section>
  );
}

export default BrandBar;
