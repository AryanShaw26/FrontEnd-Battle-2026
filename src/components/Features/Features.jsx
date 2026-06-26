import { useEffect, useState } from "react";
import FeatureCard from "./FeatureCard";
import features from "../Features/featureData";

const Features = () => {
  const [active, setActive] = useState(1);
  const [mobile, setMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const resizeHandler = () => {
      setMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", resizeHandler);

    return () => window.removeEventListener("resize", resizeHandler);
  }, []);

  return (
    <section
      id="features"
      className="section py-28"
      id="features"
    >
      {/* Heading */}

      <div className="text-center mb-16">

        <span className="inline-block rounded-full bg-mint px-5 py-2 text-primary font-semibold">
          FEATURES
        </span>

        <h2 className="mt-6 text-5xl font-black text-dark">
          Everything you need
        </h2>

        <p className="mt-5 max-w-2xl mx-auto text-lg text-gray-600 leading-8">
          Powerful AI automation tools designed for teams that
          want to build, automate and scale faster.
        </p>

      </div>

      {/* Desktop Bento */}

      {!mobile && (

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">

          {features.map((feature) => (

            <FeatureCard
              key={feature.id}
              feature={feature}
              active={active === feature.id}
              onHover={setActive}
            />

          ))}

        </div>

      )}

      {/* Mobile Accordion */}

      {mobile && (

        <div className="space-y-5">

          {features.map((feature) => (

            <div
              key={feature.id}
              className="rounded-2xl border bg-white overflow-hidden shadow-sm"
            >

              <button
                onClick={() =>
                  setActive(
                    active === feature.id
                      ? 0
                      : feature.id
                  )
                }
                className="w-full flex justify-between items-center p-6 text-left"
              >

                <span className="font-bold text-lg">

                  {feature.title}

                </span>

                <span className="text-2xl">

                  {active === feature.id ? "−" : "+"}

                </span>

              </button>

              {active === feature.id && (

                <div className="px-6 pb-6 text-gray-600 leading-7">

                  {feature.description}

                </div>

              )}

            </div>

          ))}

        </div>

      )}

    </section>
  );
};

export default Features;