import { createContext, useContext, useMemo, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {

  const [token, setToken] = useState(
    () => localStorage.getItem("token")
  );

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  const login = (response) => {

    localStorage.setItem("token", response.token);

    const userData = {
  id: response.id,
  name: response.name,
  email: response.email,
  createdAt: response.createdAt,
};

    localStorage.setItem(
      "user",
      JSON.stringify(userData)
    );

    setToken(response.token);
    setUser(userData);
  };

  const logout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setToken(null);
    setUser(null);
  };

  const value = useMemo(() => ({
  token,
  user,
  setUser,
  login,
  logout,
  isAuthenticated: !!token,
}), [token, user]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}