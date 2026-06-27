import { createContext, useContext, useState, useEffect } from 'react';
import { getUser, setUser, removeUser } from '../services/storage';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUserState] = useState(() => getUser());
  const [isAuthenticated, setIsAuthenticated] = useState(() => !!getUser());

  useEffect(() => {
    if (user) {
      setUser(user);
      setIsAuthenticated(true);
    } else {
      removeUser();
      setIsAuthenticated(false);
    }
  }, [user]);

  const login = (userData) => {
    setUserState(userData);
    setIsAuthenticated(true);
  };

  const logout = () => {
    setUserState(null);
    setIsAuthenticated(false);
    removeUser();
  };

  const updateUser = (updates) => {
    setUserState(prev => prev ? { ...prev, ...updates } : null);
  };

  const signup = (userData) => {
    setUserState(userData);
    setIsAuthenticated(true);
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated,
      login,
      logout,
      updateUser,
      signup
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
