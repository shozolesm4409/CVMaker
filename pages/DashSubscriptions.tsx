
import React from 'react';
import { Link } from 'react-router-dom';
import { UserProfile } from '../types';
import { Gem, Lock, Unlock, CheckCircle2, ChevronRight, Layout } from 'lucide-react';
import { cn } from '../lib/utils';

interface DashSubscriptionsProps {
  pricing: any[];
  userData: UserProfile | null;
  handleUnlockTemplate: (templateId: string, templateName: string, costStr: string) => void;
}

const DashSubscriptions: React.FC<DashSubscriptionsProps> = ({ pricing, userData, handleUnlockTemplate }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8">
       {pricing.map((t: any) => {
         const isOwned = userData?.unlockedTemplates?.includes(t.id);
         return (
            <div 
            key={t.id} 
            className={cn(
              "relative bg-white p-6 rounded-xl border transition-all duration-500 overflow-hidden group",
              isOwned 
                ? "border-indigo-600 shadow-xl shadow-indigo-100/50" 
                : "border-slate-100 shadow-sm hover:border-indigo-200 hover:shadow-lg"
            )}
           >
              {isOwned && (
                <div className="absolute -right-8 -top-8 w-16 h-16 bg-indigo-600 flex items-end justify-center pb-2 rotate-45 text-white">
                  <CheckCircle2 className="w-3.5 h-3.5 -rotate-45" />
                </div>
              )}
              
              <div className={cn(
                "w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110 duration-500",
                isOwned ? "bg-indigo-50 text-indigo-600" : "bg-slate-50 text-slate-300"
              )}>
                 {isOwned ? <Gem className="w-6 h-6" /> : <Lock className="w-6 h-6" />}
              </div>
              
              <div className="mb-6">
                <h4 className="text-lg font-bold text-slate-900 mb-1">{t.name}</h4>
                <div className="flex items-center space-x-2">
                  <div className={cn("w-1.5 h-1.5 rounded-full", isOwned ? "bg-indigo-500" : "bg-slate-300")}></div>
                  <p className={cn(
                    "text-[9px] font-bold uppercase tracking-widest",
                    isOwned ? "text-indigo-500" : "text-slate-400"
                  )}>
                    {isOwned ? 'Lifetime Access' : t.isFree ? 'Free Template' : `Premium Design`}
                  </p>
                </div>
              </div>

              {!isOwned && (
                <div className="flex items-baseline space-x-1 mb-6">
                  <span className="text-xs font-medium text-slate-400">৳</span>
                  <span className="text-2xl font-bold text-slate-900">{t.price}</span>
                  <span className="text-[10px] text-slate-400 ml-1">/ one-time</span>
                </div>
              )}
              
              {isOwned ? (
                <Link 
                  to="/editor/new" 
                  className="w-full inline-flex items-center justify-center space-x-2 bg-indigo-600 text-white py-3 rounded-lg font-bold text-xs shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95"
                >
                  <Layout className="w-3.5 h-3.5" />
                  <span>Use Template</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              ) : (
                <button 
                  onClick={() => handleUnlockTemplate(t.id, t.name, t.price)}
                  className="w-full inline-flex items-center justify-center space-x-2 bg-slate-900 text-white py-3 rounded-lg font-bold text-xs hover:bg-indigo-600 transition-all shadow-md active:scale-95"
                >
                  <Unlock className="w-3.5 h-3.5" />
                  <span>Unlock for ৳{t.price}</span>
                </button>
              )}
           </div>
         );
       })}
    </div>
  );
};

export default DashSubscriptions;

