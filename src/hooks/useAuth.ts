import { useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import { mockUsers } from '../utils/mockData';

export function useAuth() {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('currentUser');
    return stored ? JSON.parse(stored) : null;
  });

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('currentUser', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('currentUser');
    }
  }, [currentUser]);

  const login = (email: string, password: string): boolean => {
    const user = mockUsers.find(u => u.email === email);
    if (user) {
      setCurrentUser(user);
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const signup = (name: string, email: string, password: string, role: UserRole): boolean => {
    const newUser: User = {
      id: `${role}-${Date.now()}`,
      name,
      email,
      role,
      rewardPoints: 0,
    };
    setCurrentUser(newUser);
    return true;
  };

  return {
    currentUser,
    login,
    logout,
    signup,
    isAuthenticated: !!currentUser,
  };
}
