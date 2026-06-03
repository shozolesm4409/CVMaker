
import React from 'react';
import { Megaphone, Send, Info, AlertCircle } from 'lucide-react';
import { cn } from '../lib/utils';

interface AdminNoticeProps {
  notice: string;
  setNotice: (val: string) => void;
  handleSaveNotice: () => void;
}

const AdminNotice: React.FC<AdminNoticeProps> = ({ notice, setNotice, handleSaveNotice }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-[#0F172A] p-10 rounded-3xl border border-slate-800/50 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-10 opacity-[0.03]">
          <Megaphone className="w-64 h-64" />
        </div>

        <div className="relative z-10">
          <div className="flex items-center space-x-4 mb-10">
            <div className="w-12 h-12 bg-indigo-500/10 rounded-2xl flex items-center justify-center border border-indigo-500/20 text-indigo-400">
              <Megaphone className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white tracking-tight">Main Broadcast</h3>
              <p className="text-slate-500 text-[11px] font-bold uppercase tracking-widest mt-0.5">Site-wide notice control</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="relative">
              <textarea 
                value={notice} 
                onChange={e => setNotice(e.target.value)}
                placeholder="Type the message to display to all active users..."
                className="w-full h-64 bg-[#020617] border border-slate-800 focus:border-indigo-500 p-8 rounded-2xl text-white outline-none transition-all focus:ring-4 focus:ring-indigo-500/10 resize-none font-medium text-lg leading-relaxed placeholder:text-slate-700"
              />
              <div className="absolute bottom-4 right-4 flex items-center space-x-2 text-[10px] font-bold text-slate-600 uppercase tracking-widest">
                <AlertCircle className="w-3 h-3" />
                <span>Markdown Supported</span>
              </div>
            </div>

            <div className="bg-indigo-500/5 p-4 rounded-xl border border-indigo-500/10 flex items-start space-x-3">
              <Info className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
              <p className="text-xs text-slate-400 leading-relaxed italic">
                Notice will appear at the top of the user dashboard. Leave empty to disable the broadcast banner.
              </p>
            </div>

            <button 
              onClick={handleSaveNotice} 
              className="w-full flex items-center justify-center space-x-2 bg-indigo-600 text-white py-4 rounded-xl font-bold text-sm hover:bg-indigo-700 shadow-xl shadow-indigo-600/10 transition-all hover:-translate-y-0.5 active:scale-95"
            >
              <Send className="w-4 h-4" />
              <span>Deploy to Live Environment</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminNotice;

