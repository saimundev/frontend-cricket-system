export const useSocialLogin = () => {
  const socialLogin = (provider: string) => {
    window.location.href = `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/${provider}-login`;
  };

  return { socialLogin };
};
