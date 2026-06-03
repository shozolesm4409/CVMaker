
import React from 'react';
import { User, Wallet, MoreHorizontal, ShieldAlert, Plus } from 'lucide-react';
import { cn } from '../lib/utils';

interface AdminUsersProps {
  users: any[];
  handleUpdateBalance: (userId: string, userName: string, currentBalance: number) => void;
  onDeleteUser: (userId: string, userName: string) => void;
}

const AdminUsers: React.FC<AdminUsersProps> = ({ users, handleUpdateBalance, onDeleteUser }) => {
  return (
    <div className="bg-[#0F172A]/50 border border-slate-800/50 rounded-xl shadow-xl overflow-hidden backdrop-blur-sm">
       <div className="overflow-x-auto">
         <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-900/50 border-b border-slate-800">
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Profile</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Finance</th>
                <th className="px-6 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {users.length === 0 ? (
                <tr>
                  <td colSpan={3} className="px-6 py-12 text-center">
                    <p className="text-slate-500 font-medium tracking-wide text-xs">No active sessions.</p>
                  </td>
                </tr>
              ) : users.map(u => (
                <tr key={u.id} className="hover:bg-slate-800/30 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 shrink-0">
                        <User className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-bold text-xs text-white group-hover:text-indigo-400 transition-colors">{u.displayName || 'Unnamed'}</div>
                        <div className="text-[10px] text-slate-500 font-medium lowercase tracking-tight">{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1.5">
                        <Wallet className="w-3.5 h-3.5 text-emerald-400/50" />
                        <span className="text-base font-bold text-white tabular-nums tracking-tight">৳{u.balance || 0}</span>
                      </div>
                      <button 
                        onClick={() => handleUpdateBalance(u.id, u.displayName, u.balance)} 
                        className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-3 py-1.5 rounded-md font-bold text-[9px] uppercase tracking-widest hover:bg-indigo-500 hover:text-white transition-all"
                      >
                        <Plus className="w-2.5 h-2.5 mr-1" />
                        <span>Fund</span>
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end space-x-1.5">
                      <button 
                        onClick={() => onDeleteUser(u.id, u.displayName || u.email)}
                        className="p-1.5 bg-rose-500/10 text-rose-500 border border-rose-500/20 rounded-md hover:bg-rose-500 hover:text-white transition-all"
                      >
                        <ShieldAlert className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 bg-slate-800 text-slate-400 border border-slate-700 rounded-md hover:text-white transition-all">
                        <MoreHorizontal className="w-3.5 h-3.5" />
                      </button>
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

export default AdminUsers;

