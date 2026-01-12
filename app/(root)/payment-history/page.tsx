'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { format } from 'date-fns';

// Mock data for payment history
const payments = [
  {
    id: 'INV-001',
    date: new Date('2024-01-15'),
    plan: 'Pro Plan',
    amount: 1000,
    status: 'Success',
    method: 'Stripe',
  },
  {
    id: 'INV-002',
    date: new Date('2024-02-15'),
    plan: 'Pro Plan',
    amount: 1000,
    status: 'Success',
    method: 'Bkash',
  },
  {
    id: 'INV-003',
    date: new Date('2024-03-15'),
    plan: 'Enterprise Plan',
    amount: 2000,
    status: 'Pending',
    method: 'SSL Commerz',
  },
  {
    id: 'INV-004',
    date: new Date('2023-12-10'),
    plan: 'Basic Plan',
    amount: 500,
    status: 'Failed',
    method: 'Stripe',
  },
];

export default function PaymentHistoryPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Payment History</h1>

      <Card>
        <CardHeader>
          <CardTitle>Billing History</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice ID</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Payment Method</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payments.map((payment) => (
                <TableRow key={payment.id}>
                  <TableCell className="font-medium">{payment.id}</TableCell>
                  <TableCell>{format(payment.date, 'MMM dd, yyyy')}</TableCell>
                  <TableCell>{payment.plan}</TableCell>
                  <TableCell>{payment.amount} TK</TableCell>
                  <TableCell>{payment.method}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        payment.status === 'Success'
                          ? 'default' // Using default for success-like (primary color)
                          : payment.status === 'Pending'
                            ? 'secondary'
                            : 'destructive'
                      }
                      className={
                        payment.status === 'Success'
                          ? 'bg-green-500 hover:bg-green-600' // Custom green for success
                          : ''
                      }
                    >
                      {payment.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
