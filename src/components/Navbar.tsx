import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Sparkles, Menu, X, User as UserIcon, LogOut, HeartHandshake, BookOpen, MessageCircle, HelpCircle, FileCheck, Compass, LayoutDashboard } from 'lucide-react';
import { DemoViewMode } from '../types';

interface NavbarProps {
  isLoggedIn: boolean;
  onLogout: () => void;
  demoMode: DemoViewMode;
  onSelectDemoMode: (mode: DemoViewMode) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  isLoggedIn,
  onLogout,
  demoMode,
  onSelectDemoMode
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => location.pathname === path;

  const navLinks = isLoggedIn
    ? [
        { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { label: 'Learn', path: '/learn', icon: BookOpen },
        { label: 'MythBusters', path: '/mythbusters', icon: HelpCircle },
        { label: 'Community', path: '/community', icon: MessageCircle },
        { label: 'Research', path: '/research', icon: FileCheck },
        { label: 'About', path: '/about', icon: HeartHandshake },
      ]
    : [
        { label: 'Home', path: '/', icon: Compass },
        { label: 'Learn', path: '/learn', icon: BookOpen },
        { label: 'MythBusters', path: '/mythbusters', icon: HelpCircle },
        { label: 'Community', path: '/community', icon: MessageCircle },
        { label: 'Research', path: '/research', icon: FileCheck },
        { label: 'About', path: '/about', icon: HeartHandshake },
      ];

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#3B1238]/10 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo with Phase Ring Icon Accent */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative flex items-center justify-center w-11 h-11 rounded-full bg-[#3B1238] text-white shadow-md border border-[#C57B26]/40 transition-transform group-hover:scale-105">
              <Sparkles className="w-5 h-5 text-[#C57B26] animate-pulse" />
              <div className="absolute inset-0 rounded-full border border-dashed border-[#C87D8E]/60 animate-ring-slow pointer-events-none" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-bold tracking-tight text-[#3B1238] leading-none">
                EVE
              </span>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#B86B7D] mt-0.5">
                Reproductive Health
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
                    active
                      ? 'bg-[#3B1238] text-white shadow-sm'
                      : 'text-[#2C1820]/80 hover:text-[#3B1238] hover:bg-[#3B1238]/5'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? 'text-[#C57B26]' : 'text-[#B86B7D]'}`} />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right Side Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {isLoggedIn ? (
              <div className="flex items-center gap-2">
                <Link
                  to="/dashboard"
                  className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#3B1238]/5 border border-[#3B1238]/15 text-[#3B1238] text-xs font-semibold hover:bg-[#3B1238]/10 transition-colors"
                >
                  <div className="w-6 h-6 rounded-full bg-[#3B1238] text-white flex items-center justify-center font-serif text-xs font-bold">
                    A
                  </div>
                  <span>Amahle</span>
                </Link>
                <button
                  onClick={onLogout}
                  title="Logout"
                  className="p-2.5 rounded-xl text-gray-500 hover:text-rose-700 hover:bg-rose-50 transition-colors cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/auth?mode=login"
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-[#3B1238] hover:bg-[#3B1238]/5 transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/auth?mode=signup"
                  className="px-5 py-2.5 rounded-xl bg-[#3B1238] hover:bg-[#270B25] text-white text-xs font-semibold shadow-md transition-all active:scale-95"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-[#3B1238] hover:bg-[#3B1238]/10 transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#3B1238]/10 bg-[#FAF7F2] px-4 pt-3 pb-6 space-y-2 animate-in slide-in-from-top duration-200">
          <div className="space-y-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold ${
                    active
                      ? 'bg-[#3B1238] text-white'
                      : 'text-[#2C1820] hover:bg-[#3B1238]/5'
                  }`}
                >
                  <Icon className="w-5 h-5 text-[#C57B26]" />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="pt-4 border-t border-[#3B1238]/10 space-y-2">
            {isLoggedIn ? (
              <div className="flex flex-col gap-2">
                <Link
                  to="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[#3B1238]/10 text-[#3B1238] font-semibold text-sm"
                >
                  <UserIcon className="w-5 h-5" />
                  <span>Dashboard (Amahle)</span>
                </Link>
                <button
                  onClick={() => {
                    onLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-left px-4 py-3 rounded-xl text-rose-700 hover:bg-rose-50 font-semibold text-sm"
                >
                  Log Out
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/auth?mode=login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2.5 rounded-xl border border-[#3B1238] text-[#3B1238] text-xs font-semibold"
                >
                  Login
                </Link>
                <Link
                  to="/auth?mode=signup"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2.5 rounded-xl bg-[#3B1238] text-white text-xs font-semibold shadow-md"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
