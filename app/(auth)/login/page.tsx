'use client';

import { useState } from 'react';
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
import { Chrome, Facebook, Loader2 } from 'lucide-react';
import GenericInputField from '@/components/common/generic-form/GenericInputField';
import GenericPasswordField from '@/components/common/generic-form/GenericPasswordField';
import { loginSchema, type LoginSchema } from '@/schema/auth';
import Cookies from 'js-cookie';
import { useSocialLogin } from '@/components/auth/hooks/useSocialLogin';

import { useLogin } from '@/components/auth/hooks/useLogin';

export default function LoginPage() {
  const router = useRouter();
  const { socialLogin } = useSocialLogin();
  const { login, isLoading } = useLogin();

  const form = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  async function onSubmit(data: LoginSchema) {
    login(data, {
      onSuccess: (user) => {
        console.log('user', user);
        Cookies.set('accessToken', user?.data?.accessToken, { expires: 7 });
        Cookies.set('subStatus', user?.data?.subscriptionStatus, {
          expires: 7,
        });
        router.push('/');
      },
    });
  }

  return (
    <Card className="w-full">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold">Sign in</CardTitle>
        <CardDescription>
          Enter your email and password to sign in to your account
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
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">
              Or continue with
            </span>
          </div>
        </div>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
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
            placeholder="Enter your password"
            required
          />
          <Button className="w-full" type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Sign In
          </Button>
        </form>
      </CardContent>
      <CardFooter className="flex flex-col gap-2">
        <div className="text-sm text-muted-foreground text-center">
          <Link
            href="/forgot-password"
            className="hover:text-primary underline underline-offset-4"
          >
            Forgot your password?
          </Link>
        </div>
        <div className="text-sm text-muted-foreground text-center">
          Don&apos;t have an account?{' '}
          <Link
            href="/signup"
            className="hover:text-primary underline underline-offset-4"
          >
            Sign up
          </Link>
        </div>
      </CardFooter>
    </Card>
  );
}
