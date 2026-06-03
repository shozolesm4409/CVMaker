
import React from 'react';
import { Link } from 'react-router-dom';
import { UserProfile } from '../types';

interface DashboardSubscriptionsProps {
  pricing: any[];
  userData: UserProfile | null;
  handleUnlockTemplate: (templateId: string, templateName: string, costStr: string) => void;
}

const DashboardSubscriptions: React.FC<DashboardSubscriptionsProps> = ({ pricing, userData, handleUnlockTemplate }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-10">
       {pricing.map((t: any) => {
         const isOwned = userData?.unlockedTemplates?.includes(t.id);
         return (
           <div key={t.id} className={`bg-white p-10 rounded-[48px] border-2 transition-all duration-500 ${isOwned ? 'border-indigo-600 shadow-2xl shadow-indigo-50' : 'border-gray-50 shadow-sm hover:border-indigo-100'}`}>
              <div className={`w-24 h-24 rounded-[32px] flex items-center justify-center text-5xl mb-8 ${isOwned ? 'bg-indigo-600 text-white' : 'bg-gray-50 text-gray-300'}`}>
                 {isOwned ? '💎' : '🔒'}
              </div>
              <h4 className="text-2xl font-black text-gray-900 mb-2">{t.name}</h4>
              <p className={`text-[10px] font-black uppercase tracking-[2px] mb-8 ${isOwned ? 'text-indigo-400' : 'text-gray-400'}`}>
                 {isOwned ? 'Lifetime Premium Access' : t.isFree ? 'Public Free Access' : `Premium: ৳${t.price}`}
              </p>
              
              {isOwned ? (
                <Link to="/editor/new" className="w-full bg-indigo-600 text-white py-5 rounded-3xl font-black text-center block shadow-xl shadow-indigo-100">Create CV Now</Link>
              ) : (
                <button 
                  onClick={() => handleUnlockTemplate(t.id, t.name, t.price)}
                  className="w-full bg-gray-50 text-gray-900 py-5 rounded-3xl font-black hover:bg-indigo-600 hover:text-white transition-all shadow-sm"
                >
                  Unlock Design (৳{t.price})
                </button>
              )}
           </div>
         );
       })}
    </div>
  );
};

export default DashboardSubscriptions;
