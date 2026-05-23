/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Shield, KeyRound, Building, Users, CreditCard, Lock, ArrowRight, CornerDownLeft } from 'lucide-react';

export type AuthMode = 'login' | 'register' | 'forgot' | 'workspace';

interface AuthScreensProps {
  initialMode: AuthMode;
  onAuthSuccess: (workspaceName: string) => void;
  onNavigateLanding: () => void;
}

export default function AuthScreens({ initialMode, onAuthSuccess, onNavigateLanding }: AuthScreensProps) {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [workspaceName, setWorkspaceName] = useState('Operations Analytics Pool');
  const [teamSize, setTeamSize] = useState<'individual' | 'small' | 'enterprise'>('small');
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    // Simulate standard professional authentication flow delays
    setTimeout(() => {
      setLoading(false);
      if (mode === 'login' || mode === 'register') {
        setMode('workspace');
      } else if (mode === 'workspace') {
        if (!workspaceName.trim()) {
          setErrorMsg('Workspace identifier label cannot be blank.');
          return;
        }
        onAuthSuccess(workspaceName);
      } else if (mode === 'forgot') {
        setErrorMsg('Recovery token issued successfully. Please check your system administrator inbox.');
      }
    }, 800);
  };

  return (
    <div id="auth-root" className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col justify-between py-12 px-6">
      {/* Top logo header */}
      <div className="max-w-md w-full mx-auto flex items-center justify-center mb-8">
        <button onClick={onNavigateLanding} className="flex items-center justify-center gap-2.5 group animate-fade-in" title="Return to Landing">
          <div className="w-8 h-8 rounded bg-blue-600 flex items-center justify-center text-white font-mono font-bold text-sm shadow-sm hover:scale-105 transition-transform duration-200">
            P
          </div>
        </button>
      </div>

      <div className="max-w-md w-full mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded border border-slate-200 shadow-md p-8"
        >
          {/* Sign In State */}
          {mode === 'login' && (
            <div>
              <div className="mb-6">
                <h2 className="text-xl font-medium tracking-tight text-slate-900 mb-1">
                  Sign In
                </h2>
                <p className="text-xs text-slate-500 font-sans">
                  Enter your credentials to access your workspace.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-600 mb-1.5 font-medium">
                    Email Address
                  </label>
                  <input
                    id="login-email-input"
                    type="email"
                    required
                    placeholder="name@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-xs font-sans px-3 py-2 border border-slate-200 rounded focus:outline-none focus:border-slate-800 transition-colors"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-600 font-medium">
                      Password
                    </label>
                    <button
                      type="button"
                      id="link-forgot-pass"
                      onClick={() => setMode('forgot')}
                      className="text-[10px] font-mono text-slate-500 hover:text-slate-900"
                    >
                      Forgot?
                    </button>
                  </div>
                  <input
                    id="login-password-input"
                    type="password"
                    required
                    placeholder="••••••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full text-xs font-sans px-3 py-2 border border-slate-200 rounded focus:outline-none focus:border-slate-800 transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  id="submit-login"
                  disabled={loading}
                  className="w-full py-2.5 bg-slate-900 text-white rounded text-xs font-medium hover:bg-slate-800 flex items-center justify-center gap-2 transition-colors disabled:opacity-75"
                >
                  {loading ? 'Signing In...' : 'Sign In'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>

              <div className="mt-6 pt-6 border-t border-slate-100 flex justify-between text-xs font-sans text-slate-600">
                <span>Not registered yet?</span>
                <button
                  onClick={() => setMode('register')}
                  id="link-to-register"
                  className="font-medium text-slate-950 hover:underline"
                >
                  Create New Account
                </button>
              </div>
            </div>
          )}

          {/* Sign Up State */}
          {mode === 'register' && (
            <div>
              <div className="mb-6">
                <h2 className="text-xl font-medium tracking-tight text-slate-900 mb-1">
                  Create Account
                </h2>
                <p className="text-xs text-slate-500">
                  Begin setting up your analytics workspace dashboard.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-600 mb-1.5 font-medium">
                    Full Name
                  </label>
                  <input
                    id="register-name"
                    type="text"
                    required
                    placeholder="Alex Rivera"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full text-xs font-sans px-3 py-2 border border-slate-200 rounded focus:outline-none focus:border-slate-800 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-600 mb-1.5 font-medium">
                    Email Address
                  </label>
                  <input
                    id="register-email"
                    type="email"
                    required
                    placeholder="name@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-xs font-sans px-3 py-2 border border-slate-200 rounded focus:outline-none focus:border-slate-800 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-600 mb-1.5 font-medium">
                    Password
                  </label>
                  <input
                    id="register-pass"
                    type="password"
                    required
                    placeholder="Minimum 8 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full text-xs font-sans px-3 py-2 border border-slate-200 rounded focus:outline-none focus:border-slate-800 transition-colors"
                  />
                </div>

                <div className="flex items-center gap-2 py-1 text-[11px] text-slate-500 font-sans">
                  <Shield className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>By signing up, you agree to the Terms of Service.</span>
                </div>

                <button
                  type="submit"
                  id="submit-register"
                  disabled={loading}
                  className="w-full py-2.5 bg-slate-900 text-white rounded text-xs font-medium hover:bg-slate-800 flex items-center justify-center gap-2 transition-colors disabled:opacity-75"
                >
                  {loading ? 'Creating account...' : 'Create Account'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>

              <div className="mt-6 pt-6 border-t border-slate-100 flex justify-between text-xs font-sans text-slate-600">
                <span>Already authenticated?</span>
                <button
                  onClick={() => setMode('login')}
                  id="link-to-login"
                  className="font-medium text-slate-950 hover:underline"
                >
                  Sign In
                </button>
              </div>
            </div>
          )}

          {/* Forgot Password State */}
          {mode === 'forgot' && (
            <div>
              <div className="mb-6">
                <h2 className="text-xl font-medium tracking-tight text-slate-900 mb-1">
                  Reset Password
                </h2>
                <p className="text-xs text-slate-500">
                  Enter your email address to reset your password.
                </p>
              </div>

              {errorMsg && (
                <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs rounded mb-4 font-sans">
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-600 mb-1.5 font-medium">
                    Email Address
                  </label>
                  <input
                    id="forgot-email"
                    type="email"
                    required
                    placeholder="name@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full text-xs font-sans px-3 py-2 border border-slate-200 rounded focus:outline-none focus:border-slate-800 transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  id="submit-forgot"
                  className="w-full py-2 bg-slate-900 text-white rounded text-xs font-medium hover:bg-slate-800 flex items-center justify-center gap-2 transition-colors"
                >
                  Send Reset Link
                </button>

                <button
                  type="button"
                  id="forgot-back-login"
                  onClick={() => setMode('login')}
                  className="w-full py-2 bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100 rounded text-xs font-medium transition-colors"
                >
                  Cancel and Return to Sign In
                </button>
              </form>
            </div>
          )}

          {/* Workspace Selection State */}
          {mode === 'workspace' && (
            <div>
              <div className="mb-6">
                <h2 className="text-xl font-medium tracking-tight text-slate-900 mb-1">
                  Workspace Setup
                </h2>
                <p className="text-xs text-slate-500">
                  Configure your dashboard name and team permissions.
                </p>
              </div>

              {errorMsg && (
                <div className="p-3 bg-rose-50 text-rose-800 border border-rose-200 text-xs rounded mb-4 font-sans">
                  {errorMsg}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-600 mb-1.5 font-medium">
                    Workspace Name
                  </label>
                  <div className="relative">
                    <Building className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                    <input
                      id="workspace-name-input"
                      type="text"
                      required
                      placeholder="e.g. Operations Analytics"
                      value={workspaceName}
                      onChange={(e) => setWorkspaceName(e.target.value)}
                      className="w-full text-xs font-sans pl-9 pr-3 py-2 border border-slate-200 rounded focus:outline-none focus:border-slate-800 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase font-mono tracking-wider text-slate-600 mb-2 font-medium">
                    Workspace Scope
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      id="team-scope-1"
                      onClick={() => setTeamSize('individual')}
                      className={`p-3 rounded border text-left transition-colors flex flex-col justify-between h-20 ${
                        teamSize === 'individual' ? 'border-slate-900 bg-slate-50/50 ring-1 ring-slate-950' : 'border-slate-200 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <Lock className="w-4 h-4 text-slate-600" />
                      <div>
                        <span className="block text-[10px] font-semibold text-slate-900 font-sans">Personal</span>
                        <span className="block text-[8px] text-slate-500 font-mono">1 user sandbox</span>
                      </div>
                    </button>

                    <button
                      type="button"
                      id="team-scope-2"
                      onClick={() => setTeamSize('small')}
                      className={`p-3 rounded border text-left transition-colors flex flex-col justify-between h-20 ${
                        teamSize === 'small' ? 'border-slate-900 bg-slate-50/50 ring-1 ring-slate-950' : 'border-slate-200 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <Users className="w-4 h-4 text-slate-600" />
                      <div>
                        <span className="block text-[10px] font-semibold text-slate-900 font-sans">Team Workspace</span>
                        <span className="block text-[8px] text-slate-500 font-mono">Up to 15 members</span>
                      </div>
                    </button>

                    <button
                      type="button"
                      id="team-scope-3"
                      onClick={() => setTeamSize('enterprise')}
                      className={`p-3 rounded border text-left transition-colors flex flex-col justify-between h-20 ${
                        teamSize === 'enterprise' ? 'border-slate-900 bg-slate-50/50 ring-1 ring-slate-950' : 'border-slate-200 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <Building className="w-4 h-4 text-slate-600" />
                      <div>
                        <span className="block text-[10px] font-semibold text-slate-900 font-sans">Enterprise</span>
                        <span className="block text-[8px] text-slate-500 font-mono">Unlimited users</span>
                      </div>
                    </button>
                  </div>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-100 rounded text-[10px] text-slate-500 leading-normal flex items-start gap-2.5">
                  <CreditCard className="w-3.5 h-3.5 text-slate-600 mt-0.5 shrink-0" />
                  <span>
                    Manage and share dynamic dashboards, custom calculations, and reports with your collaborators on-demand.
                  </span>
                </div>

                <button
                  type="submit"
                  id="workspace-launch-btn"
                  disabled={loading}
                  className="w-full py-2.5 bg-slate-900 text-white hover:bg-slate-800 rounded text-xs font-medium flex items-center justify-center gap-2 transition-colors disabled:opacity-75"
                >
                  {loading ? 'Setting up Workspace...' : 'Launch Workspace'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            </div>
          )}
        </motion.div>
      </div>

      {/* Auth Footer */}
      <div className="text-center text-[10px] font-sans text-slate-400 mt-12">
        PrismFlow Analytics © 2026. All rights reserved.
      </div>
    </div>
  );
}
