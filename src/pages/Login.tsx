import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { 
  ShieldCheck, 
  Mail, 
  Lock, 
  ArrowRight, 
  AlertCircle,
  Loader2,
  CheckCircle2,
  Inbox
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useAuth } from "../context/AuthContext";
import { cn } from "../lib/utils";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showResend, setShowResend] = useState(false);
  const [emailToVerify, setEmailToVerify] = useState("");
  const { login, resendVerification, simulateEmailVerification } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const successMessage = location.state?.message;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setShowResend(false);
    setIsLoading(true);

    try {
      await login(email, password);
      navigate("/dashboard");
    } catch (err: any) {
      if (err.code === "EMAIL_NOT_VERIFIED") {
        setError("Please verify your email first.");
        setShowResend(true);
        setEmailToVerify(email);
      } else {
        setError(err.message || "Failed to log in");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyBypass = () => {
    simulateEmailVerification(emailToVerify);
    setError("Email verified manually for testing! Try logging in again.");
    setShowResend(false);
  };

  const handleResend = async (e: React.MouseEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);
    try {
      const msg = await resendVerification();
      setError(msg); // Show "sent" message in the error box but style it if needed
      setShowResend(false);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white rounded-[40px] shadow-2xl border border-gray-100 p-10 space-y-8"
      >
        <div className="text-center space-y-4">
          <div className="inline-flex p-4 bg-ethiopia-green/10 rounded-2xl text-ethiopia-green">
            <ShieldCheck size={40} />
          </div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tight">Security Portal</h1>
          <p className="text-gray-500 font-medium">Log in to your authenticated session</p>
        </div>

        <AnimatePresence mode="wait">
          {successMessage && !error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-ethiopia-green/10 border border-ethiopia-green/20 p-4 rounded-2xl flex items-center gap-3 text-ethiopia-green"
            >
              <CheckCircle2 size={18} className="shrink-0" />
              <p className="text-sm font-bold">{successMessage}</p>
            </motion.div>
          )}

          {error && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-red-50 border border-red-100 p-4 rounded-2xl space-y-3"
            >
              <div className="flex items-start gap-3 text-red-600">
                <AlertCircle size={18} className={cn("shrink-0 mt-0.5", error.includes("again") && "text-ethiopia-green")} />
                <p className={cn("text-sm font-bold", error.includes("again") && "text-ethiopia-green")}>{error}</p>
              </div>
              {showResend && (
                <div className="flex flex-col gap-2 pl-7">
                  <button 
                    onClick={handleResend}
                    className="text-xs font-black uppercase text-red-600 hover:underline tracking-widest flex items-center gap-2 group"
                  >
                    <Inbox size={12} className="group-hover:translate-y-[-1px] transition-transform" />
                    Resend Verification Email
                  </button>
                  <button 
                    onClick={handleVerifyBypass}
                    className="text-xs font-black uppercase text-ethiopia-green hover:underline tracking-widest flex items-center gap-2 group"
                  >
                    <ShieldCheck size={12} className="group-hover:scale-110 transition-transform" />
                    [Dev] Confirm Verification Now
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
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
              <>Sign In <ArrowRight size={20} /></>
            )}
          </button>
        </form>

        <div className="text-center">
          <p className="text-gray-500 font-bold text-sm">
            Don't have an account?{" "}
            <Link to="/signup" className="text-ethiopia-green hover:underline"> Create one</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
