import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import { toast } from 'sonner';

export const useLogout = () => {
  const router = useRouter();

  const logout = () => {
    Cookies.remove('accessToken');
    toast.success('Logged out successfully');
    router.push('/login');
  };

  return { logout };
};
