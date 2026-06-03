
import React from 'react';
import { Settings, Save, Smartphone, Info } from 'lucide-react';
import { cn } from '../lib/utils';

interface AdminConfigProps {
  paymentNumber: string;
  setPaymentNumber: (val: string) => void;
  handleSaveConfig: () => void;
}

const AdminConfig: React.FC<AdminConfigProps> = ({ paymentNumber, setPaymentNumber, handleSaveConfig }) => {
  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="bg-[#0F172A] p-10 rounded-3xl border border-slate-800/50 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-10 opacity-[0.03]">
          <Settings className="w-64 h-64" />
        </div>
        
        <div className="relative z-10">
          <div className="flex items-center space-x-4 mb-10">
            <div className="w-12 h-12 bg-indigo-500/10 rounded-2xl flex items-center justify-center border border-indigo-500/20 text-indigo-400">
              <Smartphone className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white tracking-tight">Financial Config</h3>
              <p className="text-slate-500 text-[11px] font-bold uppercase tracking-widest mt-0.5">Payment Node parameters</p>
            </div>
          </div>
          
          <div className="space-y-8">
            <div className="space-y-4">
              <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] ml-1">Official Receiving Number</label>
              <div className="relative group">
                <input 
                  type="text" 
                  value={paymentNumber}
                  onChange={e => setPaymentNumber(e.target.value)}
                  placeholder="e.g. 01700-000000"
                  className="w-full bg-[#020617] border border-slate-800 focus:border-indigo-500 px-6 py-4 rounded-xl font-bold text-xl text-white outline-none transition-all focus:ring-4 focus:ring-indigo-500/10 placeholder:text-slate-700"
                />
              </div>
              <div className="flex items-start space-x-3 bg-slate-900/50 p-4 rounded-xl border border-slate-800/50">
                <Info className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <p className="text-[11px] text-slate-400 font-medium leading-relaxed">
                  This identity is distributed to the client-side "Recharge" interface. Verify number periodically to ensure liquidity flow.
                </p>
              </div>
            </div>

            <button 
              onClick={handleSaveConfig}
              className="w-full flex items-center justify-center space-x-2 bg-indigo-600 text-white py-4 rounded-xl font-bold text-sm hover:bg-indigo-700 shadow-xl shadow-indigo-600/10 transition-all hover:-translate-y-0.5 active:scale-95"
            >
              <Save className="w-4 h-4" />
              <span>Broadcast Configuration</span>
            </button>
          </div>
        </div>
      </div>

      <div className="bg-amber-500/5 border border-amber-500/20 p-6 rounded-2xl flex items-start space-x-4">
        <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-500 shrink-0">
          <Settings className="w-5 h-5" />
        </div>
        <div>
          <h4 className="text-sm font-bold text-amber-400 mb-1">Update Protocol</h4>
          <p className="text-xs text-slate-500 font-medium leading-relaxed">
            Changing these values updates the dashboard in real-time. All active user sessions will receive the new configuration on their next document view.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminConfig;

