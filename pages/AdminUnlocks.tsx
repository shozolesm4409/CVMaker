
import React from 'react';

interface AdminUnlocksProps {
  users: any[];
  templatePrices: any[];
  onDeleteUser: (userId: string, userName: string) => void;
}

const AdminUnlocks: React.FC<AdminUnlocksProps> = ({ users, templatePrices, onDeleteUser }) => {
  const subscribers = users.filter(u => (u.unlockedTemplates || []).length > 1);

  const getTemplateInfo = (id: string) => templatePrices.find(t => t.id === id);
  
  const calculateUserSpent = (unlockedTemplates: string[]) => {
    return unlockedTemplates.reduce((sum, tId) => {
      const info = getTemplateInfo(tId);
      // Only count price if not free and not the default template (which is usually free anyway)
      return sum + (info && !info.isFree ? parseInt(info.price || 0) : 0);
    }, 0);
  };

  const totalPremiumUnlocks = users.reduce((total, u) => total + ((u.unlockedTemplates || []).length - 1), 0);
  const totalRevenue = users.reduce((total, u) => total + calculateUserSpent(u.unlockedTemplates || []), 0);
  const averageRevenuePerSubscriber = subscribers.length > 0 ? (totalRevenue / subscribers.length).toFixed(2) : "0.00";

  return (
    <div className="space-y-10">
      {/* Pricing Analytics Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 p-10 rounded-[40px] text-white shadow-2xl shadow-indigo-600/20 relative overflow-hidden group">
          <div className="absolute -right-4 -bottom-4 text-white/10 text-8xl transition-transform group-hover:scale-110">
             <i className="fas fa-unlock-keyhole"></i>
          </div>
          <p className="text-[10px] font-black uppercase tracking-widest opacity-80 mb-2">Total Premium Unlocks</p>
          <h4 className="text-4xl font-black">{totalPremiumUnlocks}</h4>
          <p className="text-[10px] mt-4 opacity-60">Across all active accounts</p>
        </div>

        <div className="bg-slate-800/30 border border-slate-800 p-10 rounded-[40px] text-white shadow-sm relative overflow-hidden group">
          <div className="absolute -right-4 -bottom-4 text-white/5 text-8xl">
             <i className="fas fa-sack-dollar"></i>
          </div>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Total Unlock Revenue</p>
          <h4 className="text-4xl font-black text-emerald-400 tracking-tighter">৳{totalRevenue}</h4>
          <p className="text-[10px] mt-4 text-emerald-500/80 font-bold uppercase tracking-widest">Estimated Gross</p>
        </div>

        <div className="bg-slate-800/30 border border-slate-800 p-10 rounded-[40px] text-white shadow-sm relative overflow-hidden">
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Average ARPU (Unlocks)</p>
          <h4 className="text-4xl font-black text-indigo-400 tracking-tighter">৳{averageRevenuePerSubscriber}</h4>
          <p className="text-[10px] mt-4 text-slate-400 font-medium">Per Premium Subscriber</p>
        </div>
      </div>

      <div className="bg-slate-800/30 border border-slate-800 rounded-[60px] shadow-sm overflow-hidden backdrop-blur-md">
         <table className="w-full text-left">
            <thead className="bg-slate-800/50 border-b border-slate-700">
              <tr>
                <th className="px-12 py-8 text-[10px] font-black text-slate-400 uppercase tracking-[3px]">Subscriber Profile</th>
                <th className="px-12 py-8 text-[10px] font-black text-slate-400 uppercase tracking-[3px]">Purchase Inventory</th>
                <th className="px-12 py-8 text-[10px] font-black text-slate-400 uppercase tracking-[3px] text-right">Revenue Yield</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {subscribers.map(u => {
                const userSpent = calculateUserSpent(u.unlockedTemplates);
                return (
                  <tr key={u.id} className="hover:bg-white/5 transition-colors group">
                    <td className="px-12 py-8">
                       <div className="flex items-center space-x-4">
                          <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-slate-400 border border-slate-600">
                             <i className="fas fa-user text-xs"></i>
                          </div>
                          <div>
                             <div className="font-black text-lg text-white group-hover:text-indigo-400 transition-colors">{u.displayName || 'Unnamed User'}</div>
                             <div className="text-xs text-slate-500 font-bold tracking-wider mt-1 uppercase">{u.email}</div>
                          </div>
                       </div>
                    </td>
                    <td className="px-12 py-8">
                       <div className="flex flex-wrap gap-2">
                         {(u.unlockedTemplates || []).map((tId: string) => {
                           const info = getTemplateInfo(tId);
                           const isFree = info?.isFree || tId === 'template01';
                           return (
                             <span key={tId} className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest flex items-center space-x-2 ${isFree ? 'bg-slate-700/50 text-slate-500' : 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30'}`}>
                               <i className={`fas ${isFree ? 'fa-box-open' : 'fa-gem'} text-[8px]`}></i>
                               <span>{info?.name || tId}</span>
                               {!isFree && <span className="ml-1 text-indigo-300/60 font-mono">(৳{info?.price})</span>}
                             </span>
                           );
                         })}
                       </div>
                    </td>
                    <td className="px-12 py-8 text-right">
                       <div className="flex flex-col items-end">
                          <div className="font-black text-2xl text-emerald-400 tracking-tighter">৳{userSpent}</div>
                          <div className="flex items-center space-x-3 mt-2">
                             <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Total Contribution</div>
                             <button 
                               onClick={() => onDeleteUser(u.id, u.displayName || u.email)}
                               className="p-1.5 bg-rose-500/10 text-rose-500 border border-rose-500/20 rounded-md hover:bg-rose-500 hover:text-white transition-all scale-75"
                               title="Remove Subscriber"
                             >
                                <i className="fas fa-trash-alt text-[10px]"></i>
                             </button>
                          </div>
                       </div>
                    </td>
                  </tr>
                );
              })}
              {subscribers.length === 0 && (
                <tr><td colSpan={3} className="p-20 text-center font-black text-slate-500 uppercase tracking-widest">Zero premium subscriptions detected in memory.</td></tr>
              )}
            </tbody>
         </table>
      </div>
    </div>
  );
};

export default AdminUnlocks;
