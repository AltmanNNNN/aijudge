export const analyticsEvents = {
  signUpCompleted: 'auth_signup_completed',
  loginCompleted: 'auth_login_completed',
  checkoutStarted: 'billing_checkout_started',
  portalOpened: 'billing_portal_opened',
  subscriptionSynced: 'billing_subscription_synced',
  featureSubmitted: 'core_feature_generation_started',
  featureCompleted: 'core_feature_generation_completed',
} as const;
