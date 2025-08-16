import React, { createContext, useContext, useState, useEffect } from 'react';

interface AdminContextType {
  isAdminAuthenticated: boolean;
  login: (password: string) => boolean;
  logout: () => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (context === undefined) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};

export const AdminProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);

  // Check for existing admin session on mount
  useEffect(() => {
    const adminSession = sessionStorage.getItem('blog_admin_authenticated');
    if (adminSession === 'true') {
      setIsAdminAuthenticated(true);
    }
  }, []);

  const login = (password: string): boolean => {
    // Get admin password from environment variable
    const adminPassword = process.env.REACT_APP_BLOG_ADMIN_PASSWORD || 'Elijah18vh!';
    
    if (password === adminPassword) {
      setIsAdminAuthenticated(true);
      sessionStorage.setItem('blog_admin_authenticated', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdminAuthenticated(false);
    sessionStorage.removeItem('blog_admin_authenticated');
  };

  return (
    <AdminContext.Provider value={{ isAdminAuthenticated, login, logout }}>
      {children}
    </AdminContext.Provider>
  );
};