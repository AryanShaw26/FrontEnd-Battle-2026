import { useMemo, useState } from "react";
import PricingCard from "./PricingCard";
import { basePrices, currencyRates } from "./pricingData";

const plans = [
  {
    title: "Starter",
    features: [
      "5 AI Workflows",
      "Analytics Dashboard",
      "Email Support",
      "Basic Automation",
    ],
  },

  {
    title: "Pro",
    recommended: true,
    features: [
      "Unlimited Workflows",
      "Advanced AI",
      "Priority Support",
      "Custom Integrations",
    ],
  },

  {
    title: "Enterprise",
    features: [
      "Everything in Pro",
      "Dedicated Infrastructure",
      "SSO & Security",
      "24/7 Premium Support",
    ],
  },
];

export default function Pricing() {
  const [currency, setCurrency] = useState("INR");
  const [annual, setAnnual] = useState(false);

  const prices = useMemo(() => {
    const rate = currencyRates[currency];

    return Object.entries(basePrices).reduce((acc, [plan, price]) => {
      let value = price * rate.multiplier;

      if (annual) {
        value = value * 12 * 0.8;
      }

      acc[plan] = currency === "INR" ? Math.round(value) : value.toFixed(0);

      return acc;
    }, {});
  }, [currency, annual]);

  return (
    <section id="pricing" className="section py-28">
      {/* Heading */}

      <div className="text-center mb-14">
        <span className="rounded-full bg-mint px-5 py-2 font-semibold text-primary">
          PRICING
        </span>

        <h2 className="mt-6 text-5xl font-black">
          Flexible pricing for everyone
        </h2>

        <p className="mt-5 text-lg text-gray-600">
          Choose the plan that grows with your business.
        </p>
      </div>

      {/* Controls */}

      <div className="flex flex-wrap justify-center gap-6 mb-16">
        <select
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
          className="rounded-xl border px-5 py-3"
        >
          <option value="INR">INR ₹</option>
          <option value="USD">USD $</option>
          <option value="EUR">EUR €</option>
        </select>

        <button
          onClick={() => setAnnual(!annual)}
          className={`rounded-xl px-6 py-3 font-semibold transition ${
            annual ? "bg-primary text-white" : "bg-gray-200"
          }`}
        >
          {annual ? "Annual Billing (20% OFF)" : "Monthly Billing"}
        </button>
      </div>

      {/* Cards */}

      <div className="grid lg:grid-cols-3 gap-8 items-stretch pt-10">
        {plans.map((plan) => (
          <PricingCard
            key={plan.title}
            title={plan.title}
            symbol={currencyRates[currency].symbol}
            price={prices[plan.title]}
            features={plan.features}
            recommended={plan.recommended}
          />
        ))}
      </div>
    </section>
  );
}
