const basePrices = {
  Starter: 999,
  Pro: 2499,
  Enterprise: 5999,
};

const currencyRates = {
  INR: {
    symbol: "₹",
    multiplier: 1,
  },

  USD: {
    symbol: "$",
    multiplier: 0.012,
  },

  EUR: {
    symbol: "€",
    multiplier: 0.011,
  },
};

export { basePrices, currencyRates };