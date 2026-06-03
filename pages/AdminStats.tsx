
import React from 'react';
import { Users, FileText, Clock, Wallet, TrendingUp } from 'lucide-react';
import { cn } from '../lib/utils';

interface AdminStatsProps {
  users: any[];
  cvs: any[];
  payments: any[];
}

const AdminStats: React.FC<AdminStatsProps> = ({ users, cvs, payments }) => {
  const stats = [
    {
      label: 'Total Active Users',
      value: users.length,
      icon: Users,
      color: 'text-indigo-400',
      bg: 'bg-indigo-400/10',
      border: 'border-indigo-400/20'
    },
    {
      label: 'CV Projects Created',
      value: cvs.length,
      icon: FileText,
      color: 'text-emerald-400',
      bg: 'bg-emerald-400/10',
      border: 'border-emerald-400/20'
    },
    {
      label: 'Pending Requests',
      value: payments.filter(p => p.status === 'pending').length,
      icon: Clock,
      color: 'text-amber-400',
      bg: 'bg-amber-400/10',
      border: 'border-amber-400/20'
    },
    {
      label: 'Global Assets',
      value: `৳${users.reduce((a, b) => a + (b.balance || 0), 0)}`,
      icon: Wallet,
      color: 'text-rose-400',
      bg: 'bg-rose-400/10',
      border: 'border-rose-400/20'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, i) => (
        <div 
          key={i} 
          className="bg-[#0F172A] border border-slate-800/50 p-6 rounded-2xl shadow-lg hover:border-slate-700 transition-all group"
        >
          <div className="flex items-center justify-between mb-4">
            <div className={cn("p-2.5 rounded-xl border", stat.bg, stat.color, stat.border)}>
              <stat.icon className="w-5 h-5" />
            </div>
            <TrendingUp className="w-4 h-4 text-slate-600 group-hover:text-slate-400 transition-colors" />
          </div>
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">{stat.label}</p>
          <h3 className="text-3xl font-bold text-white tracking-tight">{stat.value}</h3>
        </div>
      ))}
    </div>
  );
};

export default AdminStats;

