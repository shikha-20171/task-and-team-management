import type {
  AuthenticatedUser,
  ForgotPasswordFormValues,
  LoginFormValues,
  RegisterFormValues,
  ResetPasswordFormValues,
} from '@/lib/types/auth';

interface AuthApiResponse {
  message: string;
  user?: AuthenticatedUser;
  resetPath?: string;
}

async function parseResponse(response: Response): Promise<AuthApiResponse> {
  const rawBody = await response.text();
  let payload: Partial<AuthApiResponse> = {};

  if (rawBody) {
    try {
      payload = JSON.parse(rawBody) as Partial<AuthApiResponse>;
    } catch {
      throw new Error('The server returned an invalid response. Please try again.');
    }
  }

  if (!response.ok) {
    throw new Error(payload.message ?? 'Request failed.');
  }

  return {
    message: payload.message ?? 'Request completed successfully.',
    user: payload.user,
    resetPath: payload.resetPath,
  };
}

export async function submitLogin(values: LoginFormValues) {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(values),
  });

  return parseResponse(response);
}

export async function submitRegister(values: RegisterFormValues) {
  const response = await fetch('/api/auth/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(values),
  });

  return parseResponse(response);
}

export async function submitForgotPassword(values: ForgotPasswordFormValues) {
  const response = await fetch('/api/auth/forgot-password', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(values),
  });

  return parseResponse(response);
}

export async function submitResetPassword(token: string, values: ResetPasswordFormValues) {
  const response = await fetch('/api/auth/reset-password', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      token,
      password: values.password,
    }),
  });

  return parseResponse(response);
}
