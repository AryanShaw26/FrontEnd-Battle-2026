import { useState } from "react";
import faqs from "./faqData";

const FAQ = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="faq" className="section py-28">

      <div className="text-center mb-16">

        <span className="rounded-full bg-mint px-5 py-2 font-semibold text-primary">
          FAQ
        </span>

        <h2 className="mt-6 text-5xl font-black">
          Frequently Asked Questions
        </h2>

      </div>

      <div className="max-w-4xl mx-auto space-y-5">

        {faqs.map((faq, index) => (

          <div
            key={index}
            className="rounded-2xl border bg-white shadow-sm"
          >

            <button
              onClick={() =>
                setActive(active === index ? -1 : index)
              }
              className="w-full flex justify-between items-center p-6 text-left"
            >

              <span className="font-bold text-lg">
                {faq.question}
              </span>

              <span className="text-2xl">
                {active === index ? "−" : "+"}
              </span>

            </button>

            {active === index && (

              <div className="px-6 pb-6 text-gray-600 leading-8">

                {faq.answer}

              </div>

            )}

          </div>

        ))}

      </div>

    </section>
  );
};

export default FAQ;