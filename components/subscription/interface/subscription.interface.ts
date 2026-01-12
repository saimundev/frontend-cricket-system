export interface PricingPlan {
  name: string;
  description: string;
  price: number;
  duration: string;
  features: string[];
  isPopular?: boolean;
}

export interface CreateSubscriptionPayload {
  planName: string;
  price: number;
}

export interface CreateSubscriptionResponse {}
