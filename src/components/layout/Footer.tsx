import React from "react";
import { Link } from "react-router-dom";
import { Rocket, Github, Twitter, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-4 border-t border-gray-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-ethiopia-green rounded-lg flex items-center justify-center text-white">
              <Rocket size={18} />
            </div>
            <span className="text-xl font-bold font-display text-white">
              EthioJobs <span className="text-ethiopia-green">AI</span>
            </span>
          </Link>
          <p className="text-sm leading-relaxed mb-6">
            Empowering Ethiopian youth with cutting-edge AI career coaching tools.
            Build your future with confidence.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-ethiopia-green transition-colors"><Twitter size={20} /></a>
            <a href="#" className="hover:text-ethiopia-green transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="hover:text-ethiopia-green transition-colors"><Github size={20} /></a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/" className="hover:text-ethiopia-green transition-colors">Home</Link></li>
            <li><Link to="/features" className="hover:text-ethiopia-green transition-colors">Features</Link></li>
            <li><Link to="/about" className="hover:text-ethiopia-green transition-colors">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-ethiopia-green transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Platform</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/dashboard" className="hover:text-ethiopia-green transition-colors">Dashboard</Link></li>
            <li><Link to="/dashboard/cv-review" className="hover:text-ethiopia-green transition-colors">CV Review</Link></li>
            <li><Link to="/dashboard/interview" className="hover:text-ethiopia-green transition-colors">Interview Prep</Link></li>
            <li><Link to="/dashboard/skills" className="hover:text-ethiopia-green transition-colors">Skill Tracking</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Contact</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex items-center gap-2"><Mail size={16} /> support@ethiojobs.ai</li>
            <li>Addis Ababa, Ethiopia</li>
            <li className="mt-6">
              <div className="bg-gray-800 p-4 rounded-xl border border-gray-700">
                <p className="text-xs text-gray-400 mb-2">Subscribe to our newsletter</p>
                <div className="flex gap-2">
                  <input type="email" placeholder="Email" className="bg-gray-900 border border-gray-700 rounded-lg px-3 py-1.5 text-xs w-full focus:outline-none focus:border-ethiopia-green" />
                  <button className="bg-ethiopia-green text-white text-xs px-3 py-1.5 rounded-lg font-bold">Join</button>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-800 text-center text-xs text-gray-500">
        &copy; {new Date().getFullYear()} EthioJobs AI Coach. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
