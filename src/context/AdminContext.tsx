import { createContext, useState, useCallback, useEffect, type ReactNode } from 'react';
import { verifyAdminPassword, type AdminAuthResponse } from '../lib/adminAuth';

interface AdminContextType {
  isAdmin: boolean;
  checking: boolean;
  checkPassword: (password: string) => Promise<AdminAuthResponse>;
  logout: () => void;
}

export const AdminContext = createContext<AdminContextType | null>(null);

const ADMIN_SESSION_KEY = 'adminMode';

export function AdminProvider({ children }: { children: ReactNode }) {
  const [isAdmin, setIsAdmin] = useState(false);
  const [checking, setChecking] = useState(false);

  const checkPassword = useCallback(async (password: string): Promise<AdminAuthResponse> => {
    setChecking(true);
    try {
      const result = await verifyAdminPassword(password);

      if (result?.success === true) {
        setIsAdmin(true);
        sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
      }

      return result;
    } catch (err) {
      console.error('Error checking admin password:', err);
      return {
        success: false,
        role: 'admin',
        errorType: 'network',
      };
    } finally {
      setChecking(false);
    }
  }, []);

  const logout = useCallback(() => {
    setIsAdmin(false);
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
  }, []);

  useEffect(() => {
    const stored = sessionStorage.getItem(ADMIN_SESSION_KEY);
    if (stored === 'true') {
      setIsAdmin(true);
    }
  }, []);

  return (
    <AdminContext.Provider value={{ isAdmin, checking, checkPassword, logout }}>
      {children}
    </AdminContext.Provider>
  );
}
