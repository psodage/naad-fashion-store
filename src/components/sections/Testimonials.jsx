import Container from '../layout/Container';
import SectionTitle from '../ui/SectionTitle';
import TestimonialCard from '../ui/TestimonialCard';
import { useTestimonials } from '../../hooks/useProducts';

function Testimonials() {
  const { data: testimonials, loading, error } = useTestimonials();

  return (
    <section id="customer" className="bg-white py-16 md:py-20">
      <Container>
        <SectionTitle title="Client Testimonial" className="mb-10 md:mb-12" />

        {loading && (
          <div
            aria-live="polite"
            aria-busy="true"
            className="grid gap-6 md:grid-cols-2 md:gap-8"
          >
            <span className="sr-only">Loading testimonials</span>
            {Array.from({ length: 2 }, (_, index) => (
              <div
                key={index}
                className="h-40 animate-pulse rounded-xl bg-brand-gray-100"
              />
            ))}
          </div>
        )}

        {!loading && error && (
          <p className="py-12 text-center text-sm text-red-600" role="alert">
            Unable to load testimonials. Please try again later.
          </p>
        )}

        {!loading && !error && (
          <div className="grid gap-6 md:grid-cols-2 md:gap-8">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}

export default Testimonials;
