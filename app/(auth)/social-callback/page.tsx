'use client';

import { useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Cookies from 'js-cookie';
import SocialCallbackLoader from '@/components/auth/SocialCallbackLoader';

function SocialCallbackContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const accessToken = searchParams.get('token');
    console.log('accessToken ==========>', accessToken);
    if (accessToken) {
      Cookies.set('accessToken', accessToken, { expires: 7 });
      router.push('/dashboard');
    } else {
      router.push('/login');
    }
  }, [router, searchParams]);

  return <SocialCallbackLoader />;
}

export default function SocialCallbackPage() {
  return (
    <Suspense fallback={<SocialCallbackLoader />}>
      <SocialCallbackContent />
    </Suspense>
  );
}
