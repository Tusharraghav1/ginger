import React, { createContext, useContext, useState, useEffect } from 'react';
import { authApi } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [token, setToken] = useState(() => {
    // Clear any legacy persistent token so login is required in new tabs/sessions
    localStorage.removeItem('ginger_token');
    return sessionStorage.getItem('ginger_token') || null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      if (token) {
        try {
          const res = await authApi.getMe();
          if (res.success && res.admin) {
            setAdmin(res.admin);
          } else {
            logout();
          }
        } catch (err) {
          console.error('Auth verification failed', err);
          logout();
        }
      }
      setLoading(false);
    };
    checkAuth();
  }, [token]);

  const login = async (email, password) => {
    try {
      const res = await authApi.login({ email, password });
      if (res.success && res.token) {
        sessionStorage.setItem('ginger_token', res.token);
        setToken(res.token);
        setAdmin(res.admin);
        return { success: true };
      }
      return { success: false, message: 'Invalid server response' };
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  const logout = () => {
    localStorage.removeItem('ginger_token');
    sessionStorage.removeItem('ginger_token');
    setToken(null);
    setAdmin(null);
  };

  const updateAdminSession = (newToken, updatedAdmin) => {
    if (newToken) {
      sessionStorage.setItem('ginger_token', newToken);
      setToken(newToken);
    }
    if (updatedAdmin) {
      setAdmin(updatedAdmin);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        admin,
        token,
        loading,
        isAuthenticated: Boolean(admin && token),
        login,
        logout,
        updateAdminSession
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
