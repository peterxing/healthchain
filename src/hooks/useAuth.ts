import { useEffect, useCallback, useRef } from 'react';
import { usePrivy } from '@privy-io/react-auth';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '@/store/useAppStore';
import { supabase } from '@/lib/supabase';

export function useAuth() {
  const { user, isAuthenticated, setUser, logout } = useAppStore();
  const { ready, authenticated, login, logout: privyLogout, user: privyUser } = usePrivy();
  const navigate = useNavigate();
  const hasNavigated = useRef(false);

  useEffect(() => {
    if (ready && authenticated && privyUser && !hasNavigated.current) {
      hasNavigated.current = true;
      
      const doRegistration = async () => {
        try {
          let token = '';
          try {
            const pu = privyUser as unknown as { getAccessToken?: () => Promise<string>; token?: string };
            if (typeof pu.getAccessToken === 'function') {
              token = await pu.getAccessToken();
            } else if (pu.token) {
              token = pu.token;
            }
          } catch (e) {
            console.warn('Could not get token:', e);
          }

          if (token) {
            try {
              const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/auth/register-user`, {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify({
                  email: privyUser.email,
                  walletAddress: privyUser.wallet?.address,
                  fullName: (privyUser.email as unknown as { address?: string })?.address?.split('@')[0] ?? String(privyUser.email ?? '').split('@')[0],
                }),
              });
              const { data, error } = await response.json();
              if (!error) {
                setUser(data);
              }
            } catch (err) {
              console.error('Registration failed:', err);
            }
          }
        } catch (err) {
          console.error('Auth setup failed:', err);
        }
        
        navigate('/dashboard', { replace: true });
      };
      
      doRegistration();
    }
  }, [ready, authenticated, privyUser, setUser, navigate]);

  const handleLogin = useCallback(() => {
    if (authenticated || privyUser) {
      hasNavigated.current = false;
      navigate('/dashboard', { replace: true });
      return;
    }
    hasNavigated.current = false;
    login();
  }, [login, authenticated, privyUser, navigate]);

  const handleLogout = useCallback(() => {
    hasNavigated.current = false;
    privyLogout();
    logout();
    navigate('/', { replace: true });
  }, [privyLogout, logout, navigate]);

  return {
    user,
    isAuthenticated,
    isReady: ready,
    handleLogin,
    handleLogout,
    privyUser,
  };
}
