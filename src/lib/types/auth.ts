export interface LoginFormValues {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface RegisterFormValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface ForgotPasswordFormValues {
  email: string;
}

export interface ResetPasswordFormValues {
  password: string;
  confirmPassword: string;
}

export interface AuthenticatedUser {
  id: string;
  name: string;
  email: string;
}

export interface StoredAuthSession {
  user: AuthenticatedUser;
  rememberMe: boolean;
  loggedInAt: string;
}

export interface StoredRegisteredUser {
  id: string;
  name: string;
  email: string;
  signedUpAt: string;
}
