import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Users, 
  Sparkles, 
  ArrowRight, 
  MessageCircle, 
  ShieldCheck, 
  Heart, 
  HelpCircle,
  Compass
} from 'lucide-react';
import { MedicalDisclaimer } from '../components/MedicalDisclaimer';

export const CommunityPage: React.FC = () => {
  const navigate = useNavigate();

  const channels = [
    {
      id: 'puberty',
      name: 'Puberty',
      description: 'Navigating body changes, growth spurts, emotional shifts, and first period experiences.',
      memberCount: '340 members',
      accent: 'border-amber-300 bg-amber-50/50',
      tagColor: 'bg-amber-100 text-amber-900'
    },
    {
      id: 'menstruation',
      name: 'Menstruation',
      description: 'Cramp relief, cycle tracking, period symptoms, heavy flow tips, and menstrual wellness.',
      memberCount: '890 members',
      accent: 'border-rose-300 bg-rose-50/50',
      tagColor: 'bg-rose-100 text-rose-900'
    },
    {
      id: 'contraception',
      name: 'Contraceptives',
      description: 'Comparing IUDs, implants, pills, condoms, side effect experiences, and choices.',
      memberCount: '620 members',
      accent: 'border-purple-300 bg-purple-50/50',
      tagColor: 'bg-purple-100 text-purple-900'
    },
    {
      id: 'childbirth',
      name: 'Childbirth & Postpartum',
      description: 'Fourth trimester healing, uterine recovery, newborn care, and postpartum emotional support.',
      memberCount: '410 members',
      accent: 'border-orange-300 bg-orange-50/50',
      tagColor: 'bg-orange-100 text-orange-900'
    },
    {
      id: 'menopause',
      name: 'Menopause',
      description: 'Perimenopause cycle changes, hot flash management, bone health, and HRT discussions.',
      memberCount: '290 members',
      accent: 'border-indigo-300 bg-indigo-50/50',
      tagColor: 'bg-indigo-100 text-indigo-900'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* HEADER BANNER */}
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3B1238]/10 text-[#3B1238] border border-[#3B1238]/15 text-xs font-semibold uppercase tracking-wider">
          <Users className="w-3.5 h-3.5 text-[#C57B26]" />
          <span>Peer Support & Safe Spaces</span>
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#3B1238]">
          Life-Cycle Communities
        </h1>
        <p className="text-sm sm:text-base text-[#2C1820]/80 leading-relaxed font-sans">
          "Learn from others navigating similar experiences." Connect in protected, anonymous channels built around reproductive life stages.
        </p>
      </div>

      {/* MEDICAL DISCLAIMER NOTICE */}
      <MedicalDisclaimer />

      {/* STANDALONE UNBOUND COMMUNITY SPACE (SAGE GREEN) */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#3D634E]">
            Featured Inclusive Space
          </span>
        </div>

        <div
          onClick={() => navigate('/community/unbound')}
          className="bg-gradient-to-r from-[#3D634E] via-[#2F4F3E] to-[#253F32] rounded-3xl p-8 sm:p-10 text-white shadow-xl border border-[#3D634E]/40 hover:shadow-2xl transition-all cursor-pointer relative overflow-hidden group space-y-6"
        >
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-2xl pointer-events-none" />

          <div className="space-y-3 max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-emerald-100 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>UNBOUND</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold text-white">
              UNBOUND Community Space
            </h2>

            <p className="text-sm sm:text-base text-emerald-50 leading-relaxed font-sans">
              A dedicated inclusive space for transgender men, non-binary, intersex and genderfluid people who menstruate.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4 border-t border-white/15 relative z-10 text-xs font-semibold">
            <span className="text-emerald-200">
              Safe, non-gendered language and anonymous peer discussions.
            </span>
            <div className="px-6 py-3 rounded-2xl bg-white text-[#3D634E] font-bold shadow-md group-hover:bg-emerald-50 transition-colors flex items-center gap-2">
              <span>Enter Unbound Space</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </section>

      {/* STANDARD LIFE STAGE COMMUNITIES */}
      <section className="space-y-6">
        <h2 className="font-serif text-2xl font-bold text-[#3B1238]">
          Life-Stage Channels
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {channels.map((chan) => (
            <div
              key={chan.id}
              onClick={() => navigate(`/community/${chan.id}`)}
              className="bg-white rounded-2xl p-6 border border-[#3B1238]/10 hover:border-[#3B1238]/30 shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${chan.tagColor}`}>
                    #{chan.name}
                  </span>
                  <span className="text-xs font-mono text-gray-500">{chan.memberCount}</span>
                </div>

                <h3 className="font-serif text-xl font-bold text-[#3B1238] group-hover:text-[#C57B26] transition-colors">
                  {chan.name}
                </h3>

                <p className="text-xs text-[#2C1820]/75 leading-relaxed">
                  {chan.description}
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-semibold text-[#3B1238]">
                <span>Join Discussion Feed</span>
                <ArrowRight className="w-4 h-4 text-[#C57B26] group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
