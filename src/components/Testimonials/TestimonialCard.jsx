const TestimonialCard = ({ testimonial }) => {
  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl">
      <div className="mb-6 flex text-secondary text-2xl">
        ★★★★★
      </div>

      <p className="leading-8 text-gray-600 italic">
        "{testimonial.review}"
      </p>

      <div className="mt-8">
        <h3 className="font-bold text-xl text-dark">
          {testimonial.name}
        </h3>

        <p className="text-gray-500">
          {testimonial.role}
        </p>

        <span className="text-primary font-semibold">
          {testimonial.company}
        </span>
      </div>
    </div>
  );
};

export default TestimonialCard;