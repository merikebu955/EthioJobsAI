import React, { createContext, useContext, useState, useEffect } from "react";

interface User {
  id: string;
  email: string;
  emailVerified: boolean;
  fullName: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signUp: (email: string, password: string, fullName: string) => Promise<string>;
  login: (email: string, password: string) => Promise<User>;
  logout: () => Promise<void>;
  resendVerification: () => Promise<string>;
  reloadUser: () => Promise<void>;
  simulateEmailVerification: (email: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Mock persistence for demo purposes since Firebase setup was declined
  useEffect(() => {
    const savedUser = localStorage.getItem("auth_user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const signUp = async (email: string, password: string, fullName: string) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Simulate user creation (but not login yet, as per requirements)
    const newUser = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      fullName,
      emailVerified: false
    };
    
    // In real Firebase, this user is created but we would sign them out immediately
    // For mock, we'll store them in "registered_users" to allow login later
    const registered = JSON.parse(localStorage.getItem("registered_users") || "[]");
    registered.push({ ...newUser, password });
    localStorage.setItem("registered_users", JSON.stringify(registered));
    
    return "Verification email sent. Please check your inbox.";
  };

  const login = async (email: string, password: string) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    let registered = JSON.parse(localStorage.getItem("registered_users") || "[]");
    let foundUser = registered.find((u: any) => u.email === email && u.password === password);
    
    if (!foundUser) {
      throw {
        success: false,
        message: "Invalid email or password.",
        code: "INVALID_CREDENTIALS"
      };
    }

    // 🔥 IMPORTANT: refresh state (simulate user.reload())
    // In our mock, we just re-read from localStorage
    registered = JSON.parse(localStorage.getItem("registered_users") || "[]");
    foundUser = registered.find((u: any) => u.email === email);

    if (!foundUser.emailVerified) {
      // In real Firebase: await signOut(auth);
      throw {
        success: false,
        message: "Email not verified. Please verify your email first.",
        code: "EMAIL_NOT_VERIFIED"
      };
    }

    setUser(foundUser);
    localStorage.setItem("auth_user", JSON.stringify(foundUser));
    return foundUser;
  };

  const logout = async () => {
    setUser(null);
    localStorage.removeItem("auth_user");
  };

  const reloadUser = async () => {
    if (!user) return;
    await new Promise(resolve => setTimeout(resolve, 500));
    const registered = JSON.parse(localStorage.getItem("registered_users") || "[]");
    const foundUser = registered.find((u: any) => u.email === user.email);
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem("auth_user", JSON.stringify(foundUser));
    }
  };

  const resendVerification = async () => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log("Verification email re-sent simulation");
    return "Verification email sent again.";
  };

  // Helper for demo: simulate clicking verification link
  const simulateEmailVerification = (email: string) => {
    const registered = JSON.parse(localStorage.getItem("registered_users") || "[]");
    const userIndex = registered.findIndex((u: any) => u.email === email);
    if (userIndex !== -1) {
      registered[userIndex].emailVerified = true;
      localStorage.setItem("registered_users", JSON.stringify(registered));
      // Update current user if logged in (not possible in this flow but for completeness)
      if (user && user.email === email) {
        const updated = { ...user, emailVerified: true };
        setUser(updated);
        localStorage.setItem("auth_user", JSON.stringify(updated));
      }
    }
  };

  const contextValue = React.useMemo(() => ({ 
    user, 
    loading, 
    signUp, 
    login, 
    logout, 
    resendVerification, 
    reloadUser, 
    simulateEmailVerification 
  }), [user, loading]);

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
      {/* Dev Tool: verification simulator */}
      {!user && (
        <div className="fixed bottom-4 left-4 z-[999] bg-white/10 backdrop-blur-md border border-white/20 p-3 rounded-2xl shadow-2xl">
          <button 
            onClick={() => {
              const email = prompt("Enter email to mark as verified in simulation:");
              if (email) simulateEmailVerification(email);
            }}
            className="text-[10px] font-black uppercase text-white/40 hover:text-white transition-colors"
          >
            [Dev/Test] Simulate Email Verification
          </button>
        </div>
      )}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
