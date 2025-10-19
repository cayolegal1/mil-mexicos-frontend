import { useState, useEffect } from 'react';
import { apiService } from '../services/api';
import { Subscription, SubscriptionTier, BillingCycle, CheckoutSession, PricingInfo } from '../types';

export const useSubscriptions = () => {
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [pricing, setPricing] = useState<PricingInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCurrentSubscription = async () => {
    try {
      setLoading(true);
      setError(null);
      const currentSubscription = await apiService.getCurrentSubscription();
      setSubscription(currentSubscription);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch subscription');
      setSubscription(null);
    } finally {
      setLoading(false);
    }
  };

  const fetchPricing = async () => {
    try {
      const pricingInfo = await apiService.getPricing();
      setPricing(pricingInfo);
    } catch (err: any) {
      console.error('Failed to fetch pricing:', err);
    }
  };

  const createCheckoutSession = async (tier: SubscriptionTier, billingCycle: BillingCycle): Promise<CheckoutSession> => {
    try {
      const session = await apiService.createCheckoutSession(tier, billingCycle);
      return session;
    } catch (err: any) {
      setError(err.message || 'Failed to create checkout session');
      throw err;
    }
  };

  const cancelSubscription = async () => {
    try {
      await apiService.cancelSubscription();
      await fetchCurrentSubscription(); // Refresh subscription data
    } catch (err: any) {
      setError(err.message || 'Failed to cancel subscription');
      throw err;
    }
  };

  useEffect(() => {
    fetchCurrentSubscription();
    fetchPricing();
  }, []);

  return {
    subscription,
    pricing,
    loading,
    error,
    createCheckoutSession,
    cancelSubscription,
    refetch: fetchCurrentSubscription,
  };
};



