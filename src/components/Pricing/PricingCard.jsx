const PricingCard = ({
  title,
  price,
  symbol,
  features,
  recommended,
}) => {
  return (
    <div
      className={`
        relative
        overflow-visible
        rounded-3xl
        border
        p-8
        flex
        flex-col
        transition-all
        duration-300
        hover:-translate-y-2
        hover:shadow-[0_25px_60px_rgba(0,0,0,0.18)]

        ${
          recommended
            ? "bg-primary text-white border-primary"
            : "bg-white border-gray-200"
        }
      `}
    >
      {/* Most Popular Badge */}

      {recommended && (
        <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
          <span className="rounded-full bg-secondary px-5 py-2 text-sm font-bold text-dark shadow-lg">
            ⭐ Most Popular
          </span>
        </div>
      )}

      {/* Plan */}

      <h3 className="mb-6 text-3xl font-bold">
        {title}
      </h3>

      {/* Price */}

      <div className="mb-8">

        <span className="text-5xl font-black">
          {symbol}
          {price}
        </span>

        <span
          className={`ml-2 text-xl ${
            recommended
              ? "text-gray-200"
              : "text-gray-500"
          }`}
        >
          / month
        </span>

      </div>

      {/* Features */}

      <ul className="mb-10 space-y-5 flex-1">

        {features.map((item) => (

          <li
            key={item}
            className="flex items-center gap-3"
          >

            <span className="text-green-400 text-lg">
              ✓
            </span>

            <span>{item}</span>

          </li>

        ))}

      </ul>

      {/* Button */}

      <a href="#contact">

        <button
          className={`
            w-full
            rounded-xl
            py-4
            font-semibold
            transition-all
            duration-300
            hover:scale-105

            ${
              recommended
                ? "bg-secondary text-dark hover:shadow-xl"
                : "bg-primary text-white hover:bg-[#0d3f4b] hover:shadow-xl"
            }
          `}
        >
          Get Started
        </button>

      </a>
    </div>
  );
};

export default PricingCard;