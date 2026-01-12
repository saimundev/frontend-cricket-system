'use client';

import { Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { SubscriptionModalContent } from '@/components/subscription/SubscriptionModalContent';
import { cn } from '@/lib/utils';
import { pricingPlans } from '@/constant/pricing';
import usePricing from '@/components/subscription/hooks/usePricing';
import CustomModal from '@/components/common/modal/CustomModal';

export default function PricingPage() {
  const {
    createSubscription,
    isPending,
    selectedPlan,
    isModalOpen,
    setIsModalOpen,
    handleSelectPlan,
    isCurrentPlan,
    getButtonText,
    getButtonVariant,
  } = usePricing();

  const handleSubscribe = (selectedMethod: string) => {
    createSubscription({
      planName: 'PRO',
      price: selectedPlan?.price,
    });
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight lg:text-5xl">
          Choose Your Plan
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Select the perfect package for your tournament management needs.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
        {pricingPlans.map((plan) => (
          <Card
            key={plan.name}
            className={cn(
              'flex flex-col',
              plan.isPopular &&
                'border-primary shadow-lg scale-105 relative z-10',
            )}
          >
            {plan.isPopular && (
              <div className="absolute -top-4 left-0 right-0 flex justify-center">
                <span className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                  MOST POPULAR
                </span>
              </div>
            )}
            <CardHeader>
              <CardTitle className="text-2xl">{plan.name}</CardTitle>
              <CardDescription>{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="text-3xl font-bold mb-6">
                {plan.price}
                <span className="text-lg font-normal text-muted-foreground">
                  {plan.duration}
                </span>
              </div>
              <ul className="space-y-2">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <Check className="mr-2 h-4 w-4 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button
                className="w-full"
                variant={getButtonVariant(plan)}
                onClick={() => handleSelectPlan(plan.name, plan.price)}
                disabled={isCurrentPlan(plan.name)}
              >
                {getButtonText(plan.name)}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <CustomModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <SubscriptionModalContent
          planName={selectedPlan?.planName || ''}
          handleSubscribe={handleSubscribe}
          onCancel={() => setIsModalOpen(false)}
          isPending={isPending}
        />
      </CustomModal>
    </div>
  );
}
