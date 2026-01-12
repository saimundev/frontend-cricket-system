import { PricingPlan } from '@/components/subscription/interface/subscription.interface';

export const pricingPlans: PricingPlan[] = [
  {
    name: 'Free Trial',
    description: 'Try before you buy',
    price: 0,
    duration: '/7 days',
    features: ['Full Access', 'No Credit Card Required', '7 Days Validity'],
  },
  {
    name: 'Basic',
    description: 'For small local tournaments',
    price: 500,
    duration: '/mo',
    features: ['1 Tournament', 'Up to 8 Teams', 'Basic Stats'],
  },
  {
    name: 'Pro',
    description: 'For serious organizers',
    price: 1000,
    duration: '/mo',
    features: [
      'Unlimited Tournaments',
      'Unlimited Teams',
      'Advanced Stats & Analytics',
      'Live Scoring',
    ],
    isPopular: true,
  },
  {
    name: 'Enterprise',
    description: 'For large leagues & associations',
    price: 2000,
    duration: '/mo',
    features: [
      'Everything in Pro',
      'Custom Branding',
      'API Access',
      'Priority Support',
    ],
  },
];
