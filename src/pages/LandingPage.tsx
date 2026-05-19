import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { 
  Rocket, 
  ChevronRight, 
  CheckCircle2, 
  ArrowRight, 
  Play, 
  FileCheck, 
  UserRound, 
  Award,
  Zap,
  GraduationCap
} from "lucide-react";
import { TESTIMONIALS, FEATURES } from "../constants/data";
import StatsCounter from "../components/common/StatsCounter";

const LandingPage = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-gray-50 px-4">
        {/* Animated Orbs */}
        <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[600px] h-[600px] bg-ethiopia-green/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[400px] h-[400px] bg-ethiopia-yellow/5 rounded-full blur-3xl" />
        
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-ethiopia-green/10 text-ethiopia-green px-4 py-2 rounded-full text-sm font-bold mb-6">
              <Zap size={16} /> 
              <span>AI-Powered Career Platform for Ethiopia</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
              Build Your Career <br />
              <span className="text-ethiopia-green">with AI Precision</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-lg leading-relaxed">
              EthioJobs AI Coach uses state-of-the-art artificial intelligence to help 
              Ethiopian students and graduates land their dream jobs with professional 
              CVs and interview prep.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/dashboard/cv-review"
                className="bg-gray-900 text-white px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-ethiopia-green transition-all shadow-xl group"
              >
                Upload CV <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/dashboard/interview"
                className="bg-white border-2 border-gray-200 px-8 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:border-ethiopia-green hover:text-ethiopia-green transition-all shadow-sm"
              >
                Practice Interview <Play size={18} />
              </Link>
            </div>
            <div className="mt-8 flex items-center gap-6">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <img key={i} src={`https://i.pravatar.cc/100?u=user${i}`} className="w-10 h-10 rounded-full border-2 border-white shadow-md" alt="User" />
                ))}
              </div>
              <p className="text-sm text-gray-500 font-medium">
                <span className="text-gray-900 font-bold">1,000+</span> Graduates already hired
              </p>
            </div>
          </motion.div>

          {/* Hero Image/Card Stack */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="relative z-10 bg-white p-8 rounded-[40px] shadow-2xl border border-gray-100 rotate-2">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center">
                    <UserRound size={32} className="text-gray-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">Amanuel Solomon</h3>
                    <p className="text-sm text-gray-500">Addis Ababa University</p>
                  </div>
                </div>
                <div className="bg-green-50 text-green-600 px-3 py-1 rounded-full text-xs font-bold font-mono">
                  ATS Score: 85
                </div>
              </div>
              
              <div className="space-y-4 mb-8">
                <div className="h-3 bg-gray-100 rounded-full w-full overflow-hidden">
                  <div className="h-full bg-ethiopia-green w-4/5" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-4 rounded-2xl">
                    <p className="text-xs text-gray-400 mb-1">Missing Skills</p>
                    <div className="flex flex-wrap gap-1">
                      <span className="text-[10px] bg-red-100 text-red-600 px-2 py-0.5 rounded-full">React</span>
                      <span className="text-[10px] bg-red-100 text-red-600 px-2 py-0.5 rounded-full">T-SQL</span>
                    </div>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-2xl">
                    <p className="text-xs text-gray-400 mb-1">Recommended</p>
                    <p className="text-[10px] font-bold text-gray-700">Fullstack Web Dev</p>
                  </div>
                </div>
              </div>

              <div className="bg-ethiopia-yellow/10 p-6 rounded-3xl border border-ethiopia-yellow/20">
                <div className="flex items-center gap-2 mb-2 text-ethiopia-yellow-800">
                  <Award size={18} />
                  <span className="font-bold text-sm">AI Recommendation</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed italic">
                  "Based on your 4.0 GPA from AAU, you should focus on developing 
                  practical industry projects to increase your employability..."
                </p>
              </div>
            </div>
            
            {/* Background elements for depth */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 h-4/5 bg-ethiopia-green/20 rounded-[40px] -rotate-6 -z-10 blur-2xl" />
            <div className="absolute top-10 -left-6 w-24 h-24 bg-white rounded-2xl shadow-xl flex items-center justify-center rotate-12">
              <FileCheck size={40} className="text-ethiopia-green" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <h3 className="text-4xl font-extrabold text-gray-900 mb-2">5,000+</h3>
            <p className="text-sm text-gray-500 font-medium">CVs Analyzed</p>
          </div>
          <div className="text-center">
            <h3 className="text-4xl font-extrabold text-gray-900 mb-2">20+</h3>
            <p className="text-sm text-gray-500 font-medium">Ethiopian Universities</p>
          </div>
          <div className="text-center">
            <h3 className="text-4xl font-extrabold text-gray-900 mb-2">85%</h3>
            <p className="text-sm text-gray-500 font-medium">Interview Success Rate</p>
          </div>
          <div className="text-center">
            <h3 className="text-4xl font-extrabold text-gray-900 mb-2">24/7</h3>
            <p className="text-sm text-gray-500 font-medium">AI Support</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gray-50 px-4">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Powerful Features for Your Success</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We provide all the tools you need to transition from student to professional in Ethiopia.
          </p>
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((feature, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 hover:shadow-2xl transition-all"
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white mb-6 shadow-lg`}>
                <Rocket size={28} />
              </div>
              <h4 className="text-xl font-bold mb-4">{feature.title}</h4>
              <p className="text-sm text-gray-500 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Academy Section */}
      <section className="py-24 bg-gray-900 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-ethiopia-green/10 rounded-full blur-[120px] -mr-48 -mt-48" />
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 relative z-10 text-white">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-ethiopia-green/20 text-ethiopia-green rounded-full text-xs font-black uppercase tracking-widest shadow-sm">
              <GraduationCap size={16} /> EthioJobs Academy
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
              Learn the Skills to <span className="text-ethiopia-green italic">Lead the Industry.</span>
            </h2>
            <p className="text-xl text-gray-400 leading-relaxed max-w-xl">
              Don't just apply for jobs—become the candidate that everyone wants to hire. 
              Our industry-led academy bridges the gap between graduation and employment.
            </p>
            <div className="grid grid-cols-2 gap-6">
              {[
                { label: "Project-Based", sub: "Build real apps" },
                { label: "Expert Mentors", sub: "Senior devs" },
                { label: "Job Guarantee", sub: "Priority hiring" },
                { label: "Global Certs", sub: "Recognized" }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="text-ethiopia-green shrink-0 mt-1" size={18} />
                  <div>
                    <h4 className="font-bold text-white text-sm">{item.label}</h4>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest font-black">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link
              to="/academy"
              className="inline-flex items-center gap-4 px-10 py-5 bg-white text-gray-900 rounded-3xl font-black text-xl hover:bg-ethiopia-green hover:text-white transition-all shadow-2xl mt-4"
            >
              Explore Academy <ArrowRight />
            </Link>
          </div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square bg-gray-800 rounded-[60px] overflow-hidden border-[10px] border-white/10 shadow-2xl relative group">
               <img 
                 src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800" 
                 className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700" 
                 alt="Coding Academy" 
               />
               <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
               <div className="absolute bottom-10 left-10 right-10 flex justify-between items-end">
                  <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20 flex items-center gap-4">
                    <div className="p-3 bg-ethiopia-yellow rounded-xl">
                      <Zap size={24} className="text-gray-900" />
                    </div>
                    <div>
                      <div className="text-white font-black">Next cohort starts soon</div>
                      <div className="text-white/60 text-xs uppercase tracking-widest font-bold">Limited Slots</div>
                    </div>
                  </div>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white px-4">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Graduates ❤️ EthioJobs AI</h2>
          <p className="text-gray-600">Hear from those who've transformed their careers using our platform.</p>
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <div key={idx} className="bg-gray-50 p-8 rounded-[32px] border border-gray-100 relative">
              <div className="flex items-center gap-4 mb-6">
                <img src={t.avatar} className="w-12 h-12 rounded-full bg-white p-1" alt={t.name} />
                <div>
                  <h5 className="font-bold text-sm">{t.name}</h5>
                  <p className="text-[10px] text-gray-500">{t.role} • {t.university}</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 font-medium leading-relaxed italic">
                "{t.content}"
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto bg-gradient-to-br from-gray-900 to-black rounded-[48px] p-12 text-center text-white relative overflow-hidden">
          {/* Decorative Accents */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-ethiopia-green/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-ethiopia-red/20 rounded-full blur-3xl" />
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Accelerate Your Career?</h2>
            <p className="text-gray-400 mb-10 max-w-xl mx-auto">
              Join thousands of Ethiopian students and graduates who are landing 
              better jobs with our AI-powered guidance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/dashboard"
                className="bg-ethiopia-green text-white px-10 py-5 rounded-2xl font-extrabold text-lg hover:scale-105 transition-transform shadow-2xl"
              >
                Get Started for Free
              </Link>
              <Link
                to="/contact"
                className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-5 rounded-2xl font-extrabold text-lg hover:bg-white/20 transition-all"
              >
                Contact Support
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
