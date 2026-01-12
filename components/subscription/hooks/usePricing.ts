import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  CreateSubscriptionPayload,
  CreateSubscriptionResponse,
  PricingPlan,
} from '../interface/subscription.interface';
import { useAppMutation } from '@/hooks/useAppMutation';

const usePricing = () => {
  const {
    mutate: createSubscription,
    isPending,
    isSuccess,
    isError,
  } = useAppMutation<
    CreateSubscriptionPayload,
    Error,
    CreateSubscriptionResponse
  >({
    url: 'subscription/create',
    method: 'post',
  });
  const router = useRouter();
  const [selectedPlan, setSelectedPlan] =
    useState<CreateSubscriptionPayload | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const currentPlan = 'Pro';

  const handleSelectPlan = (plan: string, price: number) => {
    setSelectedPlan({ planName: plan, price: price });
    setIsModalOpen(true);
  };

  const handlePaymentSuccess = () => {
    setIsModalOpen(false);
    router.push('/');
  };

  const isCurrentPlan = (planName: string) => planName === currentPlan;

  const getButtonText = (planName: string) => {
    if (isCurrentPlan(planName)) return 'Current Plan';
    if (planName === 'Free Trial') return 'Start Free Trial';
    return 'Subscribe Now';
  };

  const getButtonVariant = (plan: PricingPlan) => {
    if (isCurrentPlan(plan.name)) return 'secondary';
    if (plan.isPopular) return 'default';
    return 'outline';
  };

  return {
    createSubscription,
    isPending,
    isSuccess,
    isError,
    selectedPlan,
    isModalOpen,
    setIsModalOpen,
    handleSelectPlan,
    handlePaymentSuccess,
    isCurrentPlan,
    getButtonText,
    getButtonVariant,
  };
};

export default usePricing;
