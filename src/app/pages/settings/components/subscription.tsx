import React from "react";
import styles from "../settings.module.scss";
import { graphLight, tickIcon } from "@/constants/SVG";
import logo from "@/assets/images/app/pro-logo.svg";
import { useAuth } from "@/contexts/AuthContext";
import { useSubscriptions } from "@/hooks/useSubscriptions";
import { SubscriptionTier, BillingCycle } from "@/types";

const Subscription = () => {
  const { user } = useAuth();
  const { subscription, pricing, loading, createCheckoutSession } =
    useSubscriptions();
  const [isLoading, setIsLoading] = React.useState(false);

  if (loading) {
    return <div>Loading subscription information...</div>;
  }

  const currentTier = user?.subscriptionTier || "free";
  const isPro = currentTier !== "free";

  const handleUpgrade = async () => {
    try {
      setIsLoading(true);
      const session = await createCheckoutSession(
        SubscriptionTier.TIER1,
        BillingCycle.MONTHLY
      );

      if (session.url) {
        window.location.href = session.url;
      }
    } catch (error) {
      console.error("Failed to create checkout session:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const getCurrentPlanName = () => {
    switch (currentTier) {
      case "tier1":
        return "Pro Explorer";
      case "tier2":
        return "Premium Explorer";
      default:
        return "Free";
    }
  };

  const getCurrentPlanPrice = () => {
    if (!pricing) return "$0 USD / month";

    switch (currentTier) {
      case "tier1":
        return `$${pricing.tiers.tier1.monthly.price} USD / month`;
      case "tier2":
        return `$${pricing.tiers.tier2.monthly.price} USD / month`;
      default:
        return "$0 USD / month";
    }
  };

  const getUpgradePrice = () => {
    if (!pricing) return "$4.99";
    return `$${pricing.tiers.tier1.monthly.price}`;
  };

  return (
    <>
      <div className={styles["subs"]}>
        <div className={styles["subs__title"]}>
          <h4>Subscription</h4>
          <p>
            Manage your Mil Mexicos Pro subscription and billing information
          </p>
        </div>
        <div className={styles["subsPlan"]}>
          <div className={styles["subsPlan__text"]}>
            <h4>{getCurrentPlanName()}</h4>
            <p>{getCurrentPlanPrice()}</p>
          </div>
          <div className={styles["subsPlan__tag"]}>
            {isPro ? "Active Plan" : "Current Plan"}
          </div>
        </div>

        {!isPro && (
          <div className={styles["subsMain"]}>
            <div className={styles["subsContent"]}>
              <div className={styles["subsContent__inner"]}>
                <div className={styles["subsContent__icon"]}>
                  <img src={logo} alt="logo" />
                </div>
                <div className={styles["subsContent__title"]}>
                  <h3>
                    Go <b>Pro Explorer</b>
                  </h3>
                </div>
                <div className={styles["subsContent__price"]}>
                  <h3>
                    {getUpgradePrice()} <span>/month</span>
                  </h3>{" "}
                  {graphLight}
                </div>
                <ul>
                  <li>
                    {tickIcon}
                    <p>Everything in Explorer</p>
                  </li>
                  <li>
                    {tickIcon}
                    <p>Home Community feed access</p>
                  </li>
                  <li>
                    {tickIcon}
                    <p>Advanced analytics & stats</p>
                  </li>
                  <li>
                    {tickIcon}
                    <p>Premium exclusive challenges</p>
                  </li>
                </ul>
                <div className={styles["subsContent__foot"]}>
                  <button
                    type="button"
                    onClick={handleUpgrade}
                    disabled={isLoading}
                  >
                    <span>
                      {isLoading ? "Processing..." : "Become a member"}
                    </span>
                  </button>
                  <p>Applicable taxes will be added at checkout</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {isPro && subscription && (
          <div className={styles["subsMain"]}>
            <div className={styles["subsContent"]}>
              <div className={styles["subsContent__inner"]}>
                <div className={styles["subsContent__icon"]}>
                  <img src={logo} alt="logo" />
                </div>
                <div className={styles["subsContent__title"]}>
                  <h3>
                    <b>{getCurrentPlanName()}</b> Active
                  </h3>
                </div>
                <div className={styles["subsContent__price"]}>
                  <h3>{getCurrentPlanPrice()}</h3>
                </div>
                <ul>
                  <li>
                    {tickIcon}
                    <p>Full access to all features</p>
                  </li>
                  <li>
                    {tickIcon}
                    <p>Home Community feed access</p>
                  </li>
                  <li>
                    {tickIcon}
                    <p>Advanced analytics & stats</p>
                  </li>
                  <li>
                    {tickIcon}
                    <p>Premium exclusive challenges</p>
                  </li>
                </ul>
                <div className={styles["subsContent__foot"]}>
                  <p>
                    Your subscription is active and will renew automatically
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Subscription;
