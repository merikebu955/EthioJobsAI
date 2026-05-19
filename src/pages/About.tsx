import React from "react";
import { GraduationCap, Users, Heart, Target, Globe, BookOpen } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "../lib/utils";

const About = () => {
  return (
    <div className="pt-32 pb-24 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="text-ethiopia-green font-bold uppercase tracking-widest text-sm mb-4 block">Our Mission</span>
            <h1 className="text-5xl md:text-6xl font-bold mb-8 leading-tight">
              Bridging the gap between <span className="text-ethiopia-green">Education</span> and <span className="text-ethiopia-red">Employment</span>.
            </h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              In Ethiopia, thousands of talented graduates enter the workforce every year, yet many struggle to communicate their value effectively to recruiters. 
              <strong> EthioJobs AI Coach</strong> was born from a desire to democratize career success through accessible, state-of-the-art AI technology.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                <div className="text-3xl font-extrabold text-ethiopia-green mb-1">50k+</div>
                <div className="text-xs text-gray-400 font-bold uppercase">Target Graduates</div>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                <div className="text-3xl font-extrabold text-ethiopia-yellow mb-1">20+</div>
                <div className="text-xs text-gray-400 font-bold uppercase">Active Projects</div>
              </div>
            </div>
          </motion.div>
          
          <div className="relative">
            <div className="bg-gradient-to-br from-ethiopia-green to-ethiopia-yellow rounded-[60px] w-full aspect-square relative overflow-hidden group">
               <img 
                 src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=1000" 
                 className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-700" 
                 alt="Students" 
               />
               <div className="absolute inset-0 bg-black/20" />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-[40px] shadow-2xl border border-gray-100 hidden md:block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center">
                  <Heart size={24} />
                </div>
                <div>
                  <h4 className="font-bold">Made in Ethiopia</h4>
                  <p className="text-xs text-gray-400">By engineers, for engineers.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-32">
          {[
            {
              title: "Educational Access",
              des: "We believe that high-quality career advice shouldn't be a luxury. Our platform is built to be accessible to every student with a smartphone.",
              icon: GraduationCap,
              color: "bg-blue-100 text-blue-600"
            },
            {
               title: "Regional Impact",
               des: "By helping graduates land roles in key industries, we contribute directly to the economic growth and modernization of Ethiopia.",
               icon: Globe,
               color: "bg-green-100 text-green-600"
            },
            {
               title: "Future Ready",
               des: "We are preparing Ethiopia's youth for the global digital economy by emphasizing both local relevance and global tech standards.",
               icon: Target,
               color: "bg-red-100 text-red-600"
            }
          ].map((item, i) => (
             <div key={i} className="text-center">
                <div className={cn("w-20 h-20 rounded-[30%] flex items-center justify-center mx-auto mb-8", item.color)}>
                  <item.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-gray-500 leading-relaxed text-sm">
                  {item.des}
                </p>
             </div>
          ))}
        </div>

        <div className="bg-gray-50 p-16 rounded-[60px] text-center max-w-4xl mx-auto shadow-sm border border-gray-100">
           <BookOpen className="text-ethiopia-green mx-auto mb-8" size={64} />
           <h2 className="text-3xl font-bold mb-8">Our Vision for 2030</h2>
           <p className="text-xl text-gray-600 leading-relaxed italic">
             "To become the primary bridge between Ethiopian academic excellence 
             and industrial demand, ensuring no talent goes unnoticed due to 
             avoidable communication gaps."
           </p>
        </div>
      </div>
    </div>
  );
};

export default About;
