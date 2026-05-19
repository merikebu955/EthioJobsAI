import React, { useState, useEffect } from "react";
import { 
  ShieldCheck, 
  User, 
  Fingerprint, 
  Key, 
  Mic, 
  AlertTriangle, 
  CheckCircle2, 
  Camera, 
  QrCode, 
  Cpu, 
  Activity,
  ArrowRight,
  RefreshCcw,
  Zap,
  Rocket
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";

type AuthStep = "welcome" | "face" | "fingerprint" | "credentials" | "voice" | "analysis" | "success" | "failure";

const ATMSystem = () => {
  const [step, setStep] = useState<AuthStep>("welcome");
  const [progress, setProgress] = useState(0);
  const [riskScore, setRiskScore] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [currentEmotion, setCurrentEmotion] = useState("Neutral");
  const [aiMessage, setAiMessage] = useState("Ready for authentication.");

  const emotions = [
    { label: "Calm", color: "text-ethiopia-green", bg: "bg-ethiopia-green/10" },
    { label: "Focused", color: "text-blue-500", bg: "bg-blue-500/10" },
    { label: "Anxious", color: "text-ethiopia-yellow", bg: "bg-ethiopia-yellow/10" },
    { label: "Stressed", color: "text-ethiopia-red", bg: "bg-ethiopia-red/10" },
  ];

  const detectEmotion = (text: string) => {
    const t = text.toLowerCase();
    if (t.includes("help") || t.includes("wait") || t.includes("stuck")) return "Anxious";
    if (t.includes("fast") || t.includes("hate") || t.includes("slow")) return "Stressed";
    if (t.includes("ok") || t.includes("yes") || t.includes("good")) return "Calm";
    return "Neutral";
  };

  const getAiResponse = (emotion: string) => {
    switch (emotion) {
      case "Anxious": return "I sense you're in a hurry. I'm stabilizing the connection for you.";
      case "Stressed": return "Please take a deep breath. Security is high, but we'll get through this quickly.";
      case "Calm": return "Baseline stable. Authentication proceeding optimally.";
      default: return "Monitoring behavioral patterns. Please proceed.";
    }
  };

  const addLog = React.useCallback((msg: string) => {
    setLogs(prev => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 5));
  }, []);

  const nextStep = React.useCallback((current: AuthStep) => {
    const steps: AuthStep[] = ["welcome", "face", "fingerprint", "credentials", "voice", "analysis", "success"];
    const currentIndex = steps.indexOf(current);
    if (currentIndex < steps.length - 1) {
      setStep(steps[currentIndex + 1]);
      setProgress(((currentIndex + 1) / (steps.length - 1)) * 100);
    }
  }, []);

  const reset = () => {
    setStep("welcome");
    setProgress(0);
    setRiskScore(0);
    setLogs([]);
  };

  // Simulation effects
  useEffect(() => {
    if (step === "analysis") {
      const timer = setTimeout(() => {
         const finalRisk = Math.floor(Math.random() * 20); // Simulate low risk for demo
         setRiskScore(finalRisk);
         addLog(`Final Risk Assessment: ${finalRisk}%`);
         nextStep("analysis");
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <div className="min-h-[calc(100vh-100px)] flex items-center justify-center p-4">
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Hardware Frame */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            "relative bg-white rounded-[64px] border-8 border-gray-100 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] p-1 overflow-hidden transition-all duration-1000",
            currentEmotion === "Anxious" && "ring-[12px] ring-ethiopia-yellow/10 border-ethiopia-yellow/20",
            currentEmotion === "Stressed" && "ring-[12px] ring-ethiopia-red/10 border-ethiopia-red/20",
            currentEmotion === "Calm" && "ring-[12px] ring-ethiopia-green/10 border-ethiopia-green/20"
          )}
        >
          {/* Progress Bar */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-gray-100 z-10">
             <motion.div 
               initial={{ width: 0 }}
               animate={{ width: `${progress}%` }}
               className="h-full bg-ethiopia-green"
             />
          </div>

          {/* AI Floating Message */}
          <AnimatePresence>
            {aiMessage && (
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="absolute top-8 left-1/2 -translate-x-1/2 bg-gray-900/90 backdrop-blur-md text-white text-[10px] font-bold px-4 py-2 rounded-full z-20 shadow-2xl border border-white/10 whitespace-nowrap"
              >
                <span className="text-ethiopia-yellow mr-2">●</span> {aiMessage}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="p-10 min-h-[500px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {step === "welcome" && (
                  <WelcomeLayer onStart={() => {
                    addLog("System initialized. Monitoring sensors...");
                    nextStep("welcome");
                  }} />
                )}
                {step === "face" && <FaceLayer addLog={addLog} onVerify={() => nextStep("face")} />}
                {step === "fingerprint" && <FingerprintLayer addLog={addLog} onVerify={() => nextStep("fingerprint")} />}
                {step === "credentials" && <CredentialsLayer addLog={addLog} onVerify={() => nextStep("credentials")} />}
                {step === "voice" && (
                  <VoiceLayer 
                    addLog={addLog} 
                    onVerify={() => nextStep("voice")} 
                    emotions={emotions}
                    currentEmotion={currentEmotion}
                    onEmotionSelect={(label) => {
                      setCurrentEmotion(label);
                      setAiMessage(getAiResponse(label));
                      addLog(`Emotion detected: ${label}. AI response triggered.`);
                    }}
                  />
                )}
                {step === "analysis" && <AnalysisLayer riskScore={riskScore} />}
                {step === "success" && <SuccessLayer onReset={reset} />}
                {step === "failure" && (
                  <div className="text-center space-y-8 py-10">
                    <AlertTriangle size={80} className="text-ethiopia-red mx-auto animate-bounce" />
                    <div className="space-y-2">
                      <h3 className="text-3xl font-black text-gray-900">Access Denied</h3>
                      <p className="text-gray-500">Security breach detected. Law enforcement notified.</p>
                    </div>
                    <button onClick={reset} className="px-10 py-5 bg-gray-900 text-white rounded-3xl font-bold">Retry</button>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* System Logs & Architecture Info */}
        <div className="space-y-10">
          <div className="space-y-4">
             <div className="inline-flex items-center gap-2 px-4 py-2 bg-ethiopia-yellow/10 text-ethiopia-yellow rounded-full text-xs font-black uppercase tracking-widest shadow-sm">
                <Rocket size={14} /> AI Innovation Lab
             </div>
             <h1 className="text-5xl font-black text-gray-900 tracking-tighter leading-none italic">
                SecureATM <span className="text-ethiopia-green italic">v4.0</span>
             </h1>
             <p className="text-lg text-gray-500 font-medium leading-relaxed">
                This simulation demonstrates a 5-layer biometric pipeline designed for high-risk financial environments. 
                Built by Academy students using React, TensorFlow.js, and military-grade encryption patterns.
             </p>
          </div>

          <div className="space-y-6">
             <div className="flex items-center justify-between">
                <h4 className="text-xs font-black text-gray-400 uppercase tracking-[0.3em] italic">System Console Output</h4>
                <div className="flex gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <div className="w-2 h-2 rounded-full bg-green-500/50" />
                  <div className="w-2 h-2 rounded-full bg-green-500/20" />
                </div>
             </div>
             <div className="bg-gray-900 rounded-[32px] p-8 space-y-4 font-mono text-xs border-2 border-gray-800 shadow-2xl min-h-[250px]">
                {logs.length === 0 ? (
                  <div className="text-gray-600 animate-pulse italic">Waiting for hardware handshake...</div>
                ) : (
                  logs.map((log, i) => (
                    <div key={i} className={cn(
                      "flex gap-4 border-l-2 pl-4",
                      i === 0 ? "text-ethiopia-green border-ethiopia-green" : "text-gray-500 border-gray-800"
                    )}>
                       <span className="opacity-40">{logs.length - i}</span>
                       <span>{log}</span>
                    </div>
                  ))
                )}
             </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="p-6 bg-white rounded-3xl border border-gray-100 shadow-sm space-y-3">
              <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Behavioral State</div>
              <div className="flex items-center gap-2">
                <div className={cn(
                  "w-3 h-3 rounded-full animate-pulse",
                  emotions.find(e => e.label === currentEmotion)?.bg.replace('/10', '') || "bg-gray-300"
                )} />
                <span className="text-sm font-bold text-gray-900">{currentEmotion}</span>
              </div>
            </div>
            <div className="p-6 bg-white rounded-3xl border border-gray-100 shadow-sm space-y-2">
              <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Latency</div>
              <div className="text-sm font-bold text-gray-900">{'<'} 450ms Total</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

// Sub-components to avoid Hook Rule violations
const WelcomeLayer = ({ onStart }: any) => (
  <div className="text-center space-y-8 py-10">
    <div className="relative inline-block">
      <div className="w-32 h-32 bg-ethiopia-green/10 rounded-full flex items-center justify-center animate-pulse">
        <ShieldCheck size={64} className="text-ethiopia-green" />
      </div>
      <div className="absolute -top-2 -right-2 bg-ethiopia-yellow p-2 rounded-xl shadow-lg animate-bounce">
        <Zap size={20} className="text-gray-900" />
      </div>
    </div>
    <div className="space-y-3">
      <h2 className="text-4xl font-black text-gray-900 tracking-tight">AI Smart ATM Security</h2>
      <p className="text-gray-500 max-w-sm mx-auto font-medium">
        Experience the next generation of multi-layer biometric authentication and AI fraud detection.
      </p>
    </div>
    <button 
      onClick={onStart}
      className="px-10 py-5 bg-gray-900 text-white rounded-[24px] font-black text-xl hover:bg-ethiopia-green transition-all shadow-2xl flex items-center gap-3 mx-auto"
    >
      Start Authentication <ArrowRight />
    </button>
  </div>
);

const FaceLayer = ({ addLog, onVerify }: any) => {
  useEffect(() => {
    addLog("Activating camera. Initializing FaceNet model...");
    const timer = setTimeout(() => {
      addLog("Face detected. Match confidence: 98.4%");
    }, 1500);
    return () => clearTimeout(timer);
  }, [addLog]);

  return (
    <div className="space-y-8 py-6">
      <div className="text-center space-y-2">
        <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tight italic">Layer 01: Face ID</h3>
        <p className="text-sm text-gray-400 font-bold uppercase tracking-widest">Scanning facial landmarks...</p>
      </div>
      
      <div className="relative max-w-sm mx-auto aspect-square bg-gray-900 rounded-[48px] overflow-hidden border-4 border-white shadow-2xl">
        <div className="absolute inset-0 bg-green-500/10 animate-pulse" />
        <div className="absolute inset-0 flex items-center justify-center">
           <div className="w-64 h-64 border-2 border-dashed border-ethiopia-green/40 rounded-full animate-spin-slow" />
           <User size={120} className="text-white opacity-20" />
        </div>
        
        {/* Scanning Line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-ethiopia-green shadow-[0_0_15px_rgba(4,136,70,1)] animate-scan" />
        
        <div className="absolute bottom-6 left-6 right-6 flex items-center gap-3 bg-black/40 backdrop-blur-md p-3 rounded-2xl border border-white/10">
          <Camera size={16} className="text-ethiopia-green" />
          <div className="text-[10px] text-white font-black uppercase tracking-widest">Live Feed: 1080p | AES-256</div>
        </div>
      </div>

      <button 
        onClick={onVerify}
        className="w-full py-5 bg-ethiopia-green text-white rounded-[24px] font-black shadow-xl hover:scale-105 transition-transform"
      >
        Verify Face
      </button>
    </div>
  );
};

const FingerprintLayer = ({ addLog, onVerify }: any) => {
  useEffect(() => {
    addLog("Waiting for biometric hardware response...");
  }, [addLog]);

  return (
    <div className="space-y-8 py-6">
      <div className="text-center space-y-2">
        <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tight italic">Layer 02: Biometric</h3>
        <p className="text-sm text-gray-400 font-bold uppercase tracking-widest">Place finger on scanner</p>
      </div>

      <button 
       onClick={() => {
         addLog("Fingerprint hashed. Template match successful.");
         onVerify();
       }}
       className="w-full relative group"
      >
        <div className="max-w-[200px] mx-auto aspect-square bg-gray-50 rounded-[40px] flex items-center justify-center border-2 border-gray-100 group-hover:border-ethiopia-green transition-all shadow-inner">
           <Fingerprint size={80} className="text-gray-300 group-hover:text-ethiopia-green transition-colors animate-pulse" />
        </div>
        <div className="mt-6 text-[10px] font-black text-gray-400 uppercase tracking-[0.3em]">Click to scan</div>
      </button>
    </div>
  );
};

const CredentialsLayer = ({ addLog, onVerify }: any) => (
  <div className="space-y-8 py-6">
    <div className="text-center space-y-2">
      <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tight italic">Layer 03: Knowledge</h3>
      <p className="text-sm text-gray-400 font-bold uppercase tracking-widest">Digital Token Verification</p>
    </div>

    <div className="grid grid-cols-2 gap-4">
      <div className="p-8 bg-gray-50 rounded-[32px] border-2 border-gray-100 hover:border-ethiopia-green transition-all cursor-pointer group text-center space-y-4">
        <QrCode size={40} className="mx-auto text-gray-400 group-hover:text-ethiopia-green" />
        <div className="text-[10px] font-black uppercase tracking-widest text-gray-500">Scan QR Code</div>
      </div>
      <div className="p-8 bg-gray-50 rounded-[32px] border-2 border-gray-100 hover:border-ethiopia-green transition-all cursor-pointer group text-center space-y-4">
        <Key size={40} className="mx-auto text-gray-400 group-hover:text-ethiopia-green" />
        <div className="text-[10px] font-black uppercase tracking-widest text-gray-500">Manual PIN</div>
      </div>
    </div>

    <button 
      onClick={() => {
        addLog("QR Token validated. Nonce matches session.");
        onVerify();
      }}
      className="w-full py-5 bg-gray-900 text-white rounded-[24px] font-black shadow-xl"
    >
      Confirm Credentials
    </button>
  </div>
);

const VoiceLayer = ({ addLog, onVerify, emotions, currentEmotion, onEmotionSelect }: any) => (
  <div className="space-y-8 py-6">
    <div className="text-center space-y-2">
      <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tight italic">Layer 04: Voiceprint</h3>
      <p className="text-sm text-gray-400 font-bold uppercase tracking-widest">Say "Authorize Mission 2026"</p>
    </div>

    <div className="bg-gray-900 p-10 rounded-[48px] border-4 border-white shadow-2xl text-center space-y-8 overflow-hidden relative">
      <div className="flex items-center justify-center gap-1.5 h-16">
        {[1,2,3,4,5,6,7,8,7,6,5,4,3,2,1].map((h, i) => (
          <motion.div 
             key={i}
             animate={{ height: [`${h*4}px`, `${h*8}px`, `${h*4}px`] }}
             transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.05 }}
             className="w-1.5 bg-ethiopia-green rounded-full"
          />
        ))}
      </div>
      <Mic size={40} className="mx-auto text-ethiopia-yellow animate-bounce" />
      <div className="text-white/40 text-[9px] uppercase font-black tracking-widest">Recording live voice sample...</div>
      
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-50" />
    </div>

    <div className="space-y-4">
      <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Simulation: Test Emotional Response</div>
      <div className="grid grid-cols-2 gap-2">
        {emotions.map((e: any) => (
          <button 
            key={e.label}
            onClick={() => onEmotionSelect(e.label)}
            className={cn(
              "py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all",
              currentEmotion === e.label ? "bg-gray-900 text-white border-transparent" : "bg-white text-gray-400 border-gray-100 hover:border-gray-200"
            )}
          >
            {e.label}
          </button>
        ))}
      </div>
    </div>

    <button 
      onClick={() => {
        addLog("Voiceprint extracted. MFCC match confirmed.");
        onVerify();
      }}
      className="w-full py-5 bg-ethiopia-yellow text-gray-900 rounded-[24px] font-black shadow-xl hover:scale-105 transition-transform"
    >
      Complete Authentication
    </button>
  </div>
);

const AnalysisLayer = ({ riskScore }: any) => (
  <div className="text-center space-y-10 py-10">
    <div className="relative inline-block">
      <div className="w-40 h-40 bg-gray-50 rounded-full flex items-center justify-center">
        <Activity size={80} className="text-ethiopia-green animate-pulse" />
      </div>
      <Cpu size={32} className="absolute inset-0 m-auto text-gray-900 animate-spin-slow" />
    </div>
    
    <div className="space-y-4">
      <h4 className="text-3xl font-black text-gray-900 italic tracking-tight">AI Fraud Risk Analysis</h4>
      <p className="text-sm text-gray-400 font-bold uppercase tracking-widest animate-pulse">Computing multi-layer security matrix...</p>
    </div>

    <div className="max-w-xs mx-auto bg-gray-50 p-6 rounded-[32px] border border-gray-100 flex items-center gap-6">
      <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center font-black text-2xl text-ethiopia-green border border-gray-100 italic">
        {riskScore < 10 ? "LOW" : "HIGH"}
      </div>
      <div className="text-left">
         <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Calculated Risk</div>
         <div className="text-xl font-black text-gray-900">{riskScore}% Confidence</div>
      </div>
    </div>
  </div>
);

const SuccessLayer = ({ onReset }: any) => (
  <div className="text-center space-y-8 py-10">
    <motion.div 
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      className="w-32 h-32 bg-ethiopia-green text-white rounded-full flex items-center justify-center mx-auto shadow-[0_20px_50px_rgba(4,136,70,0.3)]"
    >
      <CheckCircle2 size={64} />
    </motion.div>
    
    <div className="space-y-3">
      <h2 className="text-5xl font-black text-gray-900 tracking-tighter leading-tight italic">Welcome, <span className="text-ethiopia-green">Amanuel</span>.</h2>
      <p className="text-gray-500 font-medium">Session authorized. Transactions enabled for 5 minutes.</p>
    </div>

    <div className="flex flex-col gap-4 max-w-sm mx-auto pt-6">
      <button className="py-5 bg-gray-900 text-white rounded-[24px] font-black shadow-xl hover:bg-gray-800 transition-all flex items-center justify-center gap-2">
        Withdraw Cash <ArrowRight size={18} />
      </button>
      <button onClick={onReset} className="py-5 bg-white text-gray-400 border-2 border-gray-100 rounded-[24px] font-bold hover:text-gray-900 transition-all">
        End Session
      </button>
    </div>
  </div>
);

export default ATMSystem;
