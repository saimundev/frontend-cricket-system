'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, CreditCard, Calendar, Zap } from 'lucide-react';
import Link from 'next/link';

export default function SubscriptionPage() {
  // Mock current subscription data
  const subscription = {
    plan: 'Pro Plan',
    status: 'Active',
    price: '1000 TK',
    billingCycle: 'Monthly',
    nextBillingDate: '2024-12-28',
    features: [
      'Unlimited Tournaments',
      'Unlimited Teams',
      'Advanced Stats & Analytics',
      'Live Scoring',
    ],
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">
        Subscription Management
      </h1>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Current Plan Details */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Current Plan</CardTitle>
              <Badge
                variant="default"
                className="bg-green-500 hover:bg-green-600"
              >
                {subscription.status}
              </Badge>
            </div>
            <CardDescription>
              You are currently subscribed to the{' '}
              <strong>{subscription.plan}</strong>.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border p-4">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                  <Zap className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">{subscription.plan}</p>
                  <p className="text-sm text-muted-foreground">
                    {subscription.price} / {subscription.billingCycle}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium">Plan Features:</p>
              <ul className="grid gap-2 sm:grid-cols-2">
                {subscription.features.map((feature, index) => (
                  <li
                    key={index}
                    className="flex items-center text-sm text-muted-foreground"
                  >
                    <Check className="mr-2 h-4 w-4 text-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-2 sm:flex-row">
            <Button asChild className="w-full sm:w-auto">
              <Link href="/pricing">Upgrade / Change Plan</Link>
            </Button>
            <Button
              variant="outline"
              className="w-full sm:w-auto text-destructive hover:text-destructive"
            >
              Cancel Subscription
            </Button>
          </CardFooter>
        </Card>

        {/* Billing Information */}
        <Card>
          <CardHeader>
            <CardTitle>Billing Information</CardTitle>
            <CardDescription>Your next payment details.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4 rounded-lg border p-4">
              <Calendar className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Next Billing Date</p>
                <p className="text-sm text-muted-foreground">
                  {subscription.nextBillingDate}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-lg border p-4">
              <CreditCard className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Payment Method</p>
                <p className="text-sm text-muted-foreground">
                  Visa ending in 4242
                </p>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="outline" asChild>
              <Link href="/payment-history">View Payment History</Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
