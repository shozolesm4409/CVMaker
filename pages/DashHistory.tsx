
import React from 'react';
import { PaymentRequest } from '../types';
import { Clock, CreditCard, CheckCircle2, XCircle, Timer, MoveRight, History } from 'lucide-react';
import { cn } from '../lib/utils';

interface DashHistoryProps {
  payments: PaymentRequest[];
}

const DashHistory: React.FC<DashHistoryProps> = ({ payments }) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden anim-fade-up">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-100">
              <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Trace / Reference</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Channel</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Financials</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-right">Resolution</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {payments.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-12 text-center">
                  <div className="flex flex-col items-center justify-center opacity-40">
                    <History className="w-8 h-8 mb-3 text-slate-300" />
                    <p className="text-slate-500 font-medium tracking-wide text-xs">No activity records detected.</p>
                  </div>
                </td>
              </tr>
            ) : payments.map(p => (
              <tr key={p.id} className="hover:bg-slate-50/50 transition-colors group text-xs">
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-800 tracking-tight group-hover:text-indigo-600 transition-colors">{p.transactionId}</span>
                    <div className="flex items-center text-[9px] text-slate-400 font-bold uppercase mt-0.5">
                      <Clock className="w-2.5 h-2.5 mr-1" />
                      {new Date(p.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                   <div className={cn(
                     "inline-flex items-center space-x-1.5 px-2 py-1 rounded-md text-[9px] font-bold uppercase tracking-wider border",
                     p.method === 'Bkash' ? 'bg-pink-50 text-pink-600 border-pink-100' : 
                     p.method === 'Nagad' ? 'bg-orange-50 text-orange-600 border-orange-100' : 
                     'bg-indigo-50 text-indigo-600 border-indigo-100'
                   )}>
                     <CreditCard className="w-2.5 h-2.5" />
                     <span>{p.method}</span>
                   </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center font-bold text-sm text-slate-900 tracking-tight">
                    <span className="text-slate-400 mr-0.5 text-[10px] font-medium">৳</span>
                    {p.amount}
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                   <div className={cn(
                     "inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg text-[9px] font-bold uppercase tracking-widest border",
                     p.status === 'approved' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 
                     p.status === 'rejected' ? 'bg-rose-50 text-rose-600 border-rose-100' : 
                     'bg-amber-50 text-amber-600 border-amber-100'
                   )}>
                     {p.status === 'approved' ? <CheckCircle2 className="w-2.5 h-2.5" /> : 
                      p.status === 'rejected' ? <XCircle className="w-2.5 h-2.5" /> : 
                      <Timer className="w-2.5 h-2.5 animate-pulse" />}
                     <span>{p.status}</span>
                   </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DashHistory;

