import React, { useState } from "react";
import { User, Briefcase, Code, Send, Github, Linkedin, Mail, Phone, Download, ExternalLink, Globe, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { PortfolioData } from "../types";

const PortfolioBuilder = () => {
  const [data, setData] = useState<PortfolioData>({
    name: "Merikebu Gashu",
    role: "Full Stack Developer | Tech Creator | IT Student",
    about: "IT student and passionate full-stack developer based in Dila, Ethiopia, with a flair for web development, graphic design, and digital solutions. I combine technical skills with creative thinking, delivering top-quality digital solutions. Open for freelance gigs, collaborations, startup support, and funding opportunities.",
    skills: ["HTML", "CSS", "JavaScript", "C#", ".NET", "React", "Graphic Design", "UI/UX", "Video Content Creation", "Digital Marketing", "Branding"],
    projects: [
      {
        title: "EthioJob Assistant",
        description: "An AI-powered job search and recruitment platform specifically designed for the Ethiopian market.",
        tags: ["React", "Firebase", "Gemini API"],
        link: "#"
      },
      {
        title: "Merinova WebTech",
        description: "My personal digital solutions brand focusing on web development and graphic design services.",
        tags: ["Branding", "Web Design", "Creative"],
        link: "https://www.youtube.com/@MerinovaWebTech"
      }
    ],
    contact: {
      email: "merikebgashu@gmail.com",
      phone: "+251 900 000 000",
      linkedin: "linkedin.com/in/merikeb-gashu",
      github: "github.com/merikebu",
      youtube: "youtube.com/@MerinovaWebTech",
      telegram: "t.me/MerinovaComputer",
      upwork: "upwork.com/freelancers/~01982b08951fe9715c..."
    }
  });

  const [previewMode, setPreviewMode] = useState(false);

  if (previewMode) {
    return (
      <div className="bg-[#0a0a0a] text-white min-h-screen -m-8 p-8 overflow-x-hidden font-sans">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-white/5 py-4">
          <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
            <span className="text-xl font-black tracking-tighter text-ethiopia-green">{data.name.split(' ')[0]}.</span>
            <div className="flex gap-8 text-sm font-bold text-gray-400">
              <button className="hover:text-white transition-colors">Home</button>
              <button className="hover:text-white transition-colors">About</button>
              <button className="hover:text-white transition-colors">Projects</button>
              <button className="hover:text-white transition-colors">Contact</button>
              <button 
                onClick={() => setPreviewMode(false)}
                className="text-ethiopia-green border border-ethiopia-green/20 px-4 py-1 rounded-full hover:bg-ethiopia-green/10 transition-all"
              >
                Back to Editor
              </button>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="pt-32 pb-20 max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-ethiopia-green/10 text-ethiopia-green rounded-full text-xs font-bold uppercase tracking-widest">
              <Sparkles size={14} /> Available for Work
            </div>
            <h1 className="text-6xl md:text-8xl font-black leading-tight tracking-tighter">
              Buidling the <span className="text-transparent bg-clip-text bg-gradient-to-r from-ethiopia-green to-blue-500">Future</span>.
            </h1>
            <p className="text-xl text-gray-400 max-w-lg leading-relaxed">
              I'm <span className="text-white font-bold">{data.name}</span>, a {data.role} based in Ethiopia. I turn ideas into elegant code.
            </p>
            <div className="flex gap-4 pt-4">
              <button className="bg-ethiopia-green text-black px-8 py-4 rounded-full font-black hover:scale-105 transition-transform flex items-center gap-2">
                Hire Me <Send size={18} />
              </button>
              <button className="border border-white/10 hover:bg-white/5 px-8 py-4 rounded-full font-black transition-all">
                View Projects
              </button>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-square bg-gradient-to-br from-ethiopia-green/20 to-blue-500/20 rounded-[40px] border border-white/10 overflow-hidden relative group">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517433447755-d1491629d472?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay opacity-50 transition-all duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Code size={120} className="text-white/20 group-hover:text-ethiopia-green/40 transition-all" />
              </div>
            </div>
            {/* Floating badges */}
            <div className="absolute -top-6 -right-6 bg-[#1a1a1a] p-4 rounded-3xl border border-white/10 shadow-2xl animate-bounce">
              <div className="text-xs text-gray-500">Experience</div>
              <div className="font-bold">Student</div>
            </div>
          </motion.div>
        </section>

        {/* Skills */}
        <section className="py-20 max-w-6xl mx-auto px-6 border-t border-white/5">
          <h2 className="text-3xl font-black mb-12">My <span className="text-ethiopia-green">Stack</span>.</h2>
          <div className="flex flex-wrap gap-4">
            {data.skills.map(skill => (
              <span key={skill} className="px-6 py-3 bg-[#111] border border-white/5 rounded-2xl text-sm font-bold hover:border-ethiopia-green/50 transition-all cursor-default">
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="py-20 max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-black mb-12 text-right">Selected <span className="text-ethiopia-green">Works</span>.</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {data.projects.map((project, idx) => (
              <div key={idx} className="group bg-[#111] rounded-[32px] border border-white/5 overflow-hidden hover:border-white/20 transition-all">
                <div className="aspect-video bg-[#1a1a1a] relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center bg-ethiopia-green/5 group-hover:bg-ethiopia-green/10 transition-all">
                    <Globe size={40} className="text-white/10 group-hover:scale-110 transition-all" />
                  </div>
                </div>
                <div className="p-8 space-y-4">
                  <div className="flex justify-between items-start">
                    <h3 className="text-2xl font-bold">{project.title}</h3>
                    <ExternalLink size={20} className="text-gray-500 hover:text-white cursor-pointer" />
                  </div>
                  <p className="text-gray-400 leading-relaxed text-sm">
                    {project.description}
                  </p>
                  <div className="flex gap-2 pt-4">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-black uppercase tracking-widest text-[#555] border border-white/5 px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Footer */}
        <footer className="py-20 max-w-6xl mx-auto px-6 border-t border-white/10 text-center space-y-8">
          <h2 className="text-4xl font-black">Let's <span className="text-ethiopia-green">Connect</span>.</h2>
          <div className="flex justify-center flex-wrap gap-6">
            <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 hover:border-white/30 transition-all">
              <Mail size={20} />
            </button>
            <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 hover:border-white/30 transition-all">
              <Linkedin size={20} />
            </button>
            <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 hover:border-white/30 transition-all">
              <Github size={20} />
            </button>
            <button className="px-6 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 hover:border-white/30 transition-all text-xs font-black uppercase tracking-widest gap-2">
              <Globe size={16} /> Upwork
            </button>
            <button className="px-6 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 hover:border-white/30 transition-all text-xs font-black uppercase tracking-widest gap-2">
              <Send size={16} /> Telegram
            </button>
          </div>
          <p className="text-gray-500 font-bold italic">“Ideas + Code + Creativity = Digital Magic”</p>
          <p className="text-gray-500 text-sm">© 2026 {data.name}. Designed with EthioJob Assistant.</p>
        </footer>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-20">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black text-gray-900 leading-none mb-2">Portfolio Builder</h1>
          <p className="text-gray-500">Generate a world-class developer portfolio in seconds.</p>
        </div>
        <button 
          onClick={() => setPreviewMode(true)}
          className="bg-ethiopia-green text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-ethiopia-green/20 hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
        >
          <Globe size={20} /> Preview Live Portfolio
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Basic Info */}
        <div className="lg:col-span-2 space-y-8">
          <section className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-sm space-y-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <User className="text-ethiopia-green" /> Personal Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Full Name</label>
                <input 
                  type="text" 
                  value={data.name} 
                  onChange={(e) => setData({...data, name: e.target.value})}
                  className="w-full bg-gray-50 border-none rounded-2xl p-4 font-bold text-gray-900 focus:ring-2 focus:ring-ethiopia-green"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Role / Title</label>
                <input 
                  type="text" 
                  value={data.role} 
                  onChange={(e) => setData({...data, role: e.target.value})}
                  className="w-full bg-gray-50 border-none rounded-2xl p-4 font-bold text-gray-900 focus:ring-2 focus:ring-ethiopia-green"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">About Me</label>
              <textarea 
                value={data.about}
                onChange={(e) => setData({...data, about: e.target.value})}
                rows={4}
                className="w-full bg-gray-50 border-none rounded-2xl p-4 font-bold text-gray-900 focus:ring-2 focus:ring-ethiopia-green"
              />
            </div>
          </section>

          <section className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-sm space-y-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Code className="text-ethiopia-green" /> Skills & Tech Stack
            </h2>
            <div className="flex flex-wrap gap-3">
              {data.skills.map((skill, index) => (
                <div key={index} className="bg-gray-100 px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2">
                  {skill}
                  <button 
                    onClick={() => setData({...data, skills: data.skills.filter((_, i) => i !== index)})}
                    className="text-gray-400 hover:text-red-500"
                  >
                    ×
                  </button>
                </div>
              ))}
              <button 
                className="bg-ethiopia-green/10 text-ethiopia-green border-2 border-dashed border-ethiopia-green/20 px-4 py-2 rounded-xl text-sm font-bold"
                onClick={() => {
                  const s = prompt("Add skill:");
                  if (s) setData({...data, skills: [...data.skills, s]});
                }}
              >
                + Add Skill
              </button>
            </div>
          </section>

          <section className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-sm space-y-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Briefcase className="text-ethiopia-green" /> Featured Projects
            </h2>
            <div className="space-y-4">
              {data.projects.map((project, index) => (
                <div key={index} className="p-6 bg-gray-50 rounded-3xl border border-gray-100 relative group">
                  <div className="font-bold text-lg mb-1">{project.title}</div>
                  <p className="text-gray-500 text-sm mb-4 leading-relaxed">{project.description}</p>
                  <div className="flex gap-2">
                     {project.tags.map(tag => (
                       <span key={tag} className="text-[10px] font-bold bg-white px-2 py-1 rounded text-gray-400 border border-gray-100">{tag}</span>
                     ))}
                  </div>
                  <button 
                    onClick={() => setData({...data, projects: data.projects.filter((_, i) => i !== index)})}
                    className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity text-red-500 font-bold text-xs"
                  >
                    Remove
                  </button>
                </div>
              ))}
              <button 
                className="w-full py-4 border-2 border-dashed border-gray-200 rounded-3xl text-gray-400 font-bold hover:bg-gray-50 hover:border-ethiopia-green/20 hover:text-ethiopia-green transition-all"
                onClick={() => {
                  const title = prompt("Project Title:");
                  if (title) setData({...data, projects: [...data.projects, { title, description: "New project description", tags: ["React"] }]});
                }}
              >
                + Add New Project
              </button>
            </div>
          </section>
        </div>

        {/* Contact info & actions */}
        <div className="space-y-8">
          <section className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm space-y-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Send className="text-ethiopia-green" /> Contact Details
            </h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
                <Mail className="text-gray-400" size={20} />
                <div className="flex-1">
                  <div className="text-[10px] font-bold text-gray-400 uppercase">Email</div>
                  <input 
                    className="w-full bg-transparent font-bold text-sm outline-none"
                    value={data.contact.email}
                    onChange={(e) => setData({...data, contact: {...data.contact, email: e.target.value}})}
                  />
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
                <Github className="text-gray-400" size={20} />
                <div className="flex-1">
                  <div className="text-[10px] font-bold text-gray-400 uppercase">GitHub</div>
                  <input 
                    className="w-full bg-transparent font-bold text-sm outline-none"
                    value={data.contact.github}
                    onChange={(e) => setData({...data, contact: {...data.contact, github: e.target.value}})}
                  />
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
                <Linkedin className="text-gray-400" size={20} />
                <div className="flex-1">
                  <div className="text-[10px] font-bold text-gray-400 uppercase">LinkedIn</div>
                  <input 
                    className="w-full bg-transparent font-bold text-sm outline-none"
                    value={data.contact.linkedin}
                    onChange={(e) => setData({...data, contact: {...data.contact, linkedin: e.target.value}})}
                  />
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
                <Send className="text-gray-400" size={20} />
                <div className="flex-1">
                  <div className="text-[10px] font-bold text-gray-400 uppercase">Telegram</div>
                  <input 
                    className="w-full bg-transparent font-bold text-sm outline-none"
                    value={data.contact.telegram || ""}
                    onChange={(e) => setData({...data, contact: {...data.contact, telegram: e.target.value}})}
                  />
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
                <Globe className="text-gray-400" size={20} />
                <div className="flex-1">
                  <div className="text-[10px] font-bold text-gray-400 uppercase">YouTube</div>
                  <input 
                    className="w-full bg-transparent font-bold text-sm outline-none"
                    value={data.contact.youtube || ""}
                    onChange={(e) => setData({...data, contact: {...data.contact, youtube: e.target.value}})}
                  />
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
                <Globe className="text-gray-400" size={20} />
                <div className="flex-1">
                  <div className="text-[10px] font-bold text-gray-400 uppercase">Upwork</div>
                  <input 
                    className="w-full bg-transparent font-bold text-sm outline-none"
                    value={data.contact.upwork || ""}
                    onChange={(e) => setData({...data, contact: {...data.contact, upwork: e.target.value}})}
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="bg-gradient-to-br from-gray-900 to-black p-8 rounded-[40px] text-white space-y-6">
            <h2 className="text-xl font-bold">Quick Export</h2>
            <p className="text-gray-400 text-sm">Export your portfolio to various formats or share your unique link.</p>
            <div className="space-y-3">
              <button className="w-full bg-white text-black py-4 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-ethiopia-green transition-colors">
                <Download size={20} /> Download Source Code
              </button>
              <button className="w-full bg-white/10 hover:bg-white/20 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-colors">
                <ExternalLink size={20} /> Share Resume Link
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PortfolioBuilder;
