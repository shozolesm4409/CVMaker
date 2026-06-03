
import React from 'react';
import Swal from 'sweetalert2';
import { Flame, Layers, ShieldAlert, Zap, AlertTriangle, RefreshCw } from 'lucide-react';
import { cn } from '../lib/utils';

const AdminMaintenance: React.FC = () => {
  const handleWipeLogs = () => {
    Swal.fire({
      title: 'Initiate System Purge?',
      text: 'This operation will permanently remove all transaction logs and temporary session data.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#1e293b',
      background: '#0f172a',
      color: '#f1f5f9',
      confirmButtonText: 'Confirm Wipe'
    }).then(res => {
      if(res.isConfirmed) Swal.fire('Operational Success', 'Logs have been purged from primary storage.', 'success');
    });
  };

  const handleCacheRebuild = () => {
    Swal.fire({
      title: 'Rebuild Environment?',
      text: 'Synchronizing template nodes and invalidating cache buffers.',
      icon: 'info',
      showCancelButton: true,
      confirmButtonColor: '#6366f1',
      background: '#0f172a',
      color: '#f1f5f9',
      confirmButtonText: 'Start Rebuild'
    }).then(res => {
      if(res.isConfirmed) Swal.fire('Synchronized', 'Global environment cache rebuilt.', 'success');
    });
  };

  return (
    <div className="max-w-5xl mx-auto space-y-10">
      <div className="bg-amber-500/5 border border-amber-500/10 p-6 rounded-2xl flex items-start space-x-4">
        <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center text-amber-500 shrink-0">
          <AlertTriangle className="w-5 h-5" />
        </div>
        <div>
          <h4 className="text-sm font-bold text-amber-500 mb-1">Administrative Warning</h4>
          <p className="text-xs text-slate-500 font-medium leading-relaxed">
            These operations impact global system state. Execution during peak load may cause transient instability. Protocol oversight is recommended.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
         <div className="bg-[#0F172A] border border-slate-800 p-10 rounded-3xl space-y-8 group relative overflow-hidden transition-all hover:border-rose-500/30">
            <div className="absolute top-0 right-0 p-10 opacity-[0.02]">
              <Flame className="w-48 h-48" />
            </div>
            
            <div className="w-14 h-14 bg-rose-500/10 rounded-2xl flex items-center justify-center text-rose-500 border border-rose-500/20">
              <Flame className="w-7 h-7" />
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Entropy Purge</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Remove stale transaction logs and temporary session artifacts. Maintains high-performance database indexing.
              </p>
            </div>
            
            <button 
              onClick={handleWipeLogs} 
              className="w-full flex items-center justify-center space-x-2 bg-rose-500/10 text-rose-500 border border-rose-500/20 px-8 py-4 rounded-xl font-bold text-[11px] uppercase tracking-widest hover:bg-rose-500 hover:text-white transition-all shadow-lg shadow-rose-950/20 active:scale-95"
            >
              <ShieldAlert className="w-4 h-4" />
              <span>Execute Wipe Protocol</span>
            </button>
         </div>

         <div className="bg-[#0F172A] border border-slate-800 p-10 rounded-3xl space-y-8 group relative overflow-hidden transition-all hover:border-indigo-500/30">
            <div className="absolute top-0 right-0 p-10 opacity-[0.02]">
              <Layers className="w-48 h-48" />
            </div>
            
            <div className="w-14 h-14 bg-indigo-500/10 rounded-2xl flex items-center justify-center text-indigo-400 border border-indigo-500/20">
              <Layers className="w-7 h-7" />
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">Node Sync</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Invalidate shared template buffers and force absolute UI synchronization across all connecting client distributed nodes.
              </p>
            </div>
            
            <button 
              onClick={handleCacheRebuild}
              className="w-full flex items-center justify-center space-x-2 bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold text-[11px] uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-950/20 active:scale-95"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Synchronize Environment</span>
            </button>
         </div>
      </div>

      <div className="flex items-center justify-center space-x-2 text-[10px] font-bold text-slate-600 uppercase tracking-widest pt-10">
        <Zap className="w-3 h-3" />
        <span>Platform Kernel v3.0.4 - Secure Access Verified</span>
      </div>
    </div>
  );
};

export default AdminMaintenance;

