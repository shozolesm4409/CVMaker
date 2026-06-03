
import React from 'react';
import { PaymentRequest } from '../types';

interface DashboardHistoryProps {
  payments: PaymentRequest[];
}

const DashboardHistory: React.FC<DashboardHistoryProps> = ({ payments }) => {
  return (
    <div className="bg-white rounded-[60px] shadow-sm border border-gray-100 overflow-hidden">
      <table className="w-full text-left">
        <thead className="bg-gray-50/50 border-b">
          <tr>
            <th className="px-12 py-8 text-[10px] font-black text-gray-400 uppercase tracking-[3px]">Transaction Ref / Date</th>
            <th className="px-12 py-8 text-[10px] font-black text-gray-400 uppercase tracking-[3px]">Channel</th>
            <th className="px-12 py-8 text-[10px] font-black text-gray-400 uppercase tracking-[3px]">Assets</th>
            <th className="px-12 py-8 text-[10px] font-black text-gray-400 uppercase tracking-[3px] text-right">Confirmation</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {payments.length === 0 ? (
            <tr><td colSpan={4} className="px-12 py-32 text-center text-gray-300 font-black uppercase tracking-widest text-xs">Zero financial logs discovered.</td></tr>
          ) : payments.map(p => (
            <tr key={p.id} className="hover:bg-gray-50/30 transition-colors">
              <td className="px-12 py-8">
                <div className="font-black text-gray-900 uppercase tracking-wider">{p.transactionId}</div>
                <div className="text-[10px] text-gray-400 font-black uppercase mt-2">{new Date(p.createdAt).toLocaleString()}</div>
              </td>
              <td className="px-12 py-8">
                 <span className={`px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-[2px] ${p.method === 'Bkash' ? 'bg-pink-100 text-pink-600' : p.method === 'Nagad' ? 'bg-orange-100 text-orange-600' : 'bg-purple-100 text-purple-600'}`}>
                   {p.method}
                 </span>
              </td>
              <td className="px-12 py-8 font-black text-xl text-gray-900">৳{p.amount}</td>
              <td className="px-12 py-8 text-right">
                 <span className={`px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[3px] ${p.status === 'approved' ? 'bg-emerald-100 text-emerald-600' : p.status === 'rejected' ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'}`}>
                   {p.status}
                 </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DashboardHistory;
