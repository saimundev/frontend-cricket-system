import { useAppMutation } from '@/hooks/useAppMutation';
import { SignupSchema } from '@/schema/auth';
import { SignupResponse } from '@/components/auth/interface/auth.interface';

export const useSignup = () => {
  const { mutate, isPending, isSuccess, data } = useAppMutation<
    SignupResponse,
    Error,
    SignupSchema
  >({
    url: '/user/signup',
    method: 'post',
  });

  return {
    signup: mutate,
    isLoading: isPending,
    isSuccess,
    data,
  };
};
