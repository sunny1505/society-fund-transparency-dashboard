import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  getLoggedInUser,
  loginUser,
  registerUser,
  logoutUser,
} from "../services/authService";


const AuthContext = createContext(null);


/* =========================================================
   AUTH PROVIDER
========================================================= */

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const [loading, setLoading] = useState(true);


  /* =======================================================
     CHECK EXISTING LOGIN
  ======================================================= */

  useEffect(() => {
    const loggedInUser = getLoggedInUser();

    if (loggedInUser) {
      setUser(loggedInUser);
    } else {
      setUser(null);
    }

    setLoading(false);
  }, []);


  /* =======================================================
     LOGIN
  ======================================================= */

  const login = (email, password) => {
    const result = loginUser(email, password);

    if (result.success) {
      setUser(result.user);
    }

    return result;
  };


  /* =======================================================
     REGISTER
  ======================================================= */

  const register = (userData) => {
    const result = registerUser(userData);

    return result;
  };


  /* =======================================================
     LOGOUT
  ======================================================= */

  const logout = () => {
    const result = logoutUser();

    setUser(null);

    return result;
  };


  /* =======================================================
     AUTH CONTEXT VALUE
  ======================================================= */

  const value = {
    user,

    loading,

    isAuthenticated: !!user,

    login,

    register,

    logout,
  };


  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};


/* =========================================================
   USE AUTH HOOK
========================================================= */

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
};