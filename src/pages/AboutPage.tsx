import React from 'react';
import { 
  Sparkles, 
  ShieldCheck, 
  HeartHandshake, 
  Lock, 
  BookOpen, 
  Users, 
  TrendingUp, 
  CheckCircle2, 
  Building2, 
  School, 
  Heart,
  HelpCircle
} from 'lucide-react';
import { MedicalDisclaimer } from '../components/MedicalDisclaimer';

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* HEADER BANNER */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3B1238]/10 text-[#3B1238] border border-[#3B1238]/15 text-xs font-semibold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-[#C57B26]" />
          <span>Student-Led Initiative</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#3B1238]">
          About EVE
        </h1>
        <p className="text-base sm:text-lg text-[#2C1820]/80 leading-relaxed font-sans">
          Closing reproductive-health knowledge gaps through accessible education, verified research, myth correction, and privacy-preserving community insights.
        </p>
      </div>

      {/* CORE PRODUCT LOOP */}
      <div className="bg-[#3B1238] rounded-3xl p-8 sm:p-10 text-white shadow-xl space-y-6">
        <h2 className="font-serif text-2xl font-bold text-amber-100 text-center">
          Our Framework: ASSESS → EDUCATE → CONNECT → MEASURE
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs font-sans">
          <div className="p-4 rounded-2xl bg-white/10 border border-white/15 space-y-2">
            <strong className="text-amber-200 font-serif text-base block">1. ASSESS</strong>
            <p className="text-white/80">Evaluate baseline knowledge and identify personal or community knowledge gaps without judgment.</p>
          </div>

          <div className="p-4 rounded-2xl bg-white/10 border border-white/15 space-y-2">
            <strong className="text-amber-200 font-serif text-base block">2. EDUCATE</strong>
            <p className="text-white/80">Access peer-reviewed educational resources authored by student researchers and verified by academics.</p>
          </div>

          <div className="p-4 rounded-2xl bg-white/10 border border-white/15 space-y-2">
            <strong className="text-amber-200 font-serif text-base block">3. CONNECT</strong>
            <p className="text-white/80">Engage in protected, life-cycle communities including Unbound to share experiences safely.</p>
          </div>

          <div className="p-4 rounded-2xl bg-white/10 border border-white/15 space-y-2">
            <strong className="text-amber-200 font-serif text-base block">4. MEASURE</strong>
            <p className="text-white/80">Track knowledge growth and participate voluntarily in anonymised, privacy-preserving research.</p>
          </div>
        </div>
      </div>

      {/* WHAT EVE IS NOT (CLEAR BOUNDARY) */}
      <section className="bg-white rounded-3xl p-8 border border-[#3B1238]/15 shadow-2xs space-y-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-100 text-amber-800">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-[#3B1238]">
            What EVE Is Not
          </h2>
        </div>

        <div className="space-y-3 text-sm text-[#2C1820]/85 leading-relaxed">
          <p>
            <strong>EVE does not provide medical diagnosis, treatment or individual medical advice.</strong>
          </p>
          <p>
            Educational information provided on EVE should not replace consultation with an appropriate, accredited healthcare professional. EVE does not operate doctor marketplaces or paid medical advice services.
          </p>
        </div>
      </section>

      {/* ORGANISATIONAL VALUE & MONETISATION MODEL */}
      <section className="bg-gradient-to-br from-white via-white to-[#FAF7F2] rounded-3xl p-8 sm:p-10 border border-[#3B1238]/15 shadow-md space-y-6">
        <div className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#B86B7D]">Institutional Impact</span>
          <h2 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#3B1238]">
            Organisational Value & Ethical Data Model
          </h2>
          <p className="text-xs sm:text-sm text-[#2C1820]/80">
            How EVE supports NGOs, Universities, Schools, Community organisations, CSR programmes, and Public-Health Campaigns.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          
          <div className="p-5 rounded-2xl bg-white border border-gray-200 space-y-2">
            <Building2 className="w-6 h-6 text-[#3B1238]" />
            <h3 className="font-serif text-lg font-bold text-[#3B1238]">Services for Organisations</h3>
            <ul className="space-y-2 text-xs text-gray-700">
              <li className="flex items-center gap-2">✓ Aggregated insight dashboards</li>
              <li className="flex items-center gap-2">✓ Impact & evaluation reporting</li>
              <li className="flex items-center gap-2">✓ Knowledge-gap analysis by region/demographic</li>
              <li className="flex items-center gap-2">✓ Pre/post education campaign measurement</li>
            </ul>
          </div>

          <div className="p-5 rounded-2xl bg-[#3B1238] text-white space-y-3">
            <Lock className="w-6 h-6 text-[#C57B26]" />
            <h3 className="font-serif text-lg font-bold text-amber-100">Our Absolute Privacy Commitment</h3>
            <p className="text-xs text-white/90 leading-relaxed font-semibold">
              EVE monetises organisational services and aggregated insight — NEVER identifiable individual health data.
            </p>
            <p className="text-[11px] text-amber-200/80">
              Private community conversations are never sold or included in research datasets.
            </p>
          </div>

        </div>
      </section>

      {/* MEDICAL DISCLAIMER */}
      <MedicalDisclaimer />

    </div>
  );
};
