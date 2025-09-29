import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

// This file is NOT a route. Do not export default.

interface AdminSessionContextType {
  isAdmin: boolean;
  setIsAdmin: (v: boolean) => void;
  loading: boolean;
}

const AdminSessionContext = createContext<AdminSessionContextType>({
  isAdmin: false,
  setIsAdmin: () => {},
  loading: true,
});

export const AdminSessionProvider = ({ children }: { children: ReactNode }) => {
  const [isAdmin, setIsAdminState] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Restore admin session from AsyncStorage
    const restoreSession = async () => {
      try {
        const value = await AsyncStorage.getItem('isAdmin');
        if (value === 'true') {
          setIsAdminState(true);
        }
      } catch (e) {
        // ignore
      } finally {
        setLoading(false);
      }
    };
    restoreSession();
  }, []);

  const setIsAdmin = async (v: boolean) => {
    setIsAdminState(v);
    try {
      await AsyncStorage.setItem('isAdmin', v ? 'true' : 'false');
    } catch (e) {
      // ignore
    }
  };

  return (
    <AdminSessionContext.Provider value={{ isAdmin, setIsAdmin, loading }}>
      {children}
    </AdminSessionContext.Provider>
  );
};

export const useAdminSession = () => useContext(AdminSessionContext);

