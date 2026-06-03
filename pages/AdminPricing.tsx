
import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import { Tag, Save, Zap, Shield, Check, DollarSign } from 'lucide-react';
import { cn } from '../lib/utils';

interface AdminPricingProps {
  pricing: any[];
  onSave: (updatedPricing: any[]) => void;
}

const AdminPricing: React.FC<AdminPricingProps> = ({ pricing, onSave }) => {
  const [localPricing, setLocalPricing] = useState<any[]>([]);

  useEffect(() => {
    setLocalPricing(pricing);
  }, [pricing]);

  const handlePriceChange = (id: string, field: string, value: any) => {
    setLocalPricing(prev => prev.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  const handleSubmit = async () => {
    const result = await Swal.fire({
      title: 'Update Pricing Engine?',
      text: 'Changes will affect all new template unlocks site-wide.',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#6366f1',
      background: '#0f172a',
      color: '#f8fafc',
      confirmButtonText: 'Deploy Changes'
    });

    if (result.isConfirmed) {
      onSave(localPricing);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10">
       <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {localPricing.map(p => (
             <div 
              key={p.id} 
              className={cn(
                "bg-[#0F172A] border border-slate-800 p-8 rounded-3xl space-y-6 transition-all relative group overflow-hidden",
                p.isFree ? "hover:border-emerald-500/30" : "hover:border-indigo-500/30"
              )}
             >
                <div className="flex justify-between items-start">
                   <div className={cn(
                     "w-10 h-10 rounded-xl flex items-center justify-center",
                     p.isFree ? "bg-emerald-500/10 text-emerald-400" : "bg-indigo-500/10 text-indigo-400"
                   )}>
                      <Tag className="w-5 h-5" />
                   </div>
                   <div className="text-right">
                      <span className={cn(
                        "px-3 py-1 rounded-lg text-[9px] font-bold uppercase tracking-widest border",
                        p.isFree ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-indigo-500/10 text-indigo-400 border-indigo-500/20"
                      )}>
                         {p.isFree ? 'Public' : 'Premium'}
                      </span>
                   </div>
                </div>

                <div className="space-y-5">
                   <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">Template Label</label>
                      <input 
                        type="text" 
                        value={p.name}
                        onChange={(e) => handlePriceChange(p.id, 'name', e.target.value)}
                        className="w-full bg-[#020617] border border-slate-800 focus:border-indigo-500 px-4 py-3 rounded-xl text-white font-bold text-sm outline-none transition"
                      />
                   </div>
                   
                   <div className="space-y-4">
                      <div>
                         <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">Price (৳)</label>
                         <div className="relative">
                            <DollarSign className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-600" />
                            <input 
                              type="number" 
                              disabled={p.isFree}
                              value={p.price}
                              onChange={(e) => handlePriceChange(p.id, 'price', e.target.value)}
                              className={cn(
                                "w-full bg-[#020617] border border-slate-800 focus:border-indigo-500 px-10 py-3 rounded-xl text-white font-bold text-lg outline-none transition",
                                p.isFree && "opacity-30 cursor-not-allowed"
                              )}
                            />
                         </div>
                      </div>
                      
                      <label className="flex items-center space-x-3 cursor-pointer group/toggle w-fit bg-slate-900/50 p-2 pr-4 rounded-xl border border-slate-800">
                        <div className={cn(
                          "w-5 h-5 rounded-lg border flex items-center justify-center transition-all",
                          p.isFree ? "bg-indigo-500 border-indigo-400 text-white" : "bg-slate-800 border-slate-700 text-transparent"
                        )}>
                          <Check className="w-3 h-3" />
                        </div>
                        <input 
                          type="checkbox" 
                          checked={p.isFree} 
                          onChange={(e) => handlePriceChange(p.id, 'isFree', e.target.checked)}
                          className="hidden"
                        />
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest group-hover/toggle:text-slate-300">Set as Free</span>
                      </label>
                      
                      {p.isFree && (
                        <div className="flex flex-col space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
                          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Free Duration (Days)</label>
                          <div className="flex items-center space-x-3">
                             <input 
                               type="number" 
                               value={p.freeDays || 0}
                               onChange={(e) => handlePriceChange(p.id, 'freeDays', parseInt(e.target.value) || 0)}
                               className="w-24 bg-[#020617] border border-slate-800 focus:border-emerald-500 px-4 py-2 rounded-xl text-emerald-400 font-bold text-sm outline-none transition"
                               placeholder="0 = Infinite"
                             />
                             <span className="text-[9px] font-black text-slate-600 uppercase tracking-tighter">Days until expiration</span>
                          </div>
                        </div>
                      )}
                   </div>
                </div>
                
                <div className="pt-4 border-t border-slate-800/50 flex items-center justify-between">
                   <p className="text-[10px] font-mono text-slate-600 uppercase tracking-widest">ID: {p.id}</p>
                   {p.isFree ? <Zap className="w-3 h-3 text-emerald-500/50" /> : <Shield className="w-3 h-3 text-indigo-500/50" />}
                </div>
             </div>
          ))}
       </div>
       
       <div className="bg-[#0F172A] border border-indigo-500/20 p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="flex items-center space-x-5">
             <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-600/20 shrink-0">
                <Save className="w-6 h-6" />
             </div>
             <div>
                <p className="text-white font-bold text-lg">Save Asset Matrix</p>
                <p className="text-slate-500 text-xs font-medium">Synchronize internal cost structures to live nodes.</p>
             </div>
          </div>
          <button 
            onClick={handleSubmit}
            className="w-full md:w-auto bg-indigo-600 text-white px-10 py-4 rounded-xl font-bold text-sm uppercase tracking-widest shadow-lg shadow-indigo-600/10 hover:bg-indigo-700 hover:-translate-y-0.5 transition-all active:scale-95"
          >
            Deploy Live Pricing
          </button>
       </div>
    </div>
  );
};

export default AdminPricing;

