import React, { useState } from "react";
import { 
  MessageSquare, 
  Brain, 
  Lightbulb, 
  Rocket, 
  ChevronRight, 
  Loader2, 
  ArrowLeft,
  ChevronDown
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { InterviewQuestion } from "../types";
import { cn } from "../lib/utils";

const roles = [
  "Software Engineer",
  "Marketing & Sales",
  "Finance & Accounting",
  "Human Resources",
  "Customer Support",
  "Project Management",
  "Data Entry",
  "Graphic Design"
];

const InterviewPrep = () => {
  const [selectedRole, setSelectedRole] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const handleGenerate = async () => {
    if (!selectedRole) return;
    setIsLoading(true);
    setQuestions([]);
    setActiveIdx(null);
    try {
      const response = await fetch("/api/interview-prep", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobRole: selectedRole }),
      });
      const data = await response.json();
      setQuestions(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4 flex items-center justify-center gap-3">
          <Brain className="text-ethiopia-green" /> 
          AI Interview Coach
        </h1>
        <p className="text-gray-500">
          Master your job interviews with tailored questions for Ethiopia's top industries.
        </p>
      </div>

      {!questions.length && !isLoading && (
        <div className="bg-white rounded-[32px] p-10 shadow-xl border border-gray-100 text-center">
          <div className="w-16 h-16 bg-ethiopia-green/10 text-ethiopia-green rounded-2xl flex items-center justify-center mx-auto mb-8">
            <Rocket size={32} />
          </div>
          <h2 className="text-2xl font-bold mb-4">Choose Your Path</h2>
          <p className="text-gray-500 mb-8 max-w-sm mx-auto">
            Select the role you're applying for to generate 5 targetted interview questions and model answers.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
            {roles.map((role) => (
              <button
                key={role}
                onClick={() => setSelectedRole(role)}
                className={cn(
                  "px-6 py-4 rounded-2xl text-sm font-bold transition-all border-2",
                  selectedRole === role 
                    ? "bg-ethiopia-green text-white border-ethiopia-green shadow-lg scale-[1.02]" 
                    : "bg-gray-50 border-gray-100 text-gray-600 hover:border-ethiopia-green/30"
                )}
              >
                {role}
              </button>
            ))}
          </div>

          <button
            onClick={handleGenerate}
            disabled={!selectedRole}
            className="w-full bg-gray-900 text-white rounded-2xl font-bold py-5 hover:bg-ethiopia-green transition-all shadow-xl disabled:opacity-50"
          >
            Generate Questions
          </button>
        </div>
      )}

      {isLoading && (
        <div className="bg-white rounded-[32px] p-20 shadow-xl border border-gray-100 text-center flex flex-col items-center">
          <Loader2 size={48} className="animate-spin text-ethiopia-green mb-6" />
          <h2 className="text-2xl font-bold mb-2">Generating Your Coach...</h2>
          <p className="text-gray-500 italic">Thinking about Ethiopian market specifics...</p>
        </div>
      )}

      {questions.length > 0 && !isLoading && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <button 
              onClick={() => { setQuestions([]); setSelectedRole(""); }}
              className="flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-ethiopia-green transition-colors"
            >
              <ArrowLeft size={16} /> Change Role
            </button>
            <div className="text-sm font-bold text-ethiopia-green bg-ethiopia-green/10 px-4 py-1.5 rounded-full">
              Target Role: {selectedRole}
            </div>
          </div>

          <div className="space-y-4">
            {questions.map((q, idx) => (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                key={idx}
                className="bg-white rounded-[24px] border border-gray-100 shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => setActiveIdx(activeIdx === idx ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <span className="w-8 h-8 rounded-lg bg-gray-900 text-white flex items-center justify-center font-bold text-xs shrink-0">
                      Q{idx + 1}
                    </span>
                    <h3 className="font-bold text-gray-900">{q.question}</h3>
                  </div>
                  <ChevronDown className={cn("transition-transform", activeIdx === idx && "rotate-180")} />
                </button>
                
                <AnimatePresence>
                  {activeIdx === idx && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-8 pt-0 bg-white border-t border-gray-50">
                        <div className="bg-ethiopia-yellow/5 p-6 rounded-2xl border border-ethiopia-yellow/10">
                          <h4 className="flex items-center gap-2 font-bold mb-4 text-gray-800">
                            <Lightbulb size={20} className="text-ethiopia-yellow" /> Model Answer
                          </h4>
                          <p className="text-sm leading-relaxed text-gray-700">
                            {q.sampleAnswer}
                          </p>
                        </div>
                        <div className="mt-4 flex justify-end">
                           <button className="text-xs font-bold text-ethiopia-green flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-ethiopia-green/5">
                            <MessageSquare size={14} /> AI Practice Studio Coming Soon
                           </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>

          <div className="bg-gradient-to-r from-ethiopia-green to-gray-900 p-10 rounded-[40px] text-white flex flex-col md:flex-row items-center justify-between gap-8 mt-12">
            <div>
              <h3 className="text-2xl font-bold mb-2">Want to practice live?</h3>
              <p className="text-gray-300 text-sm">Join our weekly live webinars with HR professionals from Ethiopia's top companies.</p>
            </div>
            <button className="bg-white text-gray-900 font-bold px-8 py-4 rounded-2xl hover:scale-105 transition-transform shrink-0">
              Join Webinar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default InterviewPrep;
