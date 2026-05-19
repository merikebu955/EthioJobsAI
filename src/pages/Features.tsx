import React from "react";
import { 
  FileSearch, 
  MessageSquare, 
  Target, 
  TrendingUp, 
  Award, 
  BrainCircuit,
  Zap,
  ShieldCheck,
  Globe
} from "lucide-react";
import { motion } from "motion/react";

const featureList = [
  {
    title: "AI CV Analysis",
    des: "Upload your CV and get instant feedback on ATS compatibility, missing skills, and structural improvements based on Ethiopian industry standards.",
    icon: FileSearch,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Interview Prep",
    des: "Practice with AI-generated behavioral and technical questions specific to the Ethiopian job market and top companies in Addis.",
    icon: MessageSquare,
    color: "bg-green-100 text-green-600",
  },
  {
    title: "Skill Gap Detection",
    des: "Identify exactly which skills you need to develop to land your dream job in Ethiopia's growing industries like Tech, Finance, and Marketing.",
    icon: Target,
    color: "bg-red-100 text-red-600",
  },
  {
    title: "Career Tracking",
    des: "Monitor your preparation progress with beautiful charts and data-driven insights into your job readiness score.",
    icon: TrendingUp,
    color: "bg-yellow-100 text-yellow-600",
  },
  {
    title: "AI Career Assistant",
    des: "Chat 24/7 with our AI career coach that knows the Ethiopian market inside and out. Ask anything about salaries or trends.",
    icon: BrainCircuit,
    color: "bg-purple-100 text-purple-600",
  },
  {
    title: "Certificate of Readiness",
    des: "Complete all preparation modules to earn a digital badge that proves you are prepared for high-impact roles.",
    icon: Award,
    color: "bg-orange-100 text-orange-600",
  },
];

const Features = () => {
  return (
    <div className="pt-32 pb-24 px-4 bg-gray-50/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-ethiopia-green/10 text-ethiopia-green px-4 py-2 rounded-full text-sm font-extrabold mb-6"
          >
            <Zap size={16} /> Cutting Edge Tools
          </motion.div>
          <h2 className="text-5xl font-bold mb-6">Designed for Ethiopian Excellence</h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Our platform combines localized insights with global AI capabilities to give you 
            the best possible chance at career success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featureList.map((f, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="bg-white p-10 rounded-[32px] shadow-sm border border-gray-100 group hover:shadow-xl transition-all"
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${f.color}`}>
                <f.icon size={28} />
              </div>
              <h3 className="text-xl font-bold mb-4">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-8">
                {f.des}
              </p>
               <div className="h-1 text-xs font-bold text-gray-400 group-hover:text-ethiopia-green transition-colors flex items-center gap-2">
                Learn more <Globe size={12} />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 bg-gray-900 rounded-[48px] p-12 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-ethiopia-green/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-8 flex items-center gap-4">
                <ShieldCheck className="text-ethiopia-green" /> Why Choose Us?
              </h2>
              <div className="space-y-6">
                {[
                  "Localized datasets for Ethiopia's top 50 companies",
                  "Support for both local and international application standards",
                  "Free forever for students from public universities",
                  "Privacy-first data handling policies"
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4 items-start">
                    <div className="w-6 h-6 bg-ethiopia-green/20 text-ethiopia-green rounded-full flex items-center justify-center shrink-0 mt-1">
                      <Zap size={14} />
                    </div>
                    <span className="text-gray-300 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[32px] p-8 mt-8 lg:mt-0">
                <div className="flex items-center gap-2 mb-6 text-ethiopia-yellow">
                  <BrainCircuit size={32} />
                  <span className="font-bold text-2xl">Smart Engine</span>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between text-xs font-bold text-gray-400 mb-1">
                    <span>Processing Capacity</span>
                    <span>99.9%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-ethiopia-green w-[99.9%]" />
                  </div>
                  <p className="text-xs text-gray-400 leading-relaxed italic mt-4">
                    "Our AI models are continuously trained on thousands of successful 
                    resumes and job descriptions specific to the East African region."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Features;
