import { billingPeriods, plans } from '@/config/plans';

export const BILLING_PERIODS = billingPeriods;
export type TBILLING_PLAN = (typeof plans)[number];
export const BILLING_PLANS = plans;
