import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Code2, 
  Terminal, 
  Layers, 
  Cpu, 
  Award, 
  Users, 
  CheckCircle, 
  ChevronRight, 
  Play, 
  Star,
  Quote,
  Zap,
  Globe,
  Plus,
  Minus,
  ArrowRight,
  Rocket,
  ShieldCheck
} from "lucide-react";
import { cn } from "../lib/utils";

const Academy = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const courses = [
    {
      title: "Full-Stack Web Development",
      description: "Master React, Node.js, and modern cloud architecture to build production-scale apps.",
      curriculum: ["React & Next.js", "Node.js & Express", "PostgreSQL", "AWS Deployment"],
      duration: "6 Months",
      level: "Beginner to Pro",
      icon: <Code2 className="text-orange-500" size={32} />,
      color: "bg-orange-50",
      price: "12,000 ETB",
      popular: true
    },
    {
      title: "Data Science & AI",
      description: "Learn Python, Machine Learning, and Big Data analysis tailored for the Ethiopian market.",
      curriculum: ["Python for Data", "Machine Learning", "Neural Networks", "Data Viz"],
      duration: "4 Months",
      level: "Intermediate",
      icon: <Cpu className="text-blue-500" size={32} />,
      color: "bg-blue-50",
      price: "10,500 ETB"
    },
    {
      title: "Mobile App Development",
      description: "Build cross-platform mobile experiences with React Native and Flutter.",
      curriculum: ["React Native", "Flutter/Dart", "Firebase Auth", "App Store Logic"],
      duration: "5 Months",
      level: "Beginner",
      icon: <Terminal className="text-green-500" size={32} />,
      color: "bg-green-50",
      price: "11,000 ETB"
    },
    {
      title: "Cybersecurity Basics",
      description: "Protect systems and networks with industry-standard security protocols.",
      curriculum: ["Network Security", "Ethical Hacking", "Cloud Security", "OWASP Top 10"],
      duration: "3 Months",
      level: "Advanced",
      icon: <Layers className="text-purple-500" size={32} />,
      color: "bg-purple-50",
      price: "9,000 ETB"
    }
  ];

  const testimonials = [
    {
      name: "Abel Tesfaye",
      role: "Software Engineer at Safaricom",
      text: "The academy didn't just teach me code; they taught me how to think like an engineer. Within 2 months of graduation, I landed my dream role.",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100&h=100"
    },
    {
      name: "Selamawit Kebede",
      role: "Frontend Lead at CBE",
      text: "Coming from a non-tech background, the mentorship here was life-changing. The projects we built are what won over my interviewers.",
      img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100&h=100"
    }
  ];

  const faqs = [
    {
      question: "Do I need prior coding experience?",
      answer: "Not for our beginner tracks! We start from the absolute basics. For intermediate and advanced tracks, we do have a short assessment to ensure you're in the right place."
    },
    {
      question: "Is the scholarship fully funded?",
      answer: "We offer both full and partial scholarships based on merit and financial need. Applications open twice a year in June and December."
    },
    {
      question: "Are the classes online or in-person?",
      answer: "We offer a hybrid model. Most lectures are accessible online, but we have weekly in-person networking and hackathon sessions at our Addis Ababa hub."
    },
    {
      question: "Does the academy guarantee a job?",
      answer: "While we don't 'guarantee' jobs, 90% of our graduates land a role within 6 months. We provide direct hiring pipelines to Safaricom, Ethio Telecom, and major banks."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Announcement Banner */}
      <div className="bg-ethiopia-yellow py-3 px-4 text-center sticky top-20 z-40 shadow-sm">
        <p className="text-xs md:text-sm font-black text-gray-900 tracking-tight flex items-center justify-center gap-2">
          <Zap size={16} fill="currentColor" /> 
          SUMMER 2026 SCHOLARSHIPS ARE NOW OPEN! <span className="underline cursor-pointer">LEARN MORE & APPLY</span>
        </p>
      </div>

      {/* Hero Section */}
      <section className="relative pt-24 pb-32 px-4 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[700px] bg-ethiopia-green/10 blur-[140px] rounded-full -z-10" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-10"
          >
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-900 text-white rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-xl">
                <Star size={14} className="text-ethiopia-yellow" /> Ethiopia's Premier Tech Academy
              </div>
              <h1 className="text-5xl md:text-8xl font-black text-gray-900 leading-[0.95] tracking-tighter">
                Become a <span className="text-ethiopia-green italic">Job-Ready</span> Developer.
              </h1>
              <p className="text-xl text-gray-500 max-w-xl leading-relaxed font-medium">
                Master the skills that top Ethiopian employers demand. Real projects, 
                1-on-1 mentorship, and a guaranteed path to your first tech role.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-5">
              <button className="px-10 py-6 bg-ethiopia-green text-white rounded-[24px] font-black text-lg hover:bg-gray-900 transition-all shadow-2xl hover:scale-105 active:scale-95">
                Apply for Scholarship
              </button>
              <button className="px-10 py-6 bg-white text-gray-900 border-2 border-gray-100 rounded-[24px] font-black text-lg hover:border-ethiopia-green transition-all flex items-center justify-center gap-3 shadow-sm">
                <Play size={20} fill="currentColor" /> View Curriculum
              </button>
            </div>
            
            <div className="flex flex-wrap items-center gap-10 pt-4 divide-x divide-gray-100 italic">
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <img key={i} src={`https://i.pravatar.cc/100?u=${i+10}`} className="w-10 h-10 rounded-full border-2 border-white shadow-sm ring-1 ring-gray-100" alt="Student" />
                  ))}
                </div>
                <div className="text-xs">
                  <div className="font-black text-gray-900">2,500+ Graduates</div>
                  <div className="text-gray-400">Since 2021</div>
                </div>
              </div>
              <div className="pl-10 space-y-1">
                <div className="flex text-ethiopia-yellow gap-0.5">
                  {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <div className="text-xs font-black text-gray-900 uppercase tracking-widest leading-none">4.9/5 Student Rating</div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="relative lg:block hidden"
          >
            <div className="relative aspect-[4/5] bg-gray-100 rounded-[80px] overflow-hidden border-[12px] border-white shadow-2xl skew-y-3 hover:skew-y-0 transition-all duration-700">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200" 
                className="w-full h-full object-cover scale-110 hover:scale-100 transition-transform duration-1000" 
                alt="Academy Experience" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent" />
              
              <div className="absolute top-10 right-10 bg-white p-5 rounded-3xl shadow-2xl flex items-center gap-4 animate-bounce">
                <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center">
                  <Globe className="text-green-600" size={24} />
                </div>
                <div>
                  <div className="text-[10px] uppercase font-black text-gray-400 tracking-widest">Global Talent</div>
                  <div className="text-sm font-black text-gray-900">Remote Opportunities</div>
                </div>
              </div>

              <div className="absolute bottom-10 left-10 right-10">
                <div className="bg-white/10 backdrop-blur-xl p-8 rounded-[40px] border border-white/20 space-y-4">
                  <div className="flex justify-between items-center">
                    <div className="text-white font-black text-lg">Next Cohort: June 2026</div>
                    <div className="px-3 py-1 bg-ethiopia-yellow text-gray-900 rounded-full text-[10px] font-black uppercase">Filling Fast</div>
                  </div>
                  <div className="flex gap-2">
                    {[1,2,3,4,5,6].map(i => <div key={i} className={cn("h-1 flex-1 rounded-full", i < 5 ? "bg-ethiopia-green" : "bg-white/20")} />)}
                  </div>
                  <div className="text-white/60 text-xs font-bold uppercase tracking-widest">85% Capacity Reached</div>
                </div>
              </div>
            </div>
            
            {/* Background elements */}
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-ethiopia-yellow/20 blur-[80px] rounded-full -z-10" />
            <div className="absolute -top-10 -left-10 w-48 h-48 bg-ethiopia-green/20 blur-[80px] rounded-full -z-10" />
          </motion.div>
        </div>
      </section>

      {/* Partner Logos */}
      <section className="py-16 bg-white border-y border-gray-50">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-10">
          <p className="text-[10px] font-black uppercase text-gray-400 tracking-[0.3em]">Where our graduates work</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all">
             <div className="text-2xl font-black text-gray-900 italic">Safaricom</div>
             <div className="text-2xl font-black text-gray-900">CBE</div>
             <div className="text-2xl font-black text-gray-900 tracking-tighter uppercase">EthioTelecom</div>
             <div className="text-2xl font-black text-gray-900">Abyssinia</div>
             <div className="text-2xl font-black text-gray-900">Zemen Bank</div>
          </div>
        </div>
      </section>

      {/* Why We Are Different */}
      <section className="py-32 bg-gray-50 px-4">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-24 items-center">
          <div className="lg:w-1/2 space-y-12">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-6xl font-black text-gray-900 leading-[1.1] tracking-tight">
                Designed for the <span className="italic">Ethiopian</span> Context.
              </h2>
              <p className="text-lg text-gray-500 leading-relaxed max-w-xl">
                We've adapted the world's best tech bootcamp models to meet local 
                infrastructure realities and market needs.
              </p>
            </div>
            
            <div className="space-y-8">
              {[
                { title: "Localized Mentorship", desc: "Learn from seniors currently leading teams at Safaricom Technical, Telebirr, and international startups.", icon: <Users className="text-ethiopia-green" /> },
                { title: "Internet-First Architecture", desc: "Optimized learning platform that works flawlessly even with low bandwidth or offline modes.", icon: <Globe className="text-ethiopia-yellow" /> },
                { title: "Language Support", desc: "Core concepts explained in Amharic & translation support for complex technical jargon.", icon: <Code2 className="text-ethiopia-green" /> },
                { title: "Direct Placement", desc: "Exclusive monthly hiring events where partners interview our top 15% before they hit the open market.", icon: <CheckCircle className="text-ethiopia-green" /> }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-6 group">
                  <div className="w-14 h-14 bg-white rounded-3xl flex-shrink-0 flex items-center justify-center group-hover:scale-110 transition-transform shadow-xl border border-gray-100">
                    {item.icon}
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-black text-gray-900 uppercase tracking-tight text-lg">{item.title}</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 relative">
            <div className="grid grid-cols-2 gap-6 relative z-10">
              <div className="space-y-6 mt-12">
                <div className="bg-ethiopia-green p-10 rounded-[50px] text-white shadow-2xl">
                  <div className="text-5xl font-black mb-3">92%</div>
                  <div className="text-xs opacity-70 uppercase tracking-widest font-black">Success Rate</div>
                </div>
                <div className="bg-gray-900 p-10 rounded-[50px] text-white shadow-2xl">
                  <div className="text-4xl font-black mb-3">350+</div>
                  <div className="text-xs opacity-70 uppercase tracking-widest font-black">Hiring Partners</div>
                </div>
              </div>
              <div className="space-y-6">
                <div className="bg-ethiopia-yellow p-10 rounded-[50px] text-gray-900 shadow-2xl">
                  <div className="text-5xl font-black mb-3">ETB 2M+</div>
                  <div className="text-xs opacity-70 uppercase tracking-widest font-black">Scholarships given</div>
                </div>
                <div className="bg-white p-10 rounded-[50px] text-gray-900 shadow-2xl border border-gray-100">
                  <div className="text-4xl font-black mb-3 text-ethiopia-green">#1</div>
                  <div className="text-xs text-gray-400 uppercase tracking-widest font-black">Tech Bootcam Rank</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Catalog */}
      <section className="py-32 bg-white px-4" id="programs">
        <div className="max-w-7xl mx-auto space-y-20">
          <div className="flex flex-col md:flex-row justify-between items-end gap-10">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tight leading-none">
                The Career Tracks.
              </h2>
              <p className="text-gray-500 text-lg">Rigorous training programs built for 2026 requirements.</p>
            </div>
            <div className="hidden md:flex gap-4">
              <div className="px-6 py-3 bg-gray-50 rounded-2xl text-xs font-black uppercase tracking-widest cursor-pointer hover:bg-gray-100 italic">Filter: All</div>
              <div className="px-6 py-3 bg-gray-50 rounded-2xl text-xs font-black uppercase tracking-widest cursor-pointer hover:bg-gray-100 italic">Filter: Web</div>
              <div className="px-6 py-3 bg-gray-50 rounded-2xl text-xs font-black uppercase tracking-widest cursor-pointer hover:bg-gray-100 italic">Filter: Data</div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
            {courses.map((course, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={cn(
                  "relative bg-white rounded-[48px] p-10 border-2 transition-all duration-500 group flex flex-col justify-between h-full hover:shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] hover:-translate-y-2",
                  course.popular ? "border-ethiopia-green/20 ring-4 ring-ethiopia-green/5" : "border-gray-50"
                )}
              >
                {course.popular && (
                  <div className="absolute top-0 right-10 -translate-y-1/2 bg-ethiopia-green text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
                    Most Popular
                  </div>
                )}
                
                <div className="space-y-8">
                  <div className={cn("w-16 h-16 rounded-[24px] flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm", course.color)}>
                    {course.icon}
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-2xl font-black text-gray-900 leading-tight group-hover:text-ethiopia-green transition-colors">{course.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed font-medium">{course.description}</p>
                  </div>

                  <div className="space-y-3">
                    <div className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Sneak Peek</div>
                    <div className="flex flex-wrap gap-1.5">
                      {course.curriculum.map(tag => (
                        <span key={tag} className="px-3 py-1.5 bg-gray-50 text-gray-600 rounded-xl text-[9px] font-bold border border-gray-100">{tag}</span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 py-2 border-y border-gray-50">
                    <div className="text-xs font-black text-gray-900 flex flex-col">
                      <span className="text-[8px] uppercase text-gray-400">Duration</span>
                      {course.duration}
                    </div>
                    <div className="h-6 w-px bg-gray-100" />
                    <div className="text-xs font-black text-gray-900 flex flex-col">
                      <span className="text-[8px] uppercase text-gray-400">Level</span>
                      {course.level}
                    </div>
                  </div>
                </div>

                <div className="mt-10 space-y-4">
                  <div className="flex justify-between items-baseline">
                    <span className="text-[10px] uppercase font-black text-gray-400">Tuition</span>
                    <div className="text-xl font-black text-gray-900 italic">{course.price}</div>
                  </div>
                  <button className="w-full py-5 bg-gray-900 text-white rounded-[24px] font-black flex items-center justify-center gap-2 group-hover:bg-ethiopia-green transition-all shadow-xl">
                    Enroll Now <ArrowRight size={18} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Graduate Success */}
      <section className="py-32 bg-gray-900 px-4">
        <div className="max-w-7xl mx-auto space-y-24">
          <div className="text-center space-y-4">
            <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight">Our Proof is in the <span className="italic text-ethiopia-green underline underline-offset-8">Results.</span></h2>
            <p className="text-gray-400 uppercase text-xs font-black tracking-[0.3em] max-w-xl mx-auto">Join the ranks of Ethiopia's tech elite</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {testimonials.map((t, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: idx === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white/5 border border-white/10 p-12 rounded-[56px] space-y-8 backdrop-blur-sm relative group hover:bg-white/10 transition-colors"
              >
                <div className="absolute top-10 right-10">
                  <Quote className="text-ethiopia-green opacity-20 group-hover:opacity-100 transition-opacity" size={60} />
                </div>
                <p className="text-white text-xl md:text-2xl leading-relaxed font-medium italic relative z-10">"{t.text}"</p>
                <div className="flex items-center gap-5 pt-4">
                  <div className="relative">
                    <img src={t.img} className="w-16 h-16 rounded-full border-2 border-ethiopia-green shadow-2xl object-cover" alt={t.name} />
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-ethiopia-yellow rounded-full flex items-center justify-center border-2 border-gray-900">
                      <CheckCircle size={12} className="text-gray-900" />
                    </div>
                  </div>
                  <div>
                    <div className="font-black text-white text-lg leading-none mb-1">{t.name}</div>
                    <div className="text-ethiopia-green text-sm font-bold uppercase tracking-widest">{t.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <button className="text-white flex items-center gap-2 mx-auto font-black uppercase text-sm tracking-widest hover:text-ethiopia-green transition-colors group">
              See all 300+ graduate stories <ChevronRight size={18} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-32 bg-white px-4">
        <div className="max-w-3xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-black text-gray-900 tracking-tight">Questions for us?</h2>
            <p className="text-gray-400 uppercase text-xs font-black tracking-widest">Wait, we know what you're thinking...</p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div 
                key={idx}
                className={cn(
                  "border-2 rounded-[32px] overflow-hidden transition-all duration-300",
                  activeFaq === idx ? "border-ethiopia-green/30 bg-ethiopia-green/5 shadow-sm" : "border-gray-50 hover:border-gray-100"
                )}
              >
                <button 
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-8 text-left group"
                >
                  <span className={cn("text-lg font-black transition-colors px-1", activeFaq === idx ? "text-ethiopia-green" : "text-gray-900")}>
                    {faq.question}
                  </span>
                  <div className={cn("w-10 h-10 rounded-full flex items-center justify-center transition-all", activeFaq === idx ? "bg-ethiopia-green text-white rotate-180" : "bg-gray-50 text-gray-400 group-hover:bg-gray-100")}>
                    {activeFaq === idx ? <Minus size={20} /> : <Plus size={20} />}
                  </div>
                </button>
                <AnimatePresence>
                  {activeFaq === idx && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-8 pb-8 text-gray-500 font-medium leading-relaxed max-w-2xl">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Project Banner */}
      <section className="py-24 bg-gray-50 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-[60px] p-12 md:p-20 shadow-2xl border border-gray-100 flex flex-col lg:flex-row items-center gap-16 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-ethiopia-green/5 blur-[80px] -mr-32 -mt-32" />
            
            <div className="lg:w-3/5 space-y-8 relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-full text-[10px] font-black uppercase tracking-widest">
                <Rocket size={14} className="text-ethiopia-yellow" /> Featured Capstone Project
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tighter leading-[0.95]">
                AI Smart ATM <br /><span className="text-ethiopia-green italic">Security System.</span>
              </h2>
              <p className="text-lg text-gray-500 font-medium leading-relaxed max-w-xl">
                See what our students build. This multi-layer biometric platform 
                features face recognition, voiceprint ID, and real-time fraud scoring.
              </p>
              <div className="flex flex-wrap gap-4">
                 {["TensorFlow.js", "Biometrics", "Node.js", "React"].map(tag => (
                   <span key={tag} className="px-4 py-2 bg-gray-50 rounded-xl text-xs font-black text-gray-400 border border-gray-100">{tag}</span>
                 ))}
              </div>
              <a 
                href="/dashboard/labs"
                className="inline-flex items-center gap-3 px-10 py-5 bg-ethiopia-green text-white rounded-3xl font-black text-lg hover:bg-gray-900 transition-all shadow-xl"
              >
                Try Interactive Demo <ArrowRight />
              </a>
            </div>

            <div className="lg:w-2/5 relative">
               <div className="aspect-square bg-gray-100 rounded-[48px] overflow-hidden border-[12px] border-white shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-700">
                  <div className="absolute inset-0 bg-gradient-to-br from-ethiopia-green/20 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                     <ShieldCheck size={120} className="text-ethiopia-green opacity-20" />
                  </div>
                  <div className="absolute bottom-8 left-8 right-8">
                     <div className="bg-white/80 backdrop-blur-xl p-6 rounded-[32px] border border-white space-y-3">
                        <div className="flex justify-between items-center">
                           <div className="text-xs font-black text-gray-400 uppercase tracking-widest">Auth Reliability</div>
                           <div className="text-sm font-black text-ethiopia-green">99.98%</div>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                           <div className="h-full bg-ethiopia-green w-[99%]" />
                        </div>
                     </div>
                  </div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modern CTA */}
      <section className="py-32 bg-white px-4">
        <div className="max-w-6xl mx-auto bg-gray-900 rounded-[80px] p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-96 h-96 bg-ethiopia-green/20 blur-[120px] -mr-48 -mt-48" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-ethiopia-yellow/10 blur-[120px] -ml-48 -mb-48" />
          
          <div className="relative z-10 space-y-12">
            <div className="space-y-6">
              <h2 className="text-5xl md:text-8xl font-black tracking-tight leading-[0.9] italic">
                The Future is <span className="text-ethiopia-green">Built</span> by You.
              </h2>
              <p className="text-xl md:text-2xl opacity-70 max-w-2xl mx-auto font-medium">
                Applications for the Summer 2026 cohort close in 14 days. 
                Claim your scholarship early to secure your spot.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button className="px-12 py-7 bg-ethiopia-green text-white rounded-[32px] font-black text-2xl hover:bg-white hover:text-ethiopia-green transition-all shadow-2xl hover:scale-105">
                Apply Now
              </button>
              <div className="text-sm font-black text-gray-400 uppercase tracking-widest italic animate-pulse">
                Hurry! 12 spots left
              </div>
            </div>
            
            <div className="pt-8 flex flex-wrap justify-center gap-8 text-[10px] font-black uppercase tracking-[0.2em] opacity-40">
              <div className="flex items-center gap-2"><CheckCircle size={14} /> 6 Months Duration</div>
              <div className="flex items-center gap-2"><CheckCircle size={14} /> Job Support</div>
              <div className="flex items-center gap-2"><CheckCircle size={14} /> Global Cert</div>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Mobile CTA (Mobile Only) */}
      <div className="lg:hidden fixed bottom-6 left-6 right-6 z-50 animate-in slide-in-from-bottom-20 duration-1000">
        <button className="w-full py-5 bg-ethiopia-green text-white rounded-[24px] font-black shadow-2xl flex items-center justify-center gap-2 border-2 border-white/20 backdrop-blur-md">
          Enroll Now <ChevronRight size={18} />
        </button>
      </div>

      {/* Footer Branding */}
      <footer className="py-20 bg-white px-4 border-t border-gray-50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gray-900 rounded-xl flex items-center justify-center">
              <Code2 className="text-ethiopia-green" size={24} />
            </div>
            <span className="text-xl font-black text-gray-900 tracking-tighter">EthioJobs Academy</span>
          </div>
          <div className="flex gap-8 text-xs font-black text-gray-400 uppercase tracking-widest">
            <span className="hover:text-gray-900 cursor-pointer transition-colors">Curriculum</span>
            <span className="hover:text-gray-900 cursor-pointer transition-colors">Mentors</span>
            <span className="hover:text-gray-900 cursor-pointer transition-colors">Scholarship</span>
            <span className="hover:text-gray-900 cursor-pointer transition-colors">Login</span>
          </div>
          <div className="text-[10px] font-bold text-gray-300">© 2026 EthioJobs Academy. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
};

export default Academy;
