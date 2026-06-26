import testimonials from "./testimonialData";
import TestimonialCard from "./TestimonialCard";

const Testimonials = () => {
  return (
    <section id="testimonials" className="section py-28">

      <div className="text-center mb-16">

        <span className="rounded-full bg-mint px-5 py-2 text-primary font-semibold">
          TESTIMONIALS
        </span>

        <h2 className="mt-6 text-5xl font-black">
          Loved by teams worldwide
        </h2>

        <p className="mt-5 text-lg text-gray-600 max-w-2xl mx-auto">
          Thousands of businesses rely on AIFlow to automate their daily operations.
        </p>

      </div>

      <div className="grid lg:grid-cols-3 gap-8">

        {testimonials.map((testimonial) => (
          <TestimonialCard
            key={testimonial.id}
            testimonial={testimonial}
          />
        ))}

      </div>

    </section>
  );
};

export default Testimonials;