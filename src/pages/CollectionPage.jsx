import Container from '../components/layout/Container';
import AnimatedSection from '../components/ui/AnimatedSection';
import BestSelling from '../components/sections/BestSelling';

function CollectionPage() {
  return (
    <>
      <Container className="py-12 md:py-16">
        <AnimatedSection>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium uppercase tracking-widest text-gray-500">
              Full collection
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight md:text-4xl">
              Best Selling Styles
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-gray-600 md:text-base">
              Filter by category and discover top-rated shoes for every step.
            </p>
          </div>
        </AnimatedSection>
      </Container>
      <BestSelling />
    </>
  );
}

export default CollectionPage;
