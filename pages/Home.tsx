
import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Bot, FileDown, ArrowRight, Star, ShieldCheck, Zap } from 'lucide-react';
import { cn } from '../lib/utils';

const Home: React.FC = () => {
  return (
    <div className="overflow-hidden bg-white selection:bg-indigo-100 selection:text-indigo-900">
      {/* Hero Section */}
      <section className="relative pt-16 pb-32 lg:pt-32 lg:pb-48 overflow-hidden">
        {/* Abstract Background Orbs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none overflow-hidden -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-50 rounded-full blur-[120px] opacity-60"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-50 rounded-full blur-[120px] opacity-60"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          <div className="lg:w-1/2 text-center lg:text-left space-y-8">
            <div className="inline-flex items-center space-x-3 bg-white border border-slate-200 px-4 py-2 rounded-full shadow-sm anim-fade-in">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-600"></span>
              </span>
              <span className="text-[11px] font-bold text-slate-600 uppercase tracking-widest">v3.0 AI Engine Live</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-[1.1] tracking-tight anim-fade-up">
              Craft Your Professional <span className="text-indigo-600 relative inline-block">Identity<span className="absolute bottom-2 left-0 w-full h-3 bg-indigo-100 -z-10 -rotate-1"></span></span>
            </h1>
            
            <p className="text-lg lg:text-xl text-slate-500 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium anim-fade-up delay-100">
              Build high-impact, ATS-optimized CVs in minutes with our world-class editor and professional designer templates.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4 anim-fade-up delay-200">
              <Link to="/editor/new" className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-slate-900 transition-all shadow-xl shadow-indigo-100 hover:shadow-indigo-200 active:scale-95">
                <span>Start Building</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/templates" className="w-full sm:w-auto inline-flex items-center justify-center bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-xl font-bold text-lg hover:border-indigo-600 transition-all shadow-sm hover:shadow-md active:scale-95">
                Gallery
              </Link>
            </div>

            <div className="flex items-center justify-center lg:justify-start space-x-8 pt-8 anim-fade-up delay-300 opacity-70">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} className="w-10 h-10 rounded-full border-2 border-white" alt="Avatar" />
                ))}
              </div>
              <div className="text-left">
                <div className="flex items-center space-x-1 text-amber-400">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-3 h-3 fill-current" />)}
                </div>
                <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest mt-1">10k+ Careers Accelerated</p>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 relative anim-zoom-in">
            <div className="relative group">
              {/* Decorative Elements */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500/10 to-blue-500/10 rounded-[40px] blur-2xl group-hover:blur-3xl transition-all duration-700"></div>
              
              <div className="relative bg-white p-3 sm:p-5 rounded-[32px] shadow-2xl border border-slate-100 transform -rotate-2 group-hover:rotate-0 transition-all duration-700">
                <div className="rounded-2xl overflow-hidden aspect-[3/4] relative">
                  <img 
                    src="https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=2070&auto=format&fit=crop" 
                    alt="CV Showcase" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  />
                  <div className="absolute inset-0 bg-indigo-900/10"></div>
                </div>
              </div>

              {/* Floaties */}
              <div className="absolute -left-12 top-1/4 bg-white p-4 rounded-2xl shadow-xl border border-slate-50 hidden xl:block animate-bounce-slow">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">ATS Score</p>
                    <p className="text-lg font-bold text-slate-900">98% Pass</p>
                  </div>
                </div>
              </div>

              <div className="absolute -right-8 bottom-1/4 bg-white p-4 rounded-2xl shadow-xl border border-slate-50 hidden xl:block animate-pulse">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                    <Zap className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Speed</p>
                    <p className="text-lg font-bold text-slate-900">4m Build</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-20 space-y-4">
            <h2 className="text-[11px] font-bold text-indigo-600 uppercase tracking-[0.3em]">Operational Advantages</h2>
            <h3 className="text-4xl font-bold text-slate-900 tracking-tight">Engineered for your success</h3>
            <p className="text-slate-500 font-medium">Traditional methods fail in the modern landscape. We provide the edge you need.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {[
              { 
                title: "AI Synthesis", 
                desc: "Gemini-powered natural language processing that optimizes your professional narrative for maximum conversion.", 
                icon: Sparkles,
                color: "bg-indigo-50 text-indigo-600"
              },
              { 
                title: "ATS Compliance", 
                desc: "Precision layout architecture designed specifically to exceed standard recruitment bot identification criteria.", 
                icon: Bot,
                color: "bg-emerald-50 text-emerald-600"
              },
              { 
                title: "Vector Export", 
                desc: "High-fidelity PDF synthesis ensuring your document remains perfectly crisp across all digital and print mediums.", 
                icon: FileDown,
                color: "bg-blue-50 text-blue-600" 
              }
            ].map((f, i) => (
              <div key={i} className="bg-white p-10 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 group">
                <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-8 transition-transform group-hover:scale-110", f.color)}>
                  <f.icon className="w-7 h-7" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-4 tracking-tight">{f.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed font-medium">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer / CTA Block */}
      <section className="py-24 px-6 lg:px-8">
        <div className="max-w-5xl mx-auto bg-slate-900 rounded-[48px] p-12 lg:p-24 relative overflow-hidden text-center text-white">
          <div className="absolute top-0 right-0 p-24 opacity-10 pointer-events-none">
            <Sparkles className="w-96 h-96" />
          </div>
          <div className="relative z-10 max-w-2xl mx-auto space-y-10">
            <h2 className="text-4xl lg:text-6xl font-bold tracking-tight leading-tight">Ready to transform your trajectory?</h2>
            <p className="text-slate-400 text-lg lg:text-xl font-medium">Join 10,000+ professionals who use ElevateCV to secure top-tier interviews globally.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/signup" className="bg-white text-slate-900 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-slate-100 transition-all active:scale-95 shadow-xl">
                Get Started for Free
              </Link>
              <div className="px-6 py-4 flex items-center space-x-3 text-slate-500 text-sm font-bold uppercase tracking-widest border border-slate-800 rounded-2xl">
                <span>No Card Required</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(-5%); transition-timing-function: cubic-bezier(0.8, 0, 1, 1); }
          50% { transform: translateY(0); transition-timing-function: cubic-bezier(0, 0, 0.2, 1); }
        }
        .animate-bounce-slow { animation: bounce-slow 4s infinite; }
        
        .anim-fade-in { animation: fadeIn 1s ease-out forwards; }
        .anim-fade-up { animation: fadeUp 1s ease-out forwards; opacity: 0; }
        .anim-zoom-in { animation: zoomIn 1s cubic-bezier(0.16, 1, 0.3, 1) forwards; opacity: 0; }
        
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes zoomIn { from { opacity: 0; transform: scale(0.9); } to { opacity: 1; transform: scale(1); } }
      `}</style>
    </div>
  );
};

export default Home;

