
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth, db } from '../firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, sendPasswordResetEmail } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';
import { doc, setDoc } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';
import { FileText, ArrowLeft, Mail, Lock as LockIcon, User, ChevronRight, AlertCircle, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';

interface LoginProps {
  isSignup?: boolean;
}

const Login: React.FC<LoginProps> = ({ isSignup = false }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isSignup) {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        
        await setDoc(doc(db, "users", user.uid), {
          uid: user.uid,
          email: user.email,
          displayName: fullName,
          createdAt: Date.now(),
          role: 'user',
          balance: 0,
          unlockedTemplates: ['template01']
        });
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!email) {
      setError('Please enter your email first');
      return;
    }
    try {
      await sendPasswordResetEmail(auth, email);
      alert('Password reset email sent!');
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 selection:bg-indigo-100">
      <div className="absolute top-8 left-8">
        <Link 
          to="/" 
          className="inline-flex items-center space-x-2 text-slate-400 hover:text-slate-900 transition-colors font-bold text-xs uppercase tracking-widest group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Landing</span>
        </Link>
      </div>

      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-indigo-600 rounded-2xl text-white shadow-xl shadow-indigo-100 mb-6 group hover:rotate-6 transition-transform">
            <FileText className="w-7 h-7" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-2">
            {isSignup ? 'Begin your journey' : 'Access workspace'}
          </h2>
          <p className="text-slate-500 font-medium text-sm">
            {isSignup ? 'Create your professional identity in minutes' : 'Manage your career assets from one terminal'}
          </p>
        </div>

        <div className="bg-white p-8 sm:p-10 rounded-[32px] shadow-2xl shadow-indigo-900/5 border border-white">
          {error && (
            <div className="bg-rose-50 border border-rose-100 text-rose-600 p-4 rounded-xl text-xs font-bold mb-6 flex items-start space-x-3">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {isSignup && (
              <div className="space-y-2">
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">Full Name</label>
                <div className="relative group">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within:text-indigo-500 transition-colors" />
                  <input 
                    type="text" 
                    required 
                    placeholder="John Doe"
                    className="w-full bg-slate-50 border-2 border-slate-50 pl-11 pr-4 py-3.5 rounded-xl font-bold text-slate-800 outline-none focus:bg-white focus:border-indigo-600 transition-all"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">Email Terminal</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within:text-indigo-500 transition-colors" />
                <input 
                  type="email" 
                  required 
                  placeholder="name@example.com"
                  className="w-full bg-slate-50 border-2 border-slate-50 pl-11 pr-4 py-3.5 rounded-xl font-bold text-slate-800 outline-none focus:bg-white focus:border-indigo-600 transition-all"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center mb-1 ml-1">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">Secret Key</label>
                {!isSignup && (
                  <button type="button" onClick={handleForgotPassword} className="text-[10px] font-bold text-indigo-600 hover:text-indigo-800 uppercase tracking-widest">Reset Access</button>
                )}
              </div>
              <div className="relative group">
                <LockIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300 group-focus-within:text-indigo-500 transition-colors" />
                <input 
                  type="password" 
                  required 
                  placeholder="••••••••"
                  className="w-full bg-slate-50 border-2 border-slate-50 pl-11 pr-4 py-3.5 rounded-xl font-bold text-slate-800 outline-none focus:bg-white focus:border-indigo-600 transition-all"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full inline-flex items-center justify-center space-x-2 bg-indigo-600 text-white py-4 rounded-xl font-bold text-sm hover:bg-slate-900 shadow-lg shadow-indigo-100 transition-all active:scale-95 disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <span>{isSignup ? 'Initialize Protocol' : 'Authorized Entry'}</span>
                  <ChevronRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-slate-50 text-center">
            <p className="text-slate-400 text-sm font-medium">
              {isSignup ? 'Existing operator?' : 'New professional?'}
              <Link to={isSignup ? '/login' : '/signup'} className="ml-2 font-bold text-indigo-600 hover:text-indigo-800 underline underline-offset-4 decoration-indigo-200">
                {isSignup ? 'Access Account' : 'Initialize Profile'}
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

