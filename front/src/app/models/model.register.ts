export type RegisterData = {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  birthYear: string;
  acceptTerms: boolean;
};

export type SentUser = Omit<RegisterData, 'password' | 'confirmPassword'>;
