export const SUBSCRIPTION_PLANS = {
  MONTHLY: {
    name: 'Monthly Plan',
    price: 29.99,
    interval: 'month',
    stripePriceId: process.env.STRIPE_MONTHLY_PRICE_ID!,
  },
  YEARLY: {
    name: 'Yearly Plan',
    price: 299.99,
    interval: 'year',
    stripePriceId: process.env.STRIPE_YEARLY_PRICE_ID!,
  },
} as const
