const FeatureCard = ({ feature, active, onHover }) => {
  const Icon = feature.icon;

  return (
    <div
      onMouseEnter={() => onHover(feature.id)}
      className={`
        group
        relative
        overflow-hidden
        rounded-3xl
        border
        p-7
        transition-all
        duration-300
        cursor-pointer

        ${
          active
            ? "bg-primary text-white border-primary shadow-2xl scale-[1.02]"
            : "bg-white/70 backdrop-blur-xl border-gray-200 hover:border-primary/40 hover:shadow-xl hover:-translate-y-2"
        }
      `}
    >
      {/* Background Glow */}
      <div
        className="
          absolute
          -right-12
          -top-12
          h-36
          w-36
          rounded-full
          bg-secondary/20
          blur-3xl
          opacity-0
          transition
          duration-500
          group-hover:opacity-100
        "
      />

      {/* Icon */}

      <div
        className={`
          mb-6
          flex
          h-14
          w-14
          items-center
          justify-center
          rounded-2xl

          ${
            active
              ? "bg-white text-primary"
              : "bg-mint text-primary"
          }
        `}
      >
        <Icon size={30} strokeWidth={2.2} />
      </div>

      {/* Title */}

      <h3 className="mb-4 text-2xl font-bold">
        {feature.title}
      </h3>

      {/* Description */}

      <p
        className={`
          leading-7

          ${
            active
              ? "text-gray-100"
              : "text-gray-600"
          }
        `}
      >
        {feature.description}
      </p>

      {/* Footer */}

      <div className="mt-8 flex items-center justify-between">

        <span
          className={`
            text-sm
            font-semibold

            ${
              active
                ? "text-secondary"
                : "text-primary"
            }
          `}
        >
          Learn More
        </span>

        <div
          className={`
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-full
            transition-all
            duration-300

            ${
              active
                ? "bg-white text-primary"
                : "bg-primary text-white group-hover:rotate-45 group-hover:scale-110"
            }
          `}
        >
          →
        </div>

      </div>
    </div>
  );
};

export default FeatureCard;