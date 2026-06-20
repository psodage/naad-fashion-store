import Container from '../layout/Container';
import SectionTitle from '../ui/SectionTitle';
import TestimonialCard from '../ui/TestimonialCard';
import { testimonials } from '../../data/testimonials';

function Testimonials() {
  return (
    <section id="customer" className="bg-white py-16 md:py-20">
      <Container>
        <SectionTitle title="Client Testimonial" className="mb-10 md:mb-12" />

        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Testimonials;
