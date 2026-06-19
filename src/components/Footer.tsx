import React from "react";
import { Sparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-gray-400 py-16 border-t border-white/5 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-6 h-6 rounded-md bg-gradient-to-tr from-orange-500 to-cyan-400 flex items-center justify-center shadow-[0_0_10px_rgba(255,94,0,0.5)]">
              <Sparkles className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-xl font-bold text-white tracking-wider">CareerForge AI</span>
          </div>
          <p className="text-sm text-gray-500 leading-relaxed">
            Your personal AI career studio. Optimize your resume, ace your interviews, and land your dream role faster.
          </p>
        </div>
        
        <div>
          <h4 className="text-white font-semibold mb-4 tracking-wider text-sm">Product</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-orange-400 transition-colors">Features</a></li>
            <li><a href="#" className="hover:text-orange-400 transition-colors">Pricing</a></li>
            <li><a href="#" className="hover:text-orange-400 transition-colors">Case Studies</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 tracking-wider text-sm">Resources</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-orange-400 transition-colors">Blog</a></li>
            <li><a href="#" className="hover:text-orange-400 transition-colors">Career Guides</a></li>
            <li><a href="#" className="hover:text-orange-400 transition-colors">Support center</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 tracking-wider text-sm">Stay Updated</h4>
          <p className="text-sm mb-4 text-gray-500">Join our newsletter for the latest career tips and AI insights.</p>
          <div className="flex border border-white/10 rounded-lg overflow-hidden bg-white/5 focus-within:border-orange-500/50 transition-colors">
            <input type="email" placeholder="Email address" className="bg-transparent text-white px-4 py-2 w-full focus:outline-none text-sm placeholder:text-gray-600" />
            <button className="bg-white/10 hover:bg-white/20 text-white px-4 py-2 transition-colors font-semibold text-sm border-l border-white/10">
              Join
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/5 text-sm flex flex-col md:flex-row justify-between items-center text-gray-600 gap-4 relative z-10">
        <div>&copy; {new Date().getFullYear()} CareerForge AI. All rights reserved.</div>
        <div className="flex gap-4">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
