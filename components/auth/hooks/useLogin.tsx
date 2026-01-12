import { useAppMutation } from '@/hooks/useAppMutation';
import { LoginSchema } from '@/schema/auth';
import { LoginResponse } from '@/components/auth/interface/auth.interface';

export const useLogin = () => {
  const { mutate, isPending, isSuccess, data } = useAppMutation<
    LoginResponse,
    Error,
    LoginSchema
  >({
    url: '/auth/login',
    method: 'post',
  });

  return {
    login: mutate,
    isLoading: isPending,
    isSuccess,
    data,
  };
};
