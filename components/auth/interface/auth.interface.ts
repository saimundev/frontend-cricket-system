export interface SignupResponse {
  accessToken: string;
  subscriptionStatus: string;
  user: {
    id: string;
    email: string;
    name: string;
  };
}

export interface LoginResponse extends SignupResponse {}
