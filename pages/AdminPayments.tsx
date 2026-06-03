
import React from 'react';
import { Check, X, User, ExternalLink, Clock, AlertCircle } from 'lucide-react';
import { cn } from '../lib/utils';

interface AdminPaymentsProps {
  payments: any[];
  handleApprovePayment: (pReq: any) => void;
  handleRejectPayment: (id: string) => void;
}

const AdminPayments: React.FC<AdminPaymentsProps> = ({ payments, handleApprovePayment, handleRejectPayment }) => {
  return (
    <div className="bg-[#0F172A]/50 border border-slate-800/50 rounded-xl shadow-xl overflow-hidden backdrop-blur-sm">
       <div className="overflow-x-auto">
         <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-900/50 border-b border-slate-800">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Entity / Trace</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Financials</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-right">Resolution</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {payments.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-6 py-12 text-center">
                    <p className="text-slate-500 font-medium tracking-wide text-xs">Zero inbound signals.</p>
                  </td>
                </tr>
              ) : payments.map(p => (
                <tr key={p.id} className="hover:bg-slate-800/30 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 shrink-0">
                        <User className="w-4 h-4" />
                      </div>
                      <div className="overflow-hidden">
                        <div className="font-bold text-white truncate max-w-[150px] text-xs">{p.userEmail}</div>
                        <div className="flex items-center space-x-1.5 mt-0.5">
                          <span className="text-[9px] font-mono text-indigo-400 font-bold tracking-widest uppercase truncate max-w-[100px]">{p.transactionId}</span>
                          <ExternalLink className="w-2.5 h-2.5 text-slate-600 transition-colors invisible group-hover:visible" />
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <div className="text-lg font-bold text-white tabular-nums tracking-tight">৳{p.amount}</div>
                      <div className="flex items-center text-[9px] font-bold text-slate-500 uppercase mt-0.5 tracking-widest">
                        <span className="bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700">{p.method}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-end">
                      {p.status === 'pending' ? (
                        <div className="flex space-x-1.5">
                          <button 
                            onClick={() => handleApprovePayment(p)} 
                            className="flex items-center space-x-1.5 px-3 py-1.5 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 rounded-md font-bold text-[9px] uppercase tracking-widest hover:bg-emerald-500 hover:text-white transition-all shadow-lg active:scale-95"
                          >
                            <Check className="w-3 h-3" />
                            <span>Verify</span>
                          </button>
                          <button 
                            onClick={() => handleRejectPayment(p.id)} 
                            className="flex items-center justify-center w-8 h-8 bg-rose-500/10 text-rose-500 border border-rose-500/20 rounded-md hover:bg-rose-500 hover:text-white transition-all active:scale-95"
                            title="Reject"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <div className={cn(
                          "flex items-center space-x-1.5 px-2 py-1 rounded-md border text-[9px] font-bold uppercase tracking-widest",
                          p.status === 'approved' 
                            ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" 
                            : "bg-rose-500/10 text-rose-500 border-rose-500/20"
                        )}>
                          {p.status === 'approved' ? <Check className="w-2.5 h-2.5" /> : <AlertCircle className="w-2.5 h-2.5" />}
                          <span>{p.status}</span>
                        </div>
                      )}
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

export default AdminPayments;

