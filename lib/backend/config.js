export const CONFIG = {
  EXPECTED_USES: 100,
  FOOD_PRICE: 60,
  HOURLY_RATE: 45,
  MEALS_PER_DAY: 3,

  REGRET_WEIGHTS: { motivation: 0.6, budget: 0.4 },

  REGRET_FLOOR: [
    { above: 1000, min: 100 },
    { above: 400, min: 85 },
    { above: 200, min: 71 },
    { above: 100, min: 26 },
  ],

  BUY_MAX: 25,
  WAIT_MAX: 70,

  ABSURDITY: {
    SCALE: 10_000_000,
    UTILIZATION_CAP: 200,
    PRICE_LOG_DIVISOR: 6,
    UTILIZATION_WEIGHT: 0.5,
    PRICE_WEIGHT: 0.5,
  },

  ROAST: {
    MAX_LENGTH: 150,
    GEMINI_MODEL: "gemini-flash-lite-latest",
    GEMINI_TIMEOUT_MS: 8000,
    GEMINI_MAX_OUTPUT_TOKENS: 1024,
  },

  MAX_NAME_LENGTH: 100,
  MAX_NUMBER: 1_000_000_000,
};
