import React from "react";
import { Mail, MapPin, Phone, Send, Twitter, Linkedin, Facebook } from "lucide-react";
import { motion } from "motion/react";

const Contact = () => {
  return (
    <div className="pt-32 pb-24 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-5xl font-bold mb-8">Let's Talk Career Success.</h1>
            <p className="text-lg text-gray-500 mb-12 max-w-md">
              Have questions about our platform or want to partner with us to help more 
              Ethiopian students? We'd love to hear from you.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex gap-6 items-center">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-ethiopia-green shadow-sm shadow-ethiopia-green/5 border border-gray-100">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Email us</h4>
                  <p className="text-gray-500">support@ethiojobs.ai</p>
                </div>
              </div>
              <div className="flex gap-6 items-center">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-ethiopia-yellow shadow-sm shadow-ethiopia-yellow/5 border border-gray-100">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Headquarters</h4>
                  <p className="text-gray-500">Addis Ababa, ICT Park</p>
                </div>
              </div>
              <div className="flex gap-6 items-center">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-ethiopia-red shadow-sm shadow-ethiopia-red/5 border border-gray-100">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Call center</h4>
                  <p className="text-gray-500">+251 900 00 00 00</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              {[Twitter, Linkedin, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-400 hover:text-ethiopia-green hover:shadow-xl transition-all border border-gray-100">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-10 rounded-[48px] shadow-2xl border border-gray-100 relative"
          >
            <div className="absolute -top-6 right-10 bg-ethiopia-green text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-xl">
              Available 24/7
            </div>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-tighter">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="Aman Solomon" 
                    className="w-full bg-gray-50 border-2 border-gray-50 rounded-2xl px-5 py-4 focus:outline-none focus:border-ethiopia-green transition-colors font-medium"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-tighter">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="aman@example.com" 
                    className="w-full bg-gray-50 border-2 border-gray-50 rounded-2xl px-5 py-4 focus:outline-none focus:border-ethiopia-green transition-colors font-medium"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-tighter">Subject</label>
                <select className="w-full bg-gray-50 border-2 border-gray-50 rounded-2xl px-5 py-4 focus:outline-none focus:border-ethiopia-green transition-colors font-medium text-gray-500">
                  <option>General Inquiry</option>
                  <option>Partnership</option>
                  <option>Technical Support</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-400 uppercase tracking-tighter">Message</label>
                <textarea 
                  placeholder="How can we help you?" 
                  rows={4}
                  className="w-full bg-gray-50 border-2 border-gray-50 rounded-2xl px-5 py-4 focus:outline-none focus:border-ethiopia-green transition-colors font-medium resize-none"
                />
              </div>
              <button 
                type="button"
                className="w-full bg-gray-900 text-white rounded-[24px] py-5 font-bold flex items-center justify-center gap-3 hover:bg-ethiopia-green transition-all shadow-xl group"
              >
                Send Message <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
