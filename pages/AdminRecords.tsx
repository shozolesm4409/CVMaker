
import React from 'react';
import { Database, FileText, User, Calendar, ExternalLink } from 'lucide-react';
import { cn } from '../lib/utils';

interface AdminRecordsProps {
  cvs: any[];
}

const AdminRecords: React.FC<AdminRecordsProps> = ({ cvs }) => {
  return (
    <div className="bg-[#0F172A]/50 border border-slate-800/50 rounded-2xl shadow-xl overflow-hidden backdrop-blur-sm">
       <div className="overflow-x-auto">
         <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-900/50 border-b border-slate-800">
                <th className="px-8 py-5 text-[11px] font-bold text-slate-500 uppercase tracking-widest">Document Registry</th>
                <th className="px-8 py-5 text-[11px] font-bold text-slate-500 uppercase tracking-widest">Identity / Owner</th>
                <th className="px-8 py-5 text-[11px] font-bold text-slate-500 uppercase tracking-widest">Template Node</th>
                <th className="px-8 py-5 text-[11px] font-bold text-slate-500 uppercase tracking-widest text-right">Synchronization</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {cvs.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-8 py-20 text-center">
                    <div className="flex flex-col items-center justify-center opacity-40">
                      <Database className="w-10 h-10 mb-4 text-slate-500" />
                      <p className="text-slate-500 font-medium tracking-wide">No system records detected in database.</p>
                    </div>
                  </td>
                </tr>
              ) : cvs.map(cv => (
                <tr key={cv.id} className="hover:bg-slate-800/30 transition-colors group">
                  <td className="px-8 py-5">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400 shrink-0">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div className="overflow-hidden">
                        <div className="font-bold text-white group-hover:text-indigo-400 transition-colors truncate max-w-[200px]">{cv.title || 'Untitled'}</div>
                        <div className="text-[10px] font-mono text-indigo-400/70 font-bold tracking-widest uppercase truncate">{cv.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center space-x-2 text-slate-400">
                      <User className="w-3.5 h-3.5 text-slate-600" />
                      <span className="font-mono text-xs uppercase tracking-tighter truncate max-w-[150px]">{cv.userId}</span>
                      <ExternalLink className="w-3 h-3 text-slate-700 invisible group-hover:visible cursor-pointer hover:text-indigo-400 transition-all" />
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className="inline-flex items-center px-3 py-1 bg-slate-900 border border-slate-800 rounded-lg text-[10px] font-bold text-white uppercase tracking-widest">
                      {cv.templateId}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <div className="flex flex-col items-end">
                      <div className="flex items-center text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                        <Calendar className="w-3 h-3 mr-1.5 opacity-40" />
                        {new Date(cv.updatedAt).toLocaleDateString()}
                      </div>
                      <div className="text-[9px] font-medium text-slate-600 mt-1">
                        {new Date(cv.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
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

export default AdminRecords;

