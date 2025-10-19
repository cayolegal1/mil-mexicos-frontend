import React, { useState } from 'react';
import { useSubscriptions } from '../../hooks/useSubscriptions';
import { SubscriptionTier, BillingCycle } from '../../types';
import styles from './subscription-plans.module.scss';

interface SubscriptionPlansProps {
  onSelectPlan?: (tier: SubscriptionTier, billingCycle: BillingCycle) => void;
}

export const SubscriptionPlans: React.FC<SubscriptionPlansProps> = ({ onSelectPlan }) => {
  const { pricing, loading, createCheckoutSession } = useSubscriptions();
  const [selectedBillingCycle, setSelectedBillingCycle] = useState<BillingCycle>(BillingCycle.MONTHLY);
  const [isLoading, setIsLoading] = useState(false);

  const handleSelectPlan = async (tier: SubscriptionTier) => {
    if (tier === SubscriptionTier.FREE) {
      // Free plan doesn't need checkout
      return;
    }

    try {
      setIsLoading(true);
      const session = await createCheckoutSession(tier, selectedBillingCycle);
      
      if (session.url) {
        // Redirect to Stripe checkout
        window.location.href = session.url;
      }
    } catch (error) {
      console.error('Failed to create checkout session:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (loading || !pricing) {
    return (
      <div className={styles.loading}>
        <div>Loading pricing plans...</div>
      </div>
    );
  }

  const { tiers } = pricing;

  return (
    <div className={styles.subscriptionPlans}>
      <div className={styles.header}>
        <h2>Choose Your Plan</h2>
        <p>Unlock premium features and explore Mexico like never before</p>
        
        <div className={styles.billingToggle}>
          <button
            className={`${styles.toggle} ${selectedBillingCycle === BillingCycle.MONTHLY ? styles.active : ''}`}
            onClick={() => setSelectedBillingCycle(BillingCycle.MONTHLY)}
          >
            Monthly
          </button>
          <button
            className={`${styles.toggle} ${selectedBillingCycle === BillingCycle.YEARLY ? styles.active : ''}`}
            onClick={() => setSelectedBillingCycle(BillingCycle.YEARLY)}
          >
            Yearly
            <span className={styles.savings}>Save 17%</span>
          </button>
        </div>
      </div>

      <div className={styles.plans}>
        {/* Free Plan */}
        <div className={styles.plan}>
          <div className={styles.planHeader}>
            <h3>{tiers.free.name}</h3>
            <div className={styles.price}>
              <span className={styles.amount}>${tiers.free.price}</span>
              <span className={styles.period}>/month</span>
            </div>
          </div>
          <ul className={styles.features}>
            {tiers.free.features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
          <button className={styles.planButton} disabled>
            Current Plan
          </button>
        </div>

        {/* Tier 1 Plan */}
        <div className={`${styles.plan} ${styles.popular}`}>
          <div className={styles.popularBadge}>Most Popular</div>
          <div className={styles.planHeader}>
            <h3>{tiers.tier1.name}</h3>
            <div className={styles.price}>
              <span className={styles.amount}>
                ${selectedBillingCycle === BillingCycle.MONTHLY 
                  ? tiers.tier1.monthly.price 
                  : tiers.tier1.yearly.price}
              </span>
              <span className={styles.period}>
                /{selectedBillingCycle === BillingCycle.MONTHLY ? 'month' : 'year'}
              </span>
            </div>
            {selectedBillingCycle === BillingCycle.YEARLY && (
              <div className={styles.savingsText}>
                Save {tiers.tier1.yearly.savings}
              </div>
            )}
          </div>
          <ul className={styles.features}>
            {tiers.tier1.features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
          <button 
            className={styles.planButton}
            onClick={() => handleSelectPlan(SubscriptionTier.TIER1)}
            disabled={isLoading}
          >
            {isLoading ? 'Loading...' : 'Start Free Trial'}
          </button>
        </div>

        {/* Tier 2 Plan */}
        <div className={styles.plan}>
          <div className={styles.planHeader}>
            <h3>{tiers.tier2.name}</h3>
            <div className={styles.price}>
              <span className={styles.amount}>
                ${selectedBillingCycle === BillingCycle.MONTHLY 
                  ? tiers.tier2.monthly.price 
                  : tiers.tier2.yearly.price}
              </span>
              <span className={styles.period}>
                /{selectedBillingCycle === BillingCycle.MONTHLY ? 'month' : 'year'}
              </span>
            </div>
            {selectedBillingCycle === BillingCycle.YEARLY && (
              <div className={styles.savingsText}>
                Save {tiers.tier2.yearly.savings}
              </div>
            )}
          </div>
          <ul className={styles.features}>
            {tiers.tier2.features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
          <button 
            className={styles.planButton}
            onClick={() => handleSelectPlan(SubscriptionTier.TIER2)}
            disabled={isLoading}
          >
            {isLoading ? 'Loading...' : 'Get Started'}
          </button>
        </div>
      </div>

      <div className={styles.footer}>
        <p>All plans include 7-day free trial for Tier 1</p>
        <p>Cancel anytime. No hidden fees.</p>
      </div>
    </div>
  );
};

export default SubscriptionPlans;




