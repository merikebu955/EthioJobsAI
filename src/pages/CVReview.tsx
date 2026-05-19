import React, { useState } from "react";
import { 
  Upload, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  Loader2, 
  Plus, 
  Sparkles,
  TrendingUp,
  Brain,
  Search
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { CVFeedback } from "../types";
import { cn } from "../lib/utils";

const CVReview = () => {
  const [cvText, setCvText] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState<CVFeedback | null>(null);
  const [isFocused, setIsFocused] = useState(false);

  const keywords = searchTerm.split(',').map(k => k.trim()).filter(k => k !== "");

  const getHighlightedText = () => {
    if (!cvText) return "";
    let highlighted = cvText.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    
    if (keywords.length === 0) return highlighted;

    keywords.forEach(keyword => {
      if (keyword.length < 2) return;
      const regex = new RegExp(`(${keyword})`, "gi");
      highlighted = highlighted.replace(regex, `<mark class="bg-ethiopia-yellow/50 px-0.5 rounded text-black font-bold ring-1 ring-ethiopia-yellow/20">$1</mark>`);
    });
    return highlighted;
  };

  const matchCount = keywords.length > 0
    ? keywords.reduce((acc, k) => {
        if (k.length < 2) return acc;
        const matches = cvText.toLowerCase().match(new RegExp(k.toLowerCase(), 'g'));
        return acc + (matches ? matches.length : 0);
      }, 0)
    : 0;

  const handleAnalyze = async () => {
    if (!cvText.trim()) return;
    setIsLoading(true);
    try {
      const response = await fetch("/api/analyze-cv", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cvText }),
      });
      const data = await response.json();
      setFeedback(data);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4 flex items-center justify-center gap-3">
          <Sparkles className="text-ethiopia-yellow" /> 
          AI CV Analyzer
        </h1>
        <p className="text-gray-500">
          Get detailed feedback and ATS scores tailored for the Ethiopian market.
        </p>
      </div>

      <div className="bg-white rounded-[32px] p-8 shadow-xl border border-gray-100">
        <div className="mb-6 space-y-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <label className="block text-sm font-bold text-gray-700">Paste your CV content or type it here</label>
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input 
                type="text"
                placeholder="Search in CV..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-xl text-xs focus:ring-2 focus:ring-ethiopia-green focus:outline-none"
              />
              {searchTerm && (
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-ethiopia-green bg-ethiopia-green/10 px-1.5 py-0.5 rounded">
                  {matchCount} {matchCount === 1 ? 'match' : 'matches'}
                </span>
              )}
            </div>
          </div>
          <div className="relative group">
            {searchTerm && !isFocused ? (
              <div 
                onClick={() => setIsFocused(true)}
                className="w-full h-64 p-6 bg-gray-50 border-2 border-gray-100 rounded-[24px] overflow-auto whitespace-pre-wrap text-sm cursor-text hover:border-ethiopia-yellow transition-colors"
                dangerouslySetInnerHTML={{ __html: getHighlightedText() }}
              />
            ) : (
              <textarea
                value={cvText}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                onChange={(e) => setCvText(e.target.value)}
                placeholder="Paste your CV text here..."
                className="w-full h-64 p-6 bg-gray-50 border-2 border-gray-100 rounded-[24px] focus:outline-none focus:border-ethiopia-green transition-colors resize-none text-sm"
              />
            )}
            {searchTerm && !isFocused && (
              <div className="absolute top-4 right-4 text-[10px] font-bold text-gray-400 bg-white/80 backdrop-blur px-2 py-1 rounded shadow-sm opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                Click to edit text
              </div>
            )}
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="flex-1 border-2 border-dashed border-gray-200 rounded-2xl flex items-center justify-center gap-2 text-gray-500 hover:border-ethiopia-green hover:text-ethiopia-green transition-all py-4">
            <Upload size={20} /> Upload PDF/Word
          </button>
          <button 
            onClick={handleAnalyze}
            disabled={isLoading || !cvText}
            className="flex-1 bg-ethiopia-green text-white rounded-2xl font-bold py-4 shadow-lg hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isLoading ? <Loader2 className="animate-spin" /> : <Sparkles size={20} />}
            {isLoading ? "Analyzing..." : "Analyze Now"}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {feedback && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* ATS Score Section */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-1 bg-white p-8 rounded-[32px] border border-gray-100 shadow-lg text-center flex flex-col items-center justify-center">
                <h3 className="text-gray-500 text-sm font-bold mb-4 uppercase tracking-wider">ATS Score</h3>
                <div className="relative w-32 h-32 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-gray-100" />
                    <circle 
                      cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" 
                      strokeDasharray={364.4}
                      strokeDashoffset={364.4 * (1 - feedback.atsScore / 100)}
                      className={cn(
                        "transition-all duration-1000",
                        feedback.atsScore > 80 ? "text-ethiopia-green" : feedback.atsScore > 60 ? "text-ethiopia-yellow" : "text-ethiopia-red"
                      )} 
                    />
                  </svg>
                  <span className="absolute text-3xl font-extrabold">{feedback.atsScore}</span>
                </div>
                <p className="mt-4 text-xs text-gray-400 font-medium italic">
                  *Optimized for Ethiopian recruiters
                </p>
              </div>

              <div className="md:col-span-2 bg-gradient-to-br from-ethiopia-green/10 to-transparent p-8 rounded-[32px] border border-ethiopia-green/10 shadow-sm">
                <h3 className="font-bold flex items-center gap-2 mb-4 text-ethiopia-green">
                  <Brain size={20} /> AI Summary
                </h3>
                <p className="text-sm leading-relaxed text-gray-700 italic">
                  "{feedback.professionalSummary}"
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {feedback.recommendedRoles.map((role, idx) => (
                    <span key={idx} className="bg-white px-3 py-1 rounded-full text-xs font-bold text-gray-600 shadow-sm">
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Strengths */}
              <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-md">
                <h3 className="font-bold text-green-700 flex items-center gap-2 mb-6">
                  <CheckCircle2 size={20} /> Strengths
                </h3>
                <ul className="space-y-4">
                  {feedback.strengths.map((s, i) => (
                    <li key={i} className="flex gap-3 text-sm text-gray-600">
                      <div className="w-5 h-5 bg-green-100 text-green-600 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 size={12} />
                      </div>
                      {s}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Weaknesses/Gap */}
              <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-md">
                <h3 className="font-bold text-red-700 flex items-center gap-2 mb-6">
                  <AlertCircle size={20} /> Areas to Improve
                </h3>
                <ul className="space-y-4">
                  {feedback.weaknesses.map((w, i) => (
                    <li key={i} className="flex gap-3 text-sm text-gray-600">
                      <div className="w-5 h-5 bg-red-100 text-red-600 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                        <AlertCircle size={12} />
                      </div>
                      {w}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Missing Skills */}
            <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-md">
               <h3 className="font-bold flex items-center gap-2 mb-6">
                <Plus className="text-ethiopia-yellow" /> Skills You Should Add
              </h3>
              <div className="flex flex-wrap gap-3">
                {feedback.missingSkills.map((skill, idx) => (
                  <span key={idx} className="bg-gray-100 text-gray-700 px-4 py-2 rounded-xl text-sm font-medium border border-gray-200">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

             {/* Suggestions */}
             <div className="bg-gray-900 text-white p-10 rounded-[40px] shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-ethiopia-green/20 rounded-full blur-3xl" />
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <TrendingUp className="text-ethiopia-green" /> Actionable Tips
                </h3>
                <ul className="space-y-4">
                  {feedback.suggestions.map((tip, i) => (
                    <li key={i} className="flex gap-4 text-gray-300 leading-relaxed text-sm">
                      <span className="text-ethiopia-green font-bold shrink-0">{i+1}.</span>
                      {tip}
                    </li>
                  ))}
                </ul>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CVReview;
