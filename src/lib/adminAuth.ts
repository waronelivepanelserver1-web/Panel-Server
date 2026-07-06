import { supabase } from './supabase';

export type AdminAuthErrorType = 'network' | 'invalid_password' | 'server';

export interface AdminAuthResponse {
  success: boolean;
  role?: 'admin';
  errorType?: AdminAuthErrorType;
  error?: string;
}

function normalizePayload(data: unknown): AdminAuthResponse | null {
  if (!data) {
    return null;
  }

  if (typeof data === 'string') {
    try {
      return JSON.parse(data) as AdminAuthResponse;
    } catch {
      return null;
    }
  }

  if (typeof data === 'object') {
    return data as AdminAuthResponse;
  }

  return null;
}

export async function verifyAdminPassword(password: string): Promise<AdminAuthResponse> {
  const { data, error } = await supabase.functions.invoke<AdminAuthResponse>(
    'verify-admin-password',
    {
      body: { password },
    }
  );

  if (error) {
    console.warn('[adminAuth] invoke error:', error);
    return {
      success: false,
      role: 'admin',
      errorType: 'network',
    };
  }

  const payload = normalizePayload(data);

  if (payload?.success === true) {
    return { success: true, role: 'admin' };
  }

  if (payload?.error === 'missing_secret') {
    return {
      success: false,
      role: 'admin',
      errorType: 'server',
    };
  }

  return {
    success: false,
    role: 'admin',
    errorType: 'invalid_password',
  };
}
