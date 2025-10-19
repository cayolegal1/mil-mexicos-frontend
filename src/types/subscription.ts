// Subscription related types
export enum SubscriptionTier {
  FREE = 'free',
  TIER1 = 'tier1',
  TIER2 = 'tier2',
}

export enum BillingCycle {
  MONTHLY = 'monthly',
  YEARLY = 'yearly',
}

export interface Subscription {
  id: number;
  userId: number;
  stripeSubscriptionId: string;
  stripeCustomerId: string;
  tier: SubscriptionTier;
  billingCycle: BillingCycle;
  status: string;
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
  trialStart?: Date;
  trialEnd?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateSubscriptionDto {
  tier: SubscriptionTier;
  billingCycle: BillingCycle;
  priceId: string;
  customerId: string;
}

export interface CheckoutSession {
  sessionId: string;
  url: string;
}

export interface PricingInfo {
  tiers: {
    free: {
      name: string;
      price: number;
      features: string[];
    };
    tier1: {
      name: string;
      monthly: { price: number; priceId: string };
      yearly: { price: number; priceId: string; savings: string };
      features: string[];
    };
    tier2: {
      name: string;
      monthly: { price: number; priceId: string };
      yearly: { price: number; priceId: string; savings: string };
      features: string[];
    };
  };
}



