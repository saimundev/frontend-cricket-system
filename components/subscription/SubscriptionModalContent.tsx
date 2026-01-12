'use client';

import { useState } from 'react';
import { DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { CreditCard, Wallet } from 'lucide-react';

interface SubscriptionModalContentProps {
  planName: string;
  handleSubscribe: (selectedMethod: string) => void;
  onCancel: () => void;
  isPending:boolean
}

export function SubscriptionModalContent({
  planName,
  handleSubscribe,
  onCancel,
  isPending,
}: SubscriptionModalContentProps) {
  const [selectedMethod, setSelectedMethod] = useState<string>('stripe');
  return (
    <>
      <DialogTitle>Complete Payment</DialogTitle>
      <DialogDescription>
        Choose a payment method to subscribe to the <strong>{planName}</strong>{' '}
        plan.
      </DialogDescription>

      <div className="grid gap-4 py-4">
        <RadioGroup
          defaultValue="stripe"
          value={selectedMethod}
          onValueChange={setSelectedMethod}
          className="grid gap-4"
        >
          <div>
            <RadioGroupItem
              value="stripe"
              id="stripe"
              className="peer sr-only"
            />
            <Label
              htmlFor="stripe"
              className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
            >
              <CreditCard className="mb-3 h-6 w-6" />
              Stripe
            </Label>
          </div>
          <div>
            <RadioGroupItem
              value="sslcommerz"
              id="sslcommerz"
              className="peer sr-only"
            />
            <Label
              htmlFor="sslcommerz"
              className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
            >
              <CreditCard className="mb-3 h-6 w-6" />
              SSL Commerz
            </Label>
          </div>
          <div>
            <RadioGroupItem value="bkash" id="bkash" className="peer sr-only" />
            <Label
              htmlFor="bkash"
              className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
            >
              <Wallet className="mb-3 h-6 w-6" />
              Bkash
            </Label>
          </div>
        </RadioGroup>
      </div>
      <div className="flex justify-between gap-2">
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button
          onClick={() => handleSubscribe(selectedMethod)}
          disabled={isPending}
        >
          {isPending ? (
            <>
              <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
              Processing...
            </>
          ) : (
            'Pay Now'
          )}
        </Button>
      </div>
    </>
  );
}
