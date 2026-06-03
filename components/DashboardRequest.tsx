
import React from 'react';

interface DashboardRequestProps {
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

const DashboardRequest: React.FC<DashboardRequestProps> = ({
  payMethod, setPayMethod, payAmount, setPayAmount, payTrxId, setPayTrxId, siteSettings, loading, handlePaymentSubmit
}) => {
  return (
    <div className="max-w-3xl bg-white p-16 rounded-[60px] shadow-sm border border-gray-100">
      <div className="flex items-center space-x-6 mb-12">
         <span className="text-6xl">💸</span>
         <div>
            <h3 className="text-3xl font-black text-gray-900">Account Top Up</h3>
            <p className="text-gray-400 font-bold uppercase text-[10px] tracking-[2px] mt-1">Direct Deposit Protocol</p>
         </div>
      </div>
      
      <form onSubmit={handlePaymentSubmit} className="space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Payment Channel</label>
            <select 
              value={payMethod} 
              onChange={e => setPayMethod(e.target.value as any)}
              className="w-full bg-gray-50 border-none px-6 py-5 rounded-[24px] font-black text-gray-700 outline-none focus:ring-8 ring-indigo-50 transition"
            >
              <option>Bkash</option>
              <option>Nagad</option>
              <option>Rocket</option>
            </select>
          </div>
          <div>
            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Amount (BDT)</label>
            <div className="relative">
               <span className="absolute left-6 top-5 text-gray-400 font-black">৳</span>
               <input 
                type="number" 
                required 
                value={payAmount} 
                onChange={e => setPayAmount(e.target.value)}
                className="w-full bg-gray-50 border-none pl-12 pr-6 py-5 rounded-[24px] font-black text-gray-700 outline-none focus:ring-8 ring-indigo-50 transition"
               />
            </div>
          </div>
        </div>
        <div>
          <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Transaction Reference ID (TrxID)</label>
          <input 
            type="text" 
            required 
            placeholder="e.g. AR9Z1X2K"
            value={payTrxId} 
            onChange={e => setPayTrxId(e.target.value)}
            className="w-full bg-gray-50 border-none px-6 py-5 rounded-[24px] font-black text-gray-700 outline-none focus:ring-8 ring-indigo-50 transition uppercase"
          />
        </div>
        <div className="bg-indigo-900 p-8 rounded-[40px] text-white shadow-2xl shadow-indigo-100">
           <p className="text-indigo-200 text-xs font-black uppercase tracking-widest mb-3">Deposit Instructions</p>
           <p className="text-lg font-bold leading-relaxed">
             Send Money to: <span className="text-indigo-400 font-black underline underline-offset-8 decoration-2">{siteSettings?.paymentNumber || '01XXX-XXXXXX'}</span> ({payMethod})
           </p>
           <p className="mt-4 text-xs text-indigo-300 font-medium opacity-80 italic">Verification process takes approximately 15-60 minutes during business hours.</p>
        </div>
        <button 
          type="submit" 
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-6 rounded-[32px] font-black text-xl hover:bg-indigo-700 shadow-[0_24px_48px_-12px_rgba(79,70,229,0.3)] transform active:scale-95 transition-all disabled:opacity-50"
        >
          {loading ? 'Submitting Signal...' : 'Initiate Fund Verification'}
        </button>
      </form>
    </div>
  );
};

export default DashboardRequest;
