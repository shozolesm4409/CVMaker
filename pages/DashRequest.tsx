
import React from 'react';

interface DashRequestProps {
  payMethod: 'Bkash' | 'Nagad' | 'Rocket';
  setPayMethod: (val: 'Bkash' | 'Nagad' | 'Rocket') => void;
  payAmount: string;
  setPayAmount: (val: string) => void;
  payTrxId: string;
  setPayTrxId: (val: string) => void;
  siteSettings: any;
  loading: boolean;
  handlePaymentSubmit: (e: React.FormEvent) => void;
}

const DashRequest: React.FC<DashRequestProps> = ({
  payMethod, setPayMethod, payAmount, setPayAmount, payTrxId, setPayTrxId, siteSettings, loading, handlePaymentSubmit
}) => {
  return (
    <div className="max-w-2xl bg-white p-10 rounded-2xl shadow-sm border border-slate-100">
      <div className="flex items-center space-x-4 mb-8">
         <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 text-2xl">
            💸
         </div>
         <div>
            <h3 className="text-xl font-bold text-slate-900 tracking-tight">Account Top Up</h3>
            <p className="text-slate-400 font-bold uppercase text-[9px] tracking-widest mt-0.5">Secure Transaction Protocol</p>
         </div>
      </div>
      
      <form onSubmit={handlePaymentSubmit} className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Channel</label>
            <select 
              value={payMethod} 
              onChange={e => setPayMethod(e.target.value as any)}
              className="w-full bg-slate-50 border border-slate-100 px-4 py-3 rounded-xl font-bold text-slate-700 outline-none focus:bg-white focus:border-indigo-600 transition-all text-sm"
            >
              <option>Bkash</option>
              <option>Nagad</option>
              <option>Rocket</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Amount (BDT)</label>
            <div className="relative">
               <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">৳</span>
               <input 
                type="number" 
                required 
                placeholder="000"
                value={payAmount} 
                onChange={e => setPayAmount(e.target.value)}
                className="w-full bg-slate-50 border border-slate-100 pl-10 pr-4 py-3 rounded-xl font-bold text-slate-700 outline-none focus:bg-white focus:border-indigo-600 transition-all text-sm"
               />
            </div>
          </div>
        </div>
        <div className="space-y-2">
          <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Transaction Ref (TrxID)</label>
          <input 
            type="text" 
            required 
            placeholder="e.g. AR9Z1X2K"
            value={payTrxId} 
            onChange={e => setPayTrxId(e.target.value)}
            className="w-full bg-slate-50 border border-slate-100 px-4 py-3 rounded-xl font-bold text-slate-700 outline-none focus:bg-white focus:border-indigo-600 transition-all uppercase text-sm tracking-widest placeholder:normal-case placeholder:font-medium placeholder:text-slate-300"
          />
        </div>
        <div className="bg-slate-900 p-6 rounded-2xl text-white shadow-xl shadow-slate-200">
           <p className="text-indigo-400 text-[10px] font-bold uppercase tracking-widest mb-2">Instructions</p>
           <p className="text-base font-semibold leading-relaxed">
             Send Money to: <span className="text-white font-bold underline underline-offset-4 decoration-indigo-500">{siteSettings?.paymentNumber || '01XXX-XXXXXX'}</span>
             <span className="ml-2 text-slate-400 font-medium">({payMethod})</span>
           </p>
           <p className="mt-3 text-[10px] text-slate-500 font-medium italic opacity-70">Verifies in 15-60m during business hours.</p>
        </div>
        <button 
          type="submit" 
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold text-sm hover:bg-slate-900 shadow-xl shadow-indigo-100 transition-all active:scale-[0.98] disabled:opacity-50"
        >
          {loading ? 'Processing Agent...' : 'Confirm Deposit Signal'}
        </button>
      </form>
    </div>
  );
};

export default DashRequest;
