import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ShieldCheck, HeartHandshake, BookOpen, Lock } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#270B25] text-white pt-16 pb-12 border-t border-[#C87D8E]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Core Loop & Pillar Ribbon */}
        <div className="bg-[#3B1238] rounded-2xl p-6 mb-12 border border-[#C87D8E]/30 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#C57B26] text-white">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-lg font-bold text-amber-100">The EVE Product Loop</h4>
              <p className="text-xs text-white/80">Empowering individuals and generating privacy-preserving societal insights.</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-4 font-mono text-xs font-semibold">
            <span className="px-3 py-1.5 rounded-xl bg-white/10 text-amber-200 border border-white/10">1. ASSESS</span>
            <span className="text-amber-400">→</span>
            <span className="px-3 py-1.5 rounded-xl bg-white/10 text-amber-200 border border-white/10">2. EDUCATE</span>
            <span className="text-amber-400">→</span>
            <span className="px-3 py-1.5 rounded-xl bg-white/10 text-amber-200 border border-white/10">3. CONNECT</span>
            <span className="text-amber-400">→</span>
            <span className="px-3 py-1.5 rounded-xl bg-white/10 text-amber-200 border border-white/10">4. MEASURE</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-[#3B1238] border border-[#C57B26] flex items-center justify-center text-white">
                <Sparkles className="w-4 h-4 text-[#C57B26]" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-white">EVE</span>
            </div>
            <p className="text-xs text-white/70 leading-relaxed">
              Evidence-based reproductive-health education, trusted research and safe spaces to learn, connect and grow.
            </p>
            <div className="flex items-center gap-2 text-[11px] text-amber-200/90 font-medium pt-1">
              <Lock className="w-3.5 h-3.5 text-[#C57B26]" />
              <span>Monetises aggregated insights — NEVER personal health data.</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h5 className="font-serif text-sm font-semibold text-amber-100 uppercase tracking-wider">Explore EVE</h5>
            <ul className="space-y-2 text-xs text-white/80">
              <li><Link to="/learn" className="hover:text-amber-200 transition-colors">Knowledge Library</Link></li>
              <li><Link to="/mythbusters" className="hover:text-amber-200 transition-colors">MythBusters Game</Link></li>
              <li><Link to="/community" className="hover:text-amber-200 transition-colors">Life-Cycle Communities</Link></li>
              <li><Link to="/community?channel=unbound" className="hover:text-amber-200 text-[#85C49D] font-medium">Unbound Safe Space</Link></li>
              <li><Link to="/assessment" className="hover:text-amber-200 transition-colors">Knowledge Assessment</Link></li>
            </ul>
          </div>

          {/* Research & Insights */}
          <div className="space-y-3">
            <h5 className="font-serif text-sm font-semibold text-amber-100 uppercase tracking-wider">Research & Orgs</h5>
            <ul className="space-y-2 text-xs text-white/80">
              <li><Link to="/research" className="hover:text-amber-200 transition-colors">Voluntary Research</Link></li>
              <li><Link to="/insights" className="hover:text-amber-200 transition-colors">Organisation Insights</Link></li>
              <li><Link to="/admin" className="hover:text-amber-200 transition-colors">Research Team Portal</Link></li>
              <li><Link to="/about#privacy" className="hover:text-amber-200 transition-colors">15+ Response Threshold Policy</Link></li>
              <li><Link to="/about" className="hover:text-amber-200 transition-colors">About Student Initiative</Link></li>
            </ul>
          </div>

          {/* Non-medical Disclaimer Box */}
          <div className="bg-white/5 border border-white/10 p-4 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-amber-300 font-serif font-bold text-xs">
              <ShieldCheck className="w-4 h-4 text-[#C57B26]" />
              <span>Medical Disclaimer</span>
            </div>
            <p className="text-[11px] text-white/70 leading-relaxed">
              EVE does not provide medical diagnosis, treatment, or individual medical advice. Educational information is not a substitute for professional healthcare consultation.
            </p>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-white/60 gap-4">
          <p>© {new Date().getFullYear()} EVE Student Reproductive Health Initiative. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link to="/about" className="hover:text-white transition-colors">About Us</Link>
            <Link to="/about#privacy" className="hover:text-white transition-colors">Privacy & Ethics</Link>
            <Link to="/insights" className="hover:text-white transition-colors">For Organisations</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
