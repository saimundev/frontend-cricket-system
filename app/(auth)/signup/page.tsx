'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Chrome, Facebook, Loader2 } from 'lucide-react';
import GenericInputField from '@/components/common/generic-form/GenericInputField';
import GenericPasswordField from '@/components/common/generic-form/GenericPasswordField';
import { signupSchema, type SignupSchema } from '@/schema/auth';
import Cookies from 'js-cookie';
import { useSignup } from '@/components/auth/hooks/useSignup';
import { useSocialLogin } from '@/components/auth/hooks/useSocialLogin';

export default function SignupPage() {
  const router = useRouter();
  const { signup, isLoading } = useSignup();
  const { socialLogin } = useSocialLogin();

  const form = useForm<SignupSchema>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  async function onSubmit(data: SignupSchema) {
    signup(data, {
      onSuccess: (user) => {
        Cookies.set('accessToken', user?.data?.accessToken, { expires: 7 });
        Cookies.set('subStatus', user?.data?.subscriptionStatus, {
          expires: 7,
        });
        router.push('/pricing');
      },
    });
  }

  return (
    <Card className="w-full">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold">Create an account</CardTitle>
        <CardDescription>
          Enter your email below to create your account
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="grid grid-cols-2 gap-6">
          <Button
            variant="outline"
            onClick={() => socialLogin('google')}
            className="hover:text-white"
          >
            <Chrome className="mr-2 h-4 w-4" />
            Google
          </Button>
          <Button
            variant="outline"
            onClick={() => socialLogin('facebook')}
            className="hover:text-white"
          >
            <Facebook className="mr-2 h-4 w-4" />
            Facebook
          </Button>
        </div>
        <div className="relative">
          <Separator className="absolute inset-0 flex items-center">
            <span className="bg-background px-2 text-muted-foreground">
              Or continue with
            </span>
          </Separator>
        </div>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <GenericInputField
            name="name"
            control={form.control}
            label="Name"
            placeholder="John Doe"
            required
          />
          <GenericInputField
            name="email"
            control={form.control}
            label="Email"
            placeholder="m@example.com"
            type="email"
            required
          />
          <GenericPasswordField
            name="password"
            control={form.control}
            label="Password"
            placeholder="Create a password"
            required
          />
          <GenericPasswordField
            name="confirmPassword"
            control={form.control}
            label="Confirm Password"
            placeholder="Confirm your password"
            required
          />
          <Button className="w-full" type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Create Account
          </Button>
        </form>
      </CardContent>
      <CardFooter>
        <div className="text-sm text-muted-foreground text-center w-full">
          Already have an account?{' '}
          <Link
            href="/login"
            className="hover:text-primary underline underline-offset-4"
          >
            Sign in
          </Link>
        </div>
      </CardFooter>
    </Card>
  );
}
