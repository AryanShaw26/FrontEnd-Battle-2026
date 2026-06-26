import {
  Cpu,
  Globe,
  Sparkles,
  CreditCard,
} from "lucide-react";

const companies = [
  {
    name: "Microsoft",
    icon: Cpu,
  },
  {
    name: "Google",
    icon: Globe,
  },
  {
    name: "OpenAI",
    icon: Sparkles,
  },
  {
    name: "Stripe",
    icon: CreditCard,
  },
];

const HeroContent = () => {
  return (
    <div className="space-y-12">
      {/* Badge */}

      <div className="inline-flex items-center gap-3 rounded-full border border-primary/20 bg-mint px-5 py-3 shadow-sm">
        <span className="h-3 w-3 rounded-full bg-green-500 animate-pulse"></span>

        <span className="text-sm font-semibold text-primary">
          🚀 Trusted by 50,000+ teams worldwide
        </span>
      </div>

      {/* Heading */}

      <div className="space-y-6">
        <h1 className="text-5xl md:text-6xl xl:text-7xl font-black leading-[1.05] text-dark">
          Build
          <br />
          <span className="text-primary font-heading">AI Powered</span>
          <br />
          Automation
        </h1>

        <p className="max-w-xl text-xl leading-9 text-gray-600">
          Empower your business with intelligent workflows, predictive
          analytics, and enterprise-grade automation designed for modern
          AI-first organizations.
        </p>
      </div>

      {/* CTA Buttons */}

      <div className="flex flex-wrap gap-5">
        <a href="#pricing">
          <button
            className="
      rounded-xl
      bg-primary
      px-8
      py-4
      font-semibold
      text-white
      shadow-lg
      shadow-primary/30
      transition-all
      duration-300
      hover:-translate-y-1
      hover:scale-105
      hover:shadow-2xl
      hover:bg-[#0d3f4b]
      active:scale-95
      "
          >
            Get Started →
          </button>
        </a>

        <a href="#contact">
          <button
            className="
      rounded-xl
      border-2
      border-primary
      px-8
      py-4
      font-semibold
      text-primary
      transition-all
      duration-300
      hover:bg-primary
      hover:text-white
      hover:-translate-y-1
      hover:scale-105
      active:scale-95
      "
          >
            Book Demo
          </button>
        </a>
      </div>

      {/* Stats */}

      <div className="grid grid-cols-3 gap-4 pt-6">
        {[
          {
            value: "50K+",
            label: "Companies",
          },
          {
            value: "99.2%",
            label: "Accuracy",
          },
          {
            value: "12M+",
            label: "Tasks Automated",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="
        group
        rounded-2xl
        border
        border-gray-200
        bg-white/80
        backdrop-blur-xl
        p-5
        text-center
        shadow-md
        transition-all
        duration-300
        hover:-translate-y-2
        hover:scale-105
        hover:border-primary/30
        hover:shadow-xl
      "
          >
            <h2 className="text-3xl font-black text-primary transition-all duration-300 group-hover:scale-110">
              {item.value}
            </h2>

            <p className="mt-2 text-sm font-medium text-gray-500">
              {item.label}
            </p>
          </div>
        ))}
      </div>

      {/* Trusted Companies */}

      <div className="space-y-6 pt-6">
        <div className="flex items-center gap-4">
          <div className="h-px w-12 bg-gray-300"></div>

          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gray-500">
            Trusted by Industry Leaders
          </p>

          <div className="h-px w-12 bg-gray-300"></div>
        </div>

        <div className="flex flex-wrap gap-4">
          {companies.map((company) => {
            const Icon = company.icon;

            return (
              <div
                key={company.name}
                className="
            group
            flex
            items-center
            gap-3
            rounded-2xl
            border
            border-gray-200
            bg-white/80
            backdrop-blur-xl
            px-6
            py-4
            shadow-md
            transition-all
            duration-300
            hover:-translate-y-2
            hover:scale-105
            hover:border-primary/30
            hover:shadow-xl
          "
              >
                <div className="rounded-xl bg-mint p-3 text-primary transition-all duration-300 group-hover:rotate-12 group-hover:scale-110">
                  <Icon size={22} strokeWidth={2.2} />
                </div>

                <span className="font-semibold text-dark">{company.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default HeroContent;
