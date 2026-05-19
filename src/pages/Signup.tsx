import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  UserPlus, 
  Mail, 
  Lock, 
  User,
  ArrowRight, 
  AlertCircle,
  Loader2,
  CheckCircle2,
  Inbox,
  History
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useAuth } from "../context/AuthContext";

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const { signUp } = useAuth();
  const navigate = useNavigate();

  // Auto-check verification for better UX
  React.useEffect(() => {
    let interval: any;
    if (isSuccess) {
      interval = setInterval(() => {
        const registered = JSON.parse(localStorage.getItem("registered_users") || "[]");
        const foundUser = registered.find((u: any) => u.email === email);
        if (foundUser && foundUser.emailVerified) {
          clearInterval(interval);
          navigate("/login", { state: { message: "Email verified! You can now log in." } });
        }
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isSuccess, email, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      await signUp(email, password, fullName);
      setIsSuccess(true);
    } catch (err: any) {
      setError(err.message || "Failed to create account");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    setError(null);
    setIsLoading(true);
    try {
      await signUp(email, password, fullName); // Mock signup just re-sends in our logic
      alert("Verification email resent!");
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white rounded-[40px] shadow-2xl border border-gray-100 p-10 space-y-8"
        >
          <div className="w-24 h-24 bg-ethiopia-green/10 rounded-full flex items-center justify-center mx-auto">
            <Inbox size={48} className="text-ethiopia-green animate-bounce" />
          </div>
          <div className="space-y-4">
            <div className="text-xs font-black uppercase tracking-[0.3em] text-ethiopia-green">✔ Account Created</div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tight">Check Your Inbox</h1>
            <p className="text-gray-500 font-medium leading-relaxed">
              We've sent a verification link to <span className="font-bold text-gray-900">{email}</span>.
            </p>
            <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 text-sm text-gray-400 font-bold uppercase tracking-widest leading-none">
              👉 Click the link to enable access
            </div>
          </div>
          <div className="space-y-3 pt-4">
            <Link 
              to="/login"
              className="block w-full py-4 bg-gray-900 text-white rounded-2xl font-black shadow-xl hover:bg-ethiopia-green transition-all"
            >
              Go to Login
            </Link>
            <button 
              onClick={handleResend}
              disabled={isLoading}
              className="text-xs font-black uppercase text-gray-400 hover:text-ethiopia-green tracking-widest transition-colors flex items-center justify-center gap-2 w-full"
            >
              <History size={14} /> Resend Verification Email
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white rounded-[40px] shadow-2xl border border-gray-100 p-10 space-y-8"
      >
        <div className="text-center space-y-4">
          <div className="inline-flex p-4 bg-ethiopia-yellow/10 rounded-2xl text-ethiopia-yellow">
            <UserPlus size={40} />
          </div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight underline decoration-ethiopia-green decoration-4 underline-offset-8">Join the Lab</h1>
          <p className="text-gray-500 font-medium">Create your security profile</p>
        </div>

        {error && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-red-50 border border-red-100 px-4 py-3 rounded-2xl flex items-center gap-3 text-red-600"
          >
            <AlertCircle size={18} className="shrink-0" />
            <p className="text-sm font-bold">{error}</p>
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text"
                required
                placeholder="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-ethiopia-green/20 focus:border-ethiopia-green outline-none transition-all font-medium"
              />
            </div>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="email"
                required
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-ethiopia-green/20 focus:border-ethiopia-green outline-none transition-all font-medium"
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="password"
                required
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-ethiopia-green/20 focus:border-ethiopia-green outline-none transition-all font-medium"
              />
            </div>
          </div>

          <button 
            type="submit"
            disabled={isLoading}
            className="w-full py-4 bg-gray-900 text-white rounded-2xl font-black shadow-xl hover:bg-ethiopia-green transition-all flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50"
          >
            {isLoading ? (
              <Loader2 className="animate-spin" size={20} />
            ) : (
              <>Register Account <ArrowRight size={20} /></>
            )}
          </button>
        </form>

        <div className="text-center">
          <p className="text-gray-500 font-bold text-sm">
            Already have an account?{" "}
            <Link to="/login" className="text-ethiopia-green hover:underline italic"> Sign in</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Signup;
