'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Lock, Mail, User, Github } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';

export default function SignupPage() {
  const [name, setName] = useState('Alex Founder');
  const [email, setEmail] = useState('founder@vector.ai');
  const [password, setPassword] = useState('••••••••');
  const { signup, loginWithProvider, isAuthenticated } = useAuth();
  const router = useRouter();

  if (typeof window !== 'undefined' && isAuthenticated) {
    router.replace('/workspaces');
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    signup(email, password, name);
    router.push('/workspaces');
  };

  const handleProvider = (provider: 'google' | 'github') => {
    loginWithProvider(provider);
    router.push('/workspaces');
  };

  return (
    <div className="min-h-screen bg-[#FFF1D6] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-[#FFD6B8] blob-1 opacity-70 filter blur-xl animate-float-slow" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#4FC3C8] blob-2 opacity-50 filter blur-2xl animate-float-slow" style={{ animationDelay: '2s' }} />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white border-3 border-[#1E1E2A] rounded-3xl p-6 sm:p-8 shadow-[8px_8px_0px_#1E1E2A] relative z-10 space-y-6"
      >
        {/* Header Logo */}
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center gap-2 group mb-2">
            <div className="bg-[#FF7B6B] text-white px-4 py-2 rounded-xl border-2 border-[#1E1E2A] shadow-[2.5px_2.5px_0px_#1E1E2A] flex items-center gap-2 -rotate-2">
              <Sparkles size={18} className="text-[#FFD84D]" />
              <span className="font-heading font-extrabold text-lg text-[#1E1E2A]">
                Vector<span className="text-[#FFD84D]">.ai</span>
              </span>
            </div>
          </Link>

          <h1 className="font-heading font-black text-2xl text-[#1E1E2A]">Create Your Account</h1>
          <p className="font-body text-xs text-[#1E1E2A]/75">
            Start building AI-powered startup workspaces in minutes.
          </p>
        </div>

        {/* OAuth Buttons */}
        <div className="space-y-2.5">
          <button
            onClick={() => handleProvider('google')}
            type="button"
            className="w-full bg-[#FFF1D6] hover:bg-[#FFD84D] text-[#1E1E2A] font-heading font-extrabold text-xs sm:text-sm py-3 px-4 rounded-2xl border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A] transition-all flex items-center justify-center gap-2"
          >
            <svg width="16" height="16" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
            </svg>
            <span>Continue with Google</span>
          </button>

          <button
            onClick={() => handleProvider('github')}
            type="button"
            className="w-full bg-[#FFF1D6] hover:bg-[#FFD84D] text-[#1E1E2A] font-heading font-extrabold text-xs sm:text-sm py-3 px-4 rounded-2xl border-2 border-[#1E1E2A] shadow-[3px_3px_0px_#1E1E2A] transition-all flex items-center justify-center gap-2"
          >
            <Github size={16} />
            <span>Continue with GitHub</span>
          </button>
        </div>

        {/* Divider */}
        <div className="relative flex items-center justify-center">
          <div className="border-t border-[#1E1E2A]/20 w-full" />
          <span className="bg-white px-3 font-heading font-extrabold text-[10px] text-[#1E1E2A]/60 uppercase">OR REGISTER</span>
          <div className="border-t border-[#1E1E2A]/20 w-full" />
        </div>

        {/* Signup Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-heading font-extrabold text-[#1E1E2A]">Full Name</label>
            <div className="relative">
              <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#1E1E2A]/50" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-[#FFF1D6] text-[#1E1E2A] font-body text-xs sm:text-sm pl-10 pr-4 py-3 rounded-2xl border-2 border-[#1E1E2A] focus:outline-none focus:bg-white"
                placeholder="Alex Founder"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-heading font-extrabold text-[#1E1E2A]">Email Address</label>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#1E1E2A]/50" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-[#FFF1D6] text-[#1E1E2A] font-body text-xs sm:text-sm pl-10 pr-4 py-3 rounded-2xl border-2 border-[#1E1E2A] focus:outline-none focus:bg-white"
                placeholder="founder@startup.com"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-heading font-extrabold text-[#1E1E2A]">Password</label>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#1E1E2A]/50" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-[#FFF1D6] text-[#1E1E2A] font-body text-xs sm:text-sm pl-10 pr-4 py-3 rounded-2xl border-2 border-[#1E1E2A] focus:outline-none focus:bg-white"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#FF7B6B] hover:bg-[#FFD84D] text-white hover:text-[#1E1E2A] font-heading font-extrabold text-sm py-3.5 px-4 rounded-2xl border-2 border-[#1E1E2A] shadow-[4px_4px_0px_#1E1E2A] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0px_#1E1E2A] transition-all flex items-center justify-center gap-2"
          >
            <span>Create Account & Start</span>
            <ArrowRight size={16} />
          </button>
        </form>

        <p className="text-center font-body text-xs text-[#1E1E2A]/80">
          Already have an account?{' '}
          <Link href="/login" className="font-heading font-extrabold text-[#FF7B6B] hover:underline">
            Log In
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
