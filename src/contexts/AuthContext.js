import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const signIn = ({ email, password }) => {
    if (email === 'demo@demo.com' && password === 'demo123') {
      setUser({ name: 'Demo Athlete', email });
      return { ok: true };
    }
    return { ok: false, error: 'Invalid credentials' };
  };

  const signUp = ({ name, email, password }) => {
    setUser({ name: name || 'New Athlete', email });
    return { ok: true };
  };

  const signOut = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
