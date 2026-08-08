import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, Lock, Mail, User, KeyRound, CheckCircle2 } from 'lucide-react';

interface AuthPageProps {
  onLoginSuccess: () => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onLoginSuccess }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialMode = (searchParams.get('mode') as 'login' | 'signup' | 'forgot' | 'reset') || 'login';
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot' | 'reset'>(initialMode);

  // Form Fields
  const [firstName, setFirstName] = useState('Amahle');
  const [surname, setSurname] = useState('Dlamini');
  const [email, setEmail] = useState('amahle.dlamini@university.ac.za');
  const [password, setPassword] = useState('password123');
  const [confirmPassword, setConfirmPassword] = useState('password123');
  const [rememberMe, setRememberMe] = useState(true);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    onLoginSuccess();
    navigate('/dashboard');
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    onLoginSuccess();
    navigate('/dashboard');
  };

  const handleForgot = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedMessage('Password reset link sent! Check your mock email inbox.');
  };

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedMessage('Your password has been successfully reset.');
    setTimeout(() => {
      setMode('login');
      setSubmittedMessage(null);
    }, 1500);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#3B1238]/15 shadow-xl space-y-6">
        
        {/* Brand Top Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-full bg-[#3B1238] text-white flex items-center justify-center mx-auto shadow-md border border-[#C57B26]">
            <Sparkles className="w-6 h-6 text-[#C57B26]" />
          </div>
          <h1 className="font-serif text-2xl font-bold text-[#3B1238]">
            {mode === 'login' && 'Welcome back to EVE'}
            {mode === 'signup' && 'Create Your EVE Account'}
            {mode === 'forgot' && 'Reset Password'}
            {mode === 'reset' && 'Set New Password'}
          </h1>
          <p className="text-xs text-[#2C1820]/80 font-medium">
            Continue your reproductive-health learning journey.
          </p>
        </div>

        {submittedMessage && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-medium text-center">
            {submittedMessage}
          </div>
        )}

        {/* LOGIN FORM */}
        {mode === 'login' && (
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1 text-xs">
              <label className="font-semibold text-[#3B1238]">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#3B1238]"
                />
              </div>
            </div>

            <div className="space-y-1 text-xs">
              <label className="font-semibold text-[#3B1238]">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#3B1238]"
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 text-gray-700 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-gray-300 text-[#3B1238] focus:ring-[#3B1238]"
                />
                <span className="text-[#2C1820]/80 font-medium">Remember me</span>
              </label>
              <button
                type="button"
                onClick={() => setMode('forgot')}
                className="text-[11px] text-[#C57B26] hover:underline font-semibold"
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#3B1238] hover:bg-[#270B25] text-white text-xs font-semibold shadow-md transition-all cursor-pointer"
            >
              Sign In (Demo)
            </button>

            <div className="pt-2 text-center text-xs text-gray-600">
              Don't have an account?{' '}
              <button
                type="button"
                onClick={() => setMode('signup')}
                className="font-bold text-[#3B1238] hover:underline"
              >
                Sign Up
              </button>
            </div>
          </form>
        )}

        {/* SIGNUP FORM */}
        {mode === 'signup' && (
          <form onSubmit={handleSignup} className="space-y-3">
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-[#3B1238]">First Name</label>
                <input
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#3B1238]"
                />
              </div>
              <div className="space-y-1">
                <label className="font-semibold text-[#3B1238]">Surname</label>
                <input
                  type="text"
                  required
                  value={surname}
                  onChange={(e) => setSurname(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#3B1238]"
                />
              </div>
            </div>

            <div className="space-y-1 text-xs">
              <label className="font-semibold text-[#3B1238]">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#3B1238]"
              />
            </div>

            <div className="space-y-1 text-xs">
              <label className="font-semibold text-[#3B1238]">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#3B1238]"
              />
            </div>

            <div className="space-y-1 text-xs">
              <label className="font-semibold text-[#3B1238]">Confirm Password</label>
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#3B1238]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#3B1238] hover:bg-[#270B25] text-white text-xs font-semibold shadow-md transition-all cursor-pointer mt-2"
            >
              Create Account (Demo)
            </button>

            <div className="pt-2 text-center text-xs text-gray-600">
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => setMode('login')}
                className="font-bold text-[#3B1238] hover:underline"
              >
                Sign In
              </button>
            </div>
          </form>
        )}

        {/* FORGOT PASSWORD FORM */}
        {mode === 'forgot' && (
          <form onSubmit={handleForgot} className="space-y-4">
            <div className="space-y-1 text-xs">
              <label className="font-semibold text-[#3B1238]">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-2.5 rounded-xl border border-gray-300 text-xs focus:ring-2 focus:ring-[#3B1238]"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#3B1238] text-white text-xs font-semibold shadow-md cursor-pointer"
            >
              Send Reset Link
            </button>

            <div className="text-center text-xs">
              <button
                type="button"
                onClick={() => setMode('login')}
                className="text-gray-600 hover:text-[#3B1238] font-semibold"
              >
                ← Back to Login
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};
